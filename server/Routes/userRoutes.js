const express = require("express");
const userController = require("./../Controllers/userController");
const authController = require("./../Controllers/authController");
const passwordController = require("./../Controllers/passwordController");
const ContactUsController = require("./../Controllers/ContactUsController");
const placesController = require("../Controllers/placesController");

const router = express.Router();

// Public auth & password-reset routes
router.post("/signup", authController.signup);
router.post("/login", authController.login);
router.post("/forgotPassword", passwordController.forgotPassword);
router.post("/verifyOtp", passwordController.verifyOtp);

// Password update (requires valid login JWT or short-lived resetToken)
router.route("/:encryptedData").patch(passwordController.updatePassword);

// Authenticated user feedback
router.post(
	"/sendMessage/:encryptedData",
	authController.protect,
	ContactUsController.SendMessage
);

// Admin-only routes
router.get(
	"/getAllMessages",
	authController.protect,
	authController.restrictTo("admin"),
	ContactUsController.GetAllMessages
);
router.get(
	"/allusers",
	authController.protect,
	authController.restrictTo("admin"),
	userController.getAllUsers
);
router.post(
	"/createuser",
	authController.protect,
	authController.restrictTo("admin"),
	userController.createUser
);
router.get(
	"/user/:id",
	authController.protect,
	authController.restrictTo("admin"),
	userController.getUniqueUser
);
router.delete(
	"/user/:id",
	authController.protect,
	authController.restrictTo("admin"),
	userController.deleteUser
);

// Public nearby hospitals & key-hiding photo proxy
router.get("/nearby-hospitals", placesController.getNearbyHospitals);
router.get("/hospital-photo/:photoRef", placesController.getHospitalPhoto);

module.exports = router;
