# SmartClinic 🏥

A full-stack preliminary health screening and nearby hospital finder built with **React**, **Tailwind CSS**, **Express.js**, **MongoDB**, and **Python Flask**. Users can enter clinical report parameters or upload chest X-rays for preliminary ML-based risk screening across 5 conditions, record voice symptom notes, and locate nearby hospitals via the Google Places API.

> **Disclaimer:** SmartClinic is an educational preliminary screening tool — not a substitute for professional medical advice or diagnosis.

---

### Setup & Demo
> Previously deployed on Vercel and Render (currently offline to avoid idle server and API billing costs). See **Getting Started** below to run locally.

---

## 🌟 Features

### 🤖 ML-Based Preliminary Screening

> **5 Pre-Trained Machine Learning / Deep Learning Models:**
> - 🩺 **Diabetes risk screening** (`LogisticRegression`)
> - 🎗️ **Breast Cancer screening** (linear `SVC`, binary output)
> - 🦠 **COVID-19 X-ray screening** (Keras CNN, `.h5`)
> - 🫁 **Pneumonia X-ray screening** (Keras CNN, `.pkl`)
> - 🔬 **Thyroid risk screening** (`LogisticRegression`)

---

## 🚀 Unlocking the Potential: Versatile Uses of SmartClinic

<table>
<tr>
<td width="50%">

### 🩺 Preliminary Risk Screening
- Enter clinical lab parameters or upload a chest X-ray image
- Receive immediate model output with clear medical disclaimers

### 🏥 Nearby Hospital Finder
- Uses browser geolocation and the **Google Places API** (proxied server-side)
- Shows ratings, phone numbers, websites, and Google Maps directions

</td>
<td width="50%">

### 🎙️ Voice Symptom Notes
- Record short audio notes stored in **MongoDB GridFS**
- Supports HTTP `206` Range streaming for smooth playback

### 🕒 Web Accessibility
- Access from anywhere with internet connection at any time

</td>
</tr>
</table>

---

## ✨ Additional Features

| Feature | Description |
|---------|-------------|
| 🏥 **Hospital Directory** | Comprehensive hospital directory for Lucknow region with Google Maps integration |
| 🔐 **Secure Authentication** | JWT-based user authentication with registration, login, and password recovery |
| 🎙️ **Audio Recording** | Medical consultation recording with secure upload and storage |
| 👨‍💼 **Admin Dashboard** | User management and audio file management system |
| 📱 **Responsive Design** | Built with Tailwind CSS and smooth Framer Motion animations |

---

## 🛠 Technology Stack

<div align="center">

### Frontend
| Technology | Version |
|------------|---------|
| ⚛️ **React** | 19.1.0 |
| 🎨 **Tailwind CSS** | Latest |
| 🎬 **Framer Motion** | Latest |

### Backend
| Technology | Purpose |
|------------|---------|
| 🟢 **Node.js** | Server-side runtime |
| ⚡ **Express.js** | Web framework |
| 🍃 **MongoDB** | Database |
| 📦 **Mongoose** | ODM |

### Machine Learning
| Technology | Use Case |
|------------|----------|
| 🐍 **Python Flask** | ML model serving API |
| 📦 **Pickle/Joblib** | Model loading |
| 🔢 **NumPy** | Numerical computations |
| 👁️ **OpenCV** | Image processing |
| 🧠 **TensorFlow** | Deep learning inference |

</div>

---

## 📂 Project Structure

```
📁 SmartClinic/
├── 📁 SmartClinic/                # Frontend React Application
│   ├── 📁 src/
│   │   ├── 📁 components/         # Reusable UI components
│   │   ├── 📁 pages/              # Page components
│   │   ├── 📁 styles/             # CSS and styling
│   │   └── 📁 utils/              # Utility functions
│   ├── 📁 public/
│   │   └── 📁 assets/             # Static images and icons
│   ├── 📄 package.json
│   └── ⚙️ vite.config.js
│
├── 📁 server/                     # Backend Services
│   ├── 📁 Controllers/            # API route handlers
│   ├── 📁 Models/                 # Database models
│   ├── 📁 Routes/                 # API routes
│   ├── 📁 Ml Models/              # Pre-trained ML models
│   ├── 📁 uploads/                # File storage
│   ├── 📁 utils/                  # Backend utilities
│   ├── 📄 app.js                  # Express app configuration
│   ├── 📄 server.js               # Main server file
│   └── 🐍 app.py                  # Flask ML server
│
└── 📄 package.json
```

---

## 🚀 Getting Started

### 📋 Prerequisites

- 🟢 Node.js (v14 or higher)
- 🐍 Python (v3.8 or higher)
- 🍃 MongoDB
- 📦 npm or yarn

### 🔧 Installation

#### 1️⃣ **Clone the repository**

```bash
git clone https://github.com/chandra-011220/SmartClinic.git
cd SmartClinic
```

#### 2️⃣ **Frontend Setup**

```bash
cd SmartClinic
npm install
npm run dev
```

#### 3️⃣ **Backend Setup**

```bash
cd ../server
npm install
npm start
```

#### 4️⃣ **Python ML Service (Port `5001`)**

```bash
cd server
python -m venv .venv
.\.venv\Scripts\activate   # On macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
python app.py
```

#### 5️⃣ **Environment Configuration**

Create a `.env` file in the `server/` directory (see `server/.env.example`):

```env
DATABASE=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
KEY=your_64_hex_char_aes_key
IV=your_32_hex_char_aes_iv
GOOGLE_MAPS_API_KEY=your_google_maps_api_key
USER_EMAIL=your_email
PASS=your_email_app_password
PORT=5000
```

#### 6️⃣ **Access the application**
- 🌐 Frontend: <http://localhost:5173>
- 🔗 Express Backend API: <http://localhost:5000>
- 🤖 Flask ML API: <http://localhost:5001> (`GET /health`)

---

## 🤖 Machine Learning Models

| Model | File | Algorithm / Notes |
|-------|------|-------------------|
| 🩺 **Diabetes Model** | `diabetes.pkl` | `scikit-learn` Logistic Regression (8 features) |
| 🎗️ **Breast Cancer Model** | `Breast_Cancer_Model.pkl` | `scikit-learn` linear SVC (`probability=False`, 18 features) |
| 🦠 **COVID-19 Model** | `Covid2.h5` | TensorFlow/Keras CNN (`64×64` X-ray input) |
| 🫁 **Pneumonia Model** | `pneumonia_model.pkl` | TensorFlow/Keras CNN (`150×150` X-ray input) |
| 🔬 **Thyroid Model** | `thyroid_model.pkl` | `scikit-learn` Logistic Regression (11 features) |

---

## 🤝 Contributing

1. 🍴 Fork the repository
2. 🌿 Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. 💾 Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. 📤 Push to the branch (`git push origin feature/AmazingFeature`)
5. 🔄 Open a Pull Request

---

## 🔮 Future Improvements

- [ ] 🤖 Add chatbot functionality
- [ ] 📅 Add features such as appointment booking and doctor consultation
- [ ] 🔬 Expand the range of diseases and models used
- [ ] 📈 Improve the scalability of the website
- [ ] ☁️ Host the backend on AWS or GCP

---

## 📄 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

##  Author

- 👨‍💻 [chandra-011220](https://github.com/chandra-011220)

---
