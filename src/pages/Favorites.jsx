import { useEffect, useState } from "react";

function Favorites() {
const [favorites, setFavorites] = useState([]);
const [selectedRecipe, setSelectedRecipe] = useState(null);
const [loading, setLoading] = useState(true);
const [detailLoading, setDetailLoading] = useState(false);
const [error, setError] = useState("");

const token = localStorage.getItem("token");

// Fetch saved recipes
async function fetchFavorites() {
  try {
    const response = await fetch("https://promzy-kitchen-1.onrender.com/api/favorites", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Could not load favorites.");
    }

    setFavorites(data.favorites);
  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
}

useEffect(() => {
  fetchFavorites();
}, []);

// Open complete recipe
async function openRecipe(recipeId) {
  try {
    setDetailLoading(true);
    setError("");
    setSelectedRecipe(null);

    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${encodeURIComponent(recipeId)}`
    );

    const data = await response.json();

    if (!response.ok || !data.meals?.[0]) {
      throw new Error("Could not load recipe details.");
    }

    setSelectedRecipe(data.meals[0]);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  } catch (err) {
    setError(err.message);
  } finally {
    setDetailLoading(false);
  }
}

// Remove favorite
async function removeFavorite(id) {
  try {
    const response = await fetch(
      `https://promzy-kitchen-1.onrender.com/api/favorites/${id}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Could not remove favorite.");
    }

    setFavorites((previous) =>
      previous.filter((recipe) => recipe._id !== id)
    );

    setError("");
  } catch (err) {
    setError(err.message);
  }
}
// Get ingredients
function getIngredients(recipe) {
const ingredients = [];

for (let i = 1; i <= 20; i++) {
  const ingredient = recipe[`strIngredient${i}`];
  const measure = recipe[`strMeasure${i}`];

  if (ingredient && ingredient.trim()) {
    ingredients.push({ ingredient, measure });
  }
}

return ingredients;

}

if (loading) {
return (
<div className="min-h-screen bg-[#FFFDF5] flex items-center justify-center">
<p className="text-xl font-semibold text-green-950">
Loading your favorite recipes...
</p>
</div>
);
}

return (
<main className="min-h-screen bg-[#FFFDF5] px-6 md:px-12 py-16">
<div className="max-w-7xl mx-auto">

    {/* Heading */}
    <div className="text-center mb-14">
      <p className="text-orange-500 font-bold uppercase tracking-[0.3em]">
        Your Personal Collection
      </p>

      <h1 className="text-4xl md:text-6xl font-extrabold text-green-950 mt-4">
        MY FAVORITE RECIPES
      </h1>

      <div className="w-24 h-1.5 bg-orange-500 rounded-full mx-auto mt-6"></div>

      <p className="text-gray-600 mt-6 text-lg max-w-2xl mx-auto">
        All your favourite meals in one place. Discover them,
        explore their ingredients and bring them to life in your kitchen.
      </p>

      <p className="text-green-900 font-semibold mt-5">
        ❤️ {favorites.length} Saved Recipes
      </p>
    </div>

    {/* Error */}
    {error && (
      <p className="text-red-600 text-center mb-8">
        {error}
      </p>
    )}

    {/* Recipe Details */}
    {selectedRecipe && (
      <section className="bg-white rounded-3xl shadow-xl overflow-hidden mb-12">
        <img
          src={selectedRecipe.strMealThumb}
          alt={selectedRecipe.strMeal}
          className="w-full h-72 md:h-96 object-cover"
        />

        <div className="p-8 md:p-12">
          <p className="text-orange-500 font-bold uppercase tracking-widest">
            {selectedRecipe.strCategory}
          </p>

          <h2 className="text-3xl md:text-5xl font-extrabold text-green-950 mt-3">
            {selectedRecipe.strMeal}
          </h2>

          <p className="text-gray-500 mt-3">
            🌍 {selectedRecipe.strArea}
          </p>

          {/* Ingredients */}
          <div className="mt-12">
            <h3 className="text-2xl font-bold text-green-950">
              Ingredients
            </h3>

            <div className="grid sm:grid-cols-2 gap-4 mt-6">
              {getIngredients(selectedRecipe).map((item, index) => (
                <div
                  key={index}
                  className="bg-[#FFFDF5] p-4 rounded-xl flex justify-between gap-4"
                >
                  <span className="font-semibold text-green-950">
                    {item.ingredient}
                  </span>

                  <span className="text-gray-500">
                    {item.measure}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Instructions */}
          <div className="mt-12">
            <h3 className="text-2xl font-bold text-green-950">
              Cooking Instructions
            </h3>

            <p className="text-gray-600 mt-5 leading-8 whitespace-pre-line">
              {selectedRecipe.strInstructions}
            </p>
          </div>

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

          <button
            onClick={() => setSelectedRecipe(null)}
            className="block mt-10 border-2 border-green-950 text-green-950 px-8 py-3 rounded-full font-bold hover:bg-green-950 hover:text-white transition"
          >
            ← Back to My Favorites
          </button>
        </div>
      </section>
    )}

    {/* Recipe Cards */}
    {!selectedRecipe && (
      <>
        {favorites.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl shadow-sm">
            <div className="text-7xl">🍲</div>

            <h2 className="text-2xl font-bold text-green-950 mt-6">
              Your Favorites Are Empty
            </h2>

            <p className="text-gray-500 mt-3">
              Explore our recipes and save your favourite meals here.
            </p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {favorites.map((recipe) => (
              <div
                key={recipe._id}
                className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-2 transition duration-300"
              >
                <button
                  type="button"
                  onClick={() => openRecipe(recipe.recipeId)}
                  className="block w-full text-left"
                >
                  <img
                    src={recipe.recipeImage}
                    alt={recipe.recipeName}
                    className="w-full h-60 object-cover"
                  />

                  <div className="p-6">
                    <h2 className="text-2xl font-bold text-green-950">
                      {recipe.recipeName}
                    </h2>

                    <p className="text-orange-500 font-semibold mt-3">
                      View Full Recipe →
                    </p>
                  </div>
                </button>

                <div className="px-6 pb-6">
                  <button
                    onClick={() => removeFavorite(recipe._id)}
                    className="w-full bg-red-500 text-white py-3 rounded-full font-semibold hover:bg-red-600 transition"
                  >
                    Remove from Favorites
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </>
    )}

    {detailLoading && (
      <p className="text-center text-green-950 font-semibold mt-8">
        Loading recipe details...
      </p>
    )}

  </div>
</main>

);
}

export default Favorites;