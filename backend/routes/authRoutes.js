const express = require("express");

const router = express.Router();

const {
register,
login
} = require("../controllers/authController");

const protect = require("../middleware/authMiddleware");

// Register route
router.post("/register", register);

// Login route
router.post("/login", login);

// Public test route
router.get("/test", (req, res) => {
res.json({
message: "Authentication routes are working!"
});
});

// Protected route
router.get("/profile", protect, (req, res) => {
res.json({
message: "You are logged in successfully!",
user: req.user
});
});

module.exports = router;