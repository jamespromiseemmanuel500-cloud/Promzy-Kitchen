import { useState } from "react";

const API = "https://www.themealdb.com/api/json/v1/1";

function Explore() {
const [search, setSearch] = useState("");
const [foods, setFoods] = useState([]);
const [selectedRecipe, setSelectedRecipe] = useState(null);
const [loading, setLoading] = useState(false);
const [recipeLoading, setRecipeLoading] = useState(false);
const [error, setError] = useState("");

async function searchFoods(e) {
e.preventDefault();

if (!search.trim()) return;

setLoading(true);
setError("");
setFoods([]);
setSelectedRecipe(null);

try {
  const response = await fetch(
    `${API}/search.php?s=${encodeURIComponent(search.trim())}`
  );

  if (!response.ok) {
    throw new Error("Search failed");
  }

  const data = await response.json();

  setFoods(data.meals || []);

  if (!data.meals) {
    setError("No food found. Try another food name.");
  }
} catch {
  setError("Something went wrong. Please try again.");
} finally {
  setLoading(false);
}

}

async function viewRecipe(id) {
setRecipeLoading(true);
setSelectedRecipe(null);

try {
  const response = await fetch(`${API}/lookup.php?i=${id}`);

  if (!response.ok) {
    throw new Error("Recipe could not be loaded");
  }

  const data = await response.json();

  setSelectedRecipe(data.meals?.[0] || null);
} catch {
  setError("Unable to load this recipe. Please try again.");
} finally {
  setRecipeLoading(false);
}

}

return (
<main className="min-h-screen bg-[#FFFDF5] px-6 md:px-12 py-16">
<div className="max-w-7xl mx-auto">

    <p className="text-orange-600 font-semibold uppercase tracking-widest">
      Discover New Flavours
    </p>

    <h1 className="text-4xl md:text-5xl font-bold text-green-950 mt-3">
      Explore Delicious Foods
    </h1>

    <p className="text-gray-600 mt-4 max-w-2xl">
      Search for any food you love and discover how to prepare it
      with easy-to-follow recipes.
    </p>

    {/* Search Bar */}
    <form
      onSubmit={searchFoods}
      className="flex flex-col sm:flex-row gap-3 mt-10 max-w-3xl"
    >
      <input
        type="text"
        placeholder="Search any food..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="flex-1 px-6 py-4 rounded-xl border border-gray-300 bg-white outline-none focus:border-orange-500"
      />

      <button
        type="submit"
        disabled={loading}
        className="bg-green-950 text-white px-8 py-4 rounded-xl font-semibold hover:bg-green-900 transition disabled:opacity-60"
      >
        {loading ? "Searching..." : "Search Food"}
      </button>
    </form>

    {/* Loading */}
    {loading && (
      <p className="text-center py-16 text-green-950">
        Searching for delicious foods...
      </p>
    )}

    {/* Error */}
    {error && (
      <p className="text-center py-12 text-orange-700">
        {error}
      </p>
    )}

    {/* Food Results */}
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">

      {foods.map((food) => (
        <article
          key={food.idMeal}
          className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition"
        >
          <img
            src={food.strMealThumb}
            alt={food.strMeal}
            loading="lazy"
            className="w-full h-56 object-cover"
          />

          <div className="p-6">

            <p className="text-orange-600 font-semibold text-sm">
              {food.strArea || "International"} Cuisine
            </p>

            <h2 className="text-xl font-bold text-green-950 mt-2">
              {food.strMeal}
            </h2>

            <button
              onClick={() => viewRecipe(food.idMeal)}
              className="w-full mt-5 bg-orange-500 text-green-950 py-3 rounded-xl font-semibold hover:bg-orange-400 transition"
            >
              View Recipe
            </button>

          </div>
        </article>
      ))}

    </div>

    {/* Recipe Loading */}
    {recipeLoading && (
      <p className="text-center py-10 text-green-950">
        Loading recipe...
      </p>
    )}

    {/* Selected Recipe */}
    {selectedRecipe && (
      <section className="mt-16 bg-white rounded-2xl shadow-lg p-6 md:p-10">

        <button
          onClick={() => setSelectedRecipe(null)}
          className="text-orange-600 font-semibold mb-6"
        >
          ← Back to foods
        </button>

        <div className="grid md:grid-cols-2 gap-10">

          <div>
            <img
              src={selectedRecipe.strMealThumb}
              alt={selectedRecipe.strMeal}
              className="w-full rounded-2xl"
            />

            <h2 className="text-3xl font-bold text-green-950 mt-6">
              {selectedRecipe.strMeal}
            </h2>

            <p className="text-orange-600 mt-2">
              {selectedRecipe.strArea} Cuisine
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-green-950 mb-5">
              Ingredients
            </h3>

            <ul className="space-y-3">
              {Array.from({ length: 20 }, (_, index) => {
                const ingredient =
                  selectedRecipe[`strIngredient${index + 1}`];

                const measure =
                  selectedRecipe[`strMeasure${index + 1}`];

                if (!ingredient?.trim()) return null;

                return (
                  <li
                    key={index}
                    className="border-b border-gray-200 pb-2 text-gray-700"
                  >
                    {measure} {ingredient}
                  </li>
                );
              })}
            </ul>
          </div>

        </div>

        <div className="mt-12">
          <h3 className="text-2xl font-bold text-green-950 mb-5">
            How to Prepare
          </h3>

          <p className="text-gray-700 leading-8 whitespace-pre-line">
            {selectedRecipe.strInstructions}
          </p>
        </div>

        {selectedRecipe.strYoutube && (
          <a
            href={selectedRecipe.strYoutube}
            target="_blank"
            rel="noreferrer"
            className="inline-block mt-8 bg-red-600 text-white px-6 py-3 rounded-xl font-semibold"
          >
            Watch Cooking Video
          </a>
        )}

      </section>
    )}

  </div>
</main>

);
}

export default Explore;