const crypto = require("crypto");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const catchAsync = require("./../utils/catchAsync");
const Cryption = require("./../utils/Cryption");
const SendMail = require("./../utils/SendMail");
const User = require("./../Models/userModel");
const generateOTP = require("./../utils/generateOTP");
require("dotenv").config();

const hashOtp = (otp) =>
	crypto.createHash("sha256").update(String(otp)).digest("hex");

// POST /forgotPassword — emails OTP, stores SHA-256 hash + 10-min TTL, never returns OTP in response
exports.forgotPassword = async (req, res) => {
	const { email } = req.body;
	if (!email) {
		return res.status(400).json({ status: "fail", message: "Email is required." });
	}
	try {
		const user = await User.findOne({ email });
		if (!user) {
			return res.status(404).json({
				status: "failed",
				message: "User doesn't exist.",
			});
		}

		const otp = generateOTP();
		user.resetOtpHash = hashOtp(otp);
		user.resetOtpExpires = new Date(Date.now() + 10 * 60 * 1000);
		await user.save({ validateBeforeSave: false });

		SendMail(user.email, otp, user.name, "forgotPassword");

		res.status(200).json({
			status: "success",
			message: "OTP sent to your registered email address.",
		});
	} catch (err) {
		console.error("Forgot password error:", err);
		res.status(500).json({
			status: "error",
			message: "Unable to process password reset request.",
		});
	}
};

// POST /verifyOtp — verifies OTP strictly on the server and returns a short-lived reset token
exports.verifyOtp = async (req, res) => {
	const { email, otp } = req.body;
	if (!email || !otp) {
		return res.status(400).json({ status: "fail", message: "Email and OTP are required." });
	}
	try {
		const user = await User.findOne({ email }).select("+resetOtpHash +resetOtpExpires");
		if (
			!user ||
			!user.resetOtpHash ||
			!user.resetOtpExpires ||
			user.resetOtpExpires < Date.now()
		) {
			return res.status(400).json({ status: "fail", message: "OTP is invalid or expired." });
		}

		const submittedHash = hashOtp(otp);
		const a = Buffer.from(submittedHash, "hex");
		const b = Buffer.from(user.resetOtpHash, "hex");
		if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
			return res.status(400).json({ status: "fail", message: "Incorrect OTP." });
		}

		// Clear OTP once consumed
		user.resetOtpHash = undefined;
		user.resetOtpExpires = undefined;
		await user.save({ validateBeforeSave: false });

		const resetToken = jwt.sign(
			{ id: user._id, purpose: "password_reset" },
			process.env.JWT_SECRET,
			{ expiresIn: "10m" }
		);
		const { encryptedData } = Cryption.encrypt(user._id.toString());

		res.status(200).json({
			status: "success",
			data: {
				resetToken,
				encryptedData,
			},
		});
	} catch (err) {
		console.error("Verify OTP error:", err);
		res.status(500).json({ status: "error", message: "Unable to verify OTP." });
	}
};

// PATCH /:encryptedData — requires either a valid login JWT or short-lived password_reset JWT
exports.updatePassword = catchAsync(async (req, res) => {
	try {
		const authHeader = req.headers.authorization || "";
		const token = authHeader.startsWith("Bearer ") ? authHeader.split(" ")[1] : null;
		if (!token) {
			return res.status(401).json({ status: "fail", message: "Authorization token required." });
		}

		let decoded;
		try {
			decoded = jwt.verify(token, process.env.JWT_SECRET);
		} catch {
			return res.status(401).json({ status: "fail", message: "Invalid or expired token." });
		}

		const text = {
			iv: Buffer.from(process.env.IV, "hex"),
			encryptedData: req.params.encryptedData,
		};
		const userId = Cryption.decrypt(text);

		if (String(decoded.id) !== String(userId)) {
			return res.status(403).json({ status: "fail", message: "Unauthorized password change." });
		}

		if (!req.body.password || req.body.password.length < 8) {
			return res.status(400).json({
				status: "fail",
				message: "Password must be at least 8 characters.",
			});
		}

		const newPassword = await bcrypt.hash(req.body.password, 12);
		const user = await User.findByIdAndUpdate(
			userId,
			{ password: newPassword },
			{ new: true, runValidators: true }
		);

		if (user) {
			const otp = generateOTP();
			SendMail(user.email, otp, user.name, "changePassword");
		}

		res.status(200).json({
			status: "success",
			message: "Password updated successfully.",
		});
	} catch (err) {
		console.error("Unable to update password:", err);
		res.status(400).json({
			status: "error",
			message: "Unable to update password.",
		});
	}
});
