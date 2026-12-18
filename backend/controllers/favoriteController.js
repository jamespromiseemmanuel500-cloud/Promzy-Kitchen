const Favorite = require("../models/favoriteModel");

// Add a recipe to favorites
const addFavorite = async (req, res) => {
try {
const { recipeId, recipeName, recipeImage } = req.body;

if (!recipeId || !recipeName || !recipeImage) {
  return res.status(400).json({
    message: "Please provide all recipe details.",
  });
}

const favorite = await Favorite.create({
  user: req.user.id,
  recipeId,
  recipeName,
  recipeImage,
});

res.status(201).json({
  message: "Recipe added to favorites!",
  favorite,
});

} catch (error) {
if (error.code === 11000) {
return res.status(409).json({
message: "Recipe already exists in your favorites.",
});
}

res.status(500).json({
  message: "Could not add favorite.",
  error: error.message,
});

}
};

// Get all favorites belonging to the logged-in user
const getFavorites = async (req, res) => {
try {
const favorites = await Favorite.find({
user: req.user.id,
}).sort({ createdAt: -1 });

res.status(200).json({
  favorites,
});

} catch (error) {
res.status(500).json({
message: "Could not fetch favorites.",
});
}
};

// Remove a recipe from favorites
const removeFavorite = async (req, res) => {
try {
const favorite = await Favorite.findOneAndDelete({
_id: req.params.id,
user: req.user.id,
});

if (!favorite) {
  return res.status(404).json({
    message: "Favorite not found.",
  });
}

res.status(200).json({
  message: "Recipe removed from favorites.",
});

} catch (error) {
res.status(500).json({
message: "Could not remove favorite.",
});
}
};

module.exports = {
addFavorite,
getFavorites,
removeFavorite,
};