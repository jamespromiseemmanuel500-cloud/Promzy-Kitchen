const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
addFavorite,
getFavorites,
removeFavorite,
} = require("../controllers/favoriteController");

// Add a recipe to favorites
router.post("/", protect, addFavorite);

// Get all saved recipes
router.get("/", protect, getFavorites);

// Remove a saved recipe
router.delete("/:id", protect, removeFavorite);

module.exports = router;