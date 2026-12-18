import { useState } from "react";

function Recipes() {
const [search, setSearch] = useState("");
const [recipes, setRecipes] = useState([]);
const [selectedRecipe, setSelectedRecipe] = useState(null);
const [loading, setLoading] = useState(false);
const [error, setError] = useState("");
const [favoriteMessage, setFavoriteMessage] = useState("");
const [savingRecipeId, setSavingRecipeId] = useState(null);

// Add recipe to favorites
async function addFavorite(recipe) {
try {
setSavingRecipeId(recipe.idMeal);
setFavoriteMessage("");

  const token = localStorage.getItem("token");

  const response = await fetch("https://promzy-kitchen-1.onrender.com/api/favorites", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      recipeId: String(recipe.idMeal),
      recipeName: recipe.strMeal,
      recipeImage: recipe.strMealThumb,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Could not save recipe.");
  }

  setFavoriteMessage("❤️ Recipe added to your favorites!");
} catch (err) {
  setFavoriteMessage(err.message);
} finally {
  setSavingRecipeId(null);
}

}

// Search recipes by name and ingredient
async function searchRecipes(e) {
e.preventDefault();

if (!search.trim()) {
  setError("Please enter a food name.");
  return;
}

try {
  setLoading(true);
  setError("");
  setFavoriteMessage("");
  setRecipes([]);
  setSelectedRecipe(null);

  const query = search.trim();

  // Search by meal name
  const nameResponse = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(query)}`
  );

  if (!nameResponse.ok) {
    throw new Error("Name search failed");
  }

  const nameData = await nameResponse.json();
  const nameResults = nameData.meals || [];

  // Search by ingredient
  const ingredientResponse = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?i=${encodeURIComponent(query)}`
  );

  if (!ingredientResponse.ok) {
    throw new Error("Ingredient search failed");
  }

  const ingredientData = await ingredientResponse.json();
  const ingredientResults = ingredientData.meals || [];

  // Get full details for ingredient results
  const detailedResults = await Promise.all(
    ingredientResults.slice(0, 10).map(async (meal) => {
      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${meal.idMeal}`
      );

      if (!response.ok) return null;

      const data = await response.json();
      return data.meals?.[0] || null;
    })
  );

  // Combine results and remove duplicates
  const combinedResults = [
    ...nameResults,
    ...detailedResults.filter(Boolean),
  ];

  const uniqueResults = Array.from(
    new Map(
      combinedResults.map((meal) => [meal.idMeal, meal])
    ).values()
  );

  setRecipes(uniqueResults);

  if (uniqueResults.length === 0) {
    setError("No recipes found. Try searching for another food.");
  }

} catch (err) {
  setError("Unable to load recipes. Please try again.");
  setRecipes([]);
} finally {
  setLoading(false);
}

}

// Get ingredients and measurements
function getIngredients(recipe) {
const ingredients = [];

for (let i = 1; i <= 20; i++) {
  const ingredient = recipe[`strIngredient${i}`];
  const measure = recipe[`strMeasure${i}`];

  if (ingredient && ingredient.trim()) {
    ingredients.push({
      ingredient,
      measure,
    });
  }
}

return ingredients;

}

return (
<main className="min-h-screen bg-[#FFFDF5] px-6 md:px-12 py-16">
<div className="max-w-7xl mx-auto">

    {/* Heading */}
    <div className="max-w-3xl">
      <p className="text-orange-600 font-semibold uppercase tracking-widest">
        Cook Something Delicious
      </p>

      <h1 className="text-4xl md:text-5xl font-bold text-green-950 mt-3">
        Discover Amazing Recipes
      </h1>

      <p className="text-gray-600 mt-4 leading-relaxed">
        Find delicious recipes from Africa and around the world.
        Discover ingredients and learn how to prepare your favourite meals.
      </p>
    </div>

    {/* Search */}
    <form
      onSubmit={searchRecipes}
      className="mt-10 flex flex-col sm:flex-row gap-4 max-w-3xl"
    >
      <input
        type="text"
        placeholder="Search for a recipe e.g. Jollof Rice..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="flex-1 px-6 py-4 rounded-full border border-gray-300 bg-white outline-none focus:border-orange-500"
      />

      <button
        type="submit"
        disabled={loading}
        className="bg-green-950 text-white px-8 py-4 rounded-full font-semibold hover:bg-green-800 transition disabled:opacity-60"
      >
        {loading ? "Searching..." : "Search Recipes"}
      </button>
    </form>

    {/* Error */}
    {error && (
      <p className="text-red-600 mt-6">{error}</p>
    )}

    {/* Favorite Message */}
    {favoriteMessage && (
      <p className="mt-6 text-green-800 font-semibold">
        {favoriteMessage}
      </p>
    )}

    {/* Recipe Details */}
    {selectedRecipe && (
      <section className="mt-14 bg-white rounded-3xl shadow-lg overflow-hidden">
        <img
          src={selectedRecipe.strMealThumb}
          alt={selectedRecipe.strMeal}
          className="w-full h-72 md:h-96 object-cover"
        />

        <div className="p-8 md:p-12">
          <p className="text-orange-600 font-semibold uppercase tracking-widest">
            {selectedRecipe.strCategory}
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-green-950 mt-3">
            {selectedRecipe.strMeal}
          </h2>

          <p className="text-gray-500 mt-3">
            🌍 {selectedRecipe.strArea}
          </p>

          {/* Add to Favorites */}
          <button
            onClick={() => addFavorite(selectedRecipe)}
            disabled={savingRecipeId === selectedRecipe.idMeal}
            className="mt-6 bg-red-500 text-white px-7 py-3 rounded-full font-semibold hover:bg-red-600 transition disabled:opacity-60"
          >
            {savingRecipeId === selectedRecipe.idMeal
              ? "Saving..."
              : "❤️ Add to Favorites"}
          </button>

          {/* Ingredients */}
          <div className="mt-10">
            <h3 className="text-2xl font-bold text-green-950">
              Ingredients
            </h3>

            <div className="grid sm:grid-cols-2 gap-4 mt-5">
              {getIngredients(selectedRecipe).map((item, index) => (
                <div
                  key={index}
                  className="bg-[#FFFDF5] p-4 rounded-xl flex justify-between gap-4"
                >
                  <span className="font-medium text-green-950">
                    {item.ingredient}
                  </span>

                  <span className="text-gray-500">
                    {item.measure}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Cooking Instructions */}
          <div className="mt-12">
            <h3 className="text-2xl font-bold text-green-950">
              Cooking Instructions
            </h3>

            <p className="text-gray-600 mt-5 leading-8 whitespace-pre-line">
              {selectedRecipe.strInstructions}
            </p>
          </div>

          {/* Video */}
          {selectedRecipe.strYoutube && (
            <a
              href={selectedRecipe.strYoutube}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-8 bg-orange-500 text-white px-7 py-3 rounded-full font-semibold hover:bg-orange-600 transition"
            >
              Watch Cooking Video ↗
            </a>
          )}

          <div>
            <button
              onClick={() => setSelectedRecipe(null)}
              className="mt-8 border border-green-950 text-green-950 px-7 py-3 rounded-full font-semibold hover:bg-green-950 hover:text-white transition"
            >
              Close Recipe
            </button>
          </div>
        </div>
      </section>
    )}

    {/* Recipe Cards */}
    {!selectedRecipe && recipes.length > 0 && (
      <section className="mt-14">
        <h2 className="text-3xl font-bold text-green-950">
          Search Results
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
          {recipes.map((recipe) => (
            <div
              key={recipe.idMeal}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300"
            >
              <img
                src={recipe.strMealThumb}
                alt={recipe.strMeal}
                className="w-full h-56 object-cover"
              />

              <div className="p-6">
                <p className="text-orange-600 text-sm font-semibold">
                  {recipe.strCategory || "Delicious Meal"}
                </p>

                <h3 className="text-2xl font-bold text-green-950 mt-2">
                  {recipe.strMeal}
                </h3>

                <p className="text-gray-500 mt-3">
                  🌍 {recipe.strArea || "International"}
                </p>

                {/* Add to Favorites */}
                <button
                  onClick={() => addFavorite(recipe)}
                  disabled={savingRecipeId === recipe.idMeal}
                  className="mt-5 w-full bg-red-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-red-600 transition disabled:opacity-60"
                >
                  {savingRecipeId === recipe.idMeal
                    ? "Saving..."
                    : "❤️ Add to Favorites"}
                </button>

                {/* View Recipe */}
                <button
                  onClick={() => {
                    setSelectedRecipe(recipe);
                    setFavoriteMessage("");
                    window.scrollTo({
                      top: 0,
                      behavior: "smooth",
                    });
                  }}
                  className="mt-4 w-full bg-green-950 text-white px-6 py-3 rounded-full font-semibold hover:bg-green-800 transition"
                >
                  View Recipe →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    )}

    {/* Empty State */}
    {!loading && recipes.length === 0 && !error && !selectedRecipe && (
      <div className="text-center py-24">
        <div className="text-6xl">🍲</div>

        <h2 className="text-2xl font-bold text-green-950 mt-5">
          What Would You Like to Cook?
        </h2>

        <p className="text-gray-500 mt-3">
          Search for your favourite meal and discover how to prepare it.
        </p>
      </div>
    )}

  </div>
</main>

);
}

export default Recipes;