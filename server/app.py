import os
import pickle
import numpy as np
import cv2
import tensorflow as tf
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "*"}})

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODELS_DIR = os.path.join(BASE_DIR, "Ml Models")

DIABETES_FEATURES = [
    "Pregnancies",
    "Glucose",
    "BloodPressure",
    "SkinThickness",
    "Insulin",
    "BMI",
    "DiabetesPedigreeFunction",
    "Age",
]

THYROID_FEATURES = [
    "age",
    "on thyroxine",
    "query on thyroxine",
    "on antithyroid medication",
    "pregnant",
    "thyroid surgery",
    "tumor",
    "T3",
    "TT4",
    "T4U",
    "FTI",
]

BREAST_CANCER_FEATURES = [
    "radius_mean",
    "texture_mean",
    "perimeter_mean",
    "area_mean",
    "smoothness_mean",
    "compactness_mean",
    "concavity_mean",
    "concave_points_mean",
    "radius_worst",
    "texture_worst",
    "perimeter_worst",
    "area_worst",
    "smoothness_worst",
    "compactness_worst",
    "concavity_worst",
    "concave_points_worst",
    "symmetry_worst",
    "fractal_dimension_worst",
]

MODELS = {}
MODEL_ERRORS = {}


def load_pickle_model(key, filename):
    try:
        with open(os.path.join(MODELS_DIR, filename), "rb") as f:
            MODELS[key] = pickle.load(f)
    except Exception as e:
        MODEL_ERRORS[key] = f"{type(e).__name__}: {e}"


def load_keras_model(key, filename):
    try:
        MODELS[key] = tf.keras.models.load_model(
            os.path.join(MODELS_DIR, filename), compile=False
        )
    except Exception as e:
        MODEL_ERRORS[key] = f"{type(e).__name__}: {e}"


# Load all models once at startup so valid endpoints avoid per-request disk I/O
load_pickle_model("diabetes", "diabetes.pkl")
load_pickle_model("thyroid", "thyroid_model.pkl")
load_pickle_model("breast_cancer", "Breast_Cancer_Model.pkl")
load_pickle_model("pneumonia", "pneumonia_model.pkl")
load_keras_model("covid19", "Covid2.h5")


def get_model_or_error(key):
    model = MODELS.get(key)
    if model is None:
        reason = MODEL_ERRORS.get(key, "Model not loaded.")
        return None, (
            jsonify({
                "status": "failed",
                "error": f"Model '{key}' is currently unavailable ({reason})",
            }),
            503,
        )
    return model, None


def extract_features(payload, feature_names):
    if not isinstance(payload, dict):
        raise ValueError("Request body must be a JSON object.")
    values = []
    for name in feature_names:
        if name not in payload:
            raise ValueError(f"Missing required field: '{name}'.")
        try:
            val = float(payload[name])
        except (TypeError, ValueError):
            raise ValueError(f"Invalid numeric value for field: '{name}'.")
        if np.isnan(val) or np.isinf(val):
            raise ValueError(f"Field '{name}' must be a finite number.")
        values.append(val)
    return np.array([values], dtype=float)


def decode_uploaded_image(req, target_size):
    if "image" not in req.files:
        raise ValueError("No image file uploaded under field 'image'.")
    raw = req.files["image"].read()
    if not raw:
        raise ValueError("Uploaded image file is empty.")
    nparr = np.frombuffer(raw, np.uint8)
    image = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
    if image is None:
        raise ValueError("Could not decode uploaded file as a valid image.")
    image = cv2.resize(image, target_size)
    return np.expand_dims(image, axis=0)


@app.route("/health", methods=["GET"])
def health():
    status = "ok" if not MODEL_ERRORS else "degraded"
    return jsonify({
        "status": status,
        "models_loaded": sorted(MODELS.keys()),
        "models_failed": MODEL_ERRORS,
    }), 200


@app.route("/diagnose_Diabetes", methods=["POST"])
def diagnose_diabetes():
    model, err_resp = get_model_or_error("diabetes")
    if err_resp:
        return err_resp
    try:
        features = extract_features(request.get_json(silent=True), DIABETES_FEATURES)
        prediction = model.predict_proba(features)
        output = f"{float(prediction[0][1]):.2f}"
        return jsonify({"status": "success", "probability": output}), 200
    except ValueError as e:
        return jsonify({"status": "failed", "error": str(e)}), 400
    except Exception as e:
        return jsonify({"status": "failed", "error": f"Prediction failed: {e}"}), 500


@app.route("/diagnose_Thyroid", methods=["POST"])
def diagnose_thyroid():
    model, err_resp = get_model_or_error("thyroid")
    if err_resp:
        return err_resp
    try:
        features = extract_features(request.get_json(silent=True), THYROID_FEATURES)
        prediction = model.predict_proba(features)
        output = f"{float(prediction[0][1]):.2f}"
        return jsonify({"status": "success", "probability": output}), 200
    except ValueError as e:
        return jsonify({"status": "failed", "error": str(e)}), 400
    except Exception as e:
        return jsonify({"status": "failed", "error": f"Prediction failed: {e}"}), 500


@app.route("/diagnose_Breast_Cancer", methods=["POST"])
def diagnose_breast_cancer():
    model, err_resp = get_model_or_error("breast_cancer")
    if err_resp:
        return err_resp
    try:
        features = extract_features(
            request.get_json(silent=True), BREAST_CANCER_FEATURES
        )
        # Linear SVC trained with probability=False -> binary class output (0 or 1)
        prediction = model.predict(features)
        label = int(prediction[0])
        return jsonify({
            "status": "success",
            "prediction": label,
            "probability": float(label),
        }), 200
    except ValueError as e:
        return jsonify({"status": "failed", "error": str(e)}), 400
    except Exception as e:
        return jsonify({"status": "failed", "error": f"Prediction failed: {e}"}), 500


@app.route("/diagnose_Pneumonia", methods=["POST"])
def diagnose_pneumonia():
    model, err_resp = get_model_or_error("pneumonia")
    if err_resp:
        return err_resp
    try:
        image = decode_uploaded_image(request, (150, 150))
        prediction = model.predict(image)
        output = f"{float(prediction[0][1]):.2f}"
        return jsonify({"status": "success", "probability": output}), 200
    except ValueError as e:
        return jsonify({"status": "failed", "error": str(e)}), 400
    except Exception as e:
        return jsonify({"status": "failed", "error": f"Prediction failed: {e}"}), 500


@app.route("/diagnose_Covid", methods=["POST"])
def diagnose_covid():
    model, err_resp = get_model_or_error("covid19")
    if err_resp:
        return err_resp
    try:
        image = decode_uploaded_image(request, (64, 64))
        prediction = model.predict(image)
        output = f"{float(prediction[0][0]):.2f}"
        return jsonify({"status": "success", "probability": output}), 200
    except ValueError as e:
        return jsonify({"status": "failed", "error": str(e)}), 400
    except Exception as e:
        return jsonify({"status": "failed", "error": f"Prediction failed: {e}"}), 500


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5001))
    debug = os.environ.get("FLASK_DEBUG", "false").lower() == "true"
    app.run(host="0.0.0.0", port=port, debug=debug)
