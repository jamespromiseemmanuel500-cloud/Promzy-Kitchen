import { useState } from "react";

function Restaurants() {
const [selectedRestaurant, setSelectedRestaurant] = useState(null);
const [nearbyRestaurants, setNearbyRestaurants] = useState([]);
const [loading, setLoading] = useState(false);
const [locationError, setLocationError] = useState("");
const [locationFound, setLocationFound] = useState(false);

const restaurants = [
{
id: 1,
name: "The Yellow Chilli",
location: "Lagos, Nigeria",
category: "Nigerian & African Cuisine",
image:
"https://images.unsplash.com/photo-1517248135467-4c7edcad34c4",
description:
"The Yellow Chilli celebrates Nigerian and African food with a modern dining experience.",
dishes: ["Jollof Rice", "Seafood Okra", "Grilled Fish"],
website: "https://yellowchilling.com/about.html",
},
{
id: 2,
name: "Nkoyo",
location: "Abuja, Nigeria",
category: "Nigerian Cuisine",
image:
"https://images.unsplash.com/photo-1514933651103-005eec06c04b",
description:
"Nkoyo offers Nigerian and African meals in a modern restaurant setting.",
dishes: ["Jollof Rice", "Pounded Yam", "Pepper Soup"],
website: "https://nkoyoinc.com",
},
{
id: 3,
name: "Terra Kulture",
location: "Victoria Island, Lagos",
category: "African Dining & Culture",
image:
"https://images.unsplash.com/photo-1414235077428-338989a2e8c0",
description:
"Terra Kulture brings Nigerian food, art and culture together.",
dishes: ["Ofada Rice", "Efo Riro", "Pounded Yam"],
website: "https://restaurant.terrakulture.com/",
},
];

// Calculate distance between two locations
function calculateDistance(lat1, lon1, lat2, lon2) {
const earthRadius = 6371;

const toRadians = (degrees) => (degrees * Math.PI) / 180;

const dLat = toRadians(lat2 - lat1);
const dLon = toRadians(lon2 - lon1);

const a =
  Math.sin(dLat / 2) ** 2 +
  Math.cos(toRadians(lat1)) *
    Math.cos(toRadians(lat2)) *
    Math.sin(dLon / 2) ** 2;

const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

return earthRadius * c;

}

// Find restaurants close to the visitor
function findNearbyRestaurants() {
if (!navigator.geolocation) {
setLocationError("Your browser does not support location services.");
return;
}

setLoading(true);
setLocationError("");
setNearbyRestaurants([]);
setLocationFound(false);

navigator.geolocation.getCurrentPosition(
  async (position) => {
    const latitude = position.coords.latitude;
    const longitude = position.coords.longitude;

    try {
      const query = `
        [out:json][timeout:25];
        (
          node["amenity"="restaurant"](around:5000,${latitude},${longitude});
          way["amenity"="restaurant"](around:5000,${latitude},${longitude});
          relation["amenity"="restaurant"](around:5000,${latitude},${longitude});
        );
        out center tags;
      `;

      const response = await fetch(
        "https://overpass-api.de/api/interpreter",
        {
          method: "POST",
          body: query,
        }
      );

      if (!response.ok) {
        throw new Error("Unable to search for restaurants.");
      }

      const data = await response.json();

      const results = data.elements
        .map((place) => {
          const lat = place.lat ?? place.center?.lat;
          const lon = place.lon ?? place.center?.lon;

          if (lat == null || lon == null) return null;

          return {
            id: place.id,
            name: place.tags?.name || "Unnamed Restaurant",
            cuisine: place.tags?.cuisine || "Cuisine not listed",
            address:
              [
                place.tags?.["addr:street"],
                place.tags?.["addr:city"],
              ]
                .filter(Boolean)
                .join(", ") || "Address not listed",
            distance: calculateDistance(
              latitude,
              longitude,
              lat,
              lon
            ),
            lat,
            lon,
          };
        })
        .filter(Boolean)
        .sort((a, b) => a.distance - b.distance);

      setNearbyRestaurants(results);
      setLocationFound(true);
    } catch (error) {
      setLocationError(
        "We couldn't find restaurants right now. Please try again."
      );
    } finally {
      setLoading(false);
    }
  },
  (error) => {
    setLoading(false);

    if (error.code === 1) {
      setLocationError(
        "Location permission was denied. Please allow location access in your browser."
      );
    } else if (error.code === 2) {
      setLocationError("Your location could not be determined.");
    } else {
      setLocationError("Location request timed out. Please try again.");
    }
  },
  {
    enableHighAccuracy: false,
    timeout: 15000,
    maximumAge: 60000,
  }
);

}

return (
<main className="min-h-screen bg-[#FFFDF5] px-6 md:px-12 py-16">
<div className="max-w-7xl mx-auto">

    {/* Page Heading */}
    <div className="max-w-2xl">
      <p className="text-orange-600 font-semibold uppercase tracking-widest">
        Discover Great Places
      </p>

      <h1 className="text-4xl md:text-5xl font-bold text-green-950 mt-3">
        Find Amazing Restaurants
      </h1>

      <p className="text-gray-600 mt-4 leading-relaxed">
        Discover restaurants where you can enjoy delicious meals
        and experience the amazing taste of African cuisine.
      </p>
    </div>

    {/* Find Nearby Restaurants */}
    <section className="mt-12 bg-green-950 rounded-3xl p-8 md:p-12 text-white">
      <div className="max-w-2xl">

        <p className="text-orange-400 font-semibold uppercase tracking-widest">
          Explore Your Area
        </p>

        <h2 className="text-3xl md:text-4xl font-bold mt-3">
          Restaurants Near You
        </h2>

        <p className="text-gray-300 mt-4 leading-relaxed">
          Don't want to travel far? Let us help you discover
          restaurants close to your current location.
        </p>

        <button
          onClick={findNearbyRestaurants}
          disabled={loading}
          className="mt-7 bg-orange-500 text-white px-8 py-4 rounded-full font-semibold hover:bg-orange-600 transition disabled:opacity-60"
        >
          {loading
            ? "Finding Restaurants..."
            : "📍 Find Restaurants Near Me"}
        </button>

        <p className="text-gray-400 text-sm mt-4">
          Your browser will ask for permission to access your location.
        </p>

      </div>
    </section>

    {/* Location Error */}
    {locationError && (
      <div className="mt-8 bg-red-50 text-red-700 p-5 rounded-xl">
        {locationError}
      </div>
    )}

    {/* Nearby Restaurant Results */}
    {locationFound && (
      <section className="mt-14">

        <h2 className="text-3xl font-bold text-green-950">
          Restaurants Close to You
        </h2>

        <p className="text-gray-600 mt-2">
          Showing restaurants within approximately 5 kilometres.
        </p>

        {nearbyRestaurants.length === 0 ? (
          <div className="mt-8 bg-white p-8 rounded-2xl text-center shadow-sm">
            <p className="text-4xl">🍽️</p>
            <h3 className="text-xl font-bold text-green-950 mt-4">
              No Restaurants Found
            </h3>
            <p className="text-gray-500 mt-2">
              We couldn't find listed restaurants nearby.
              Try again in another area.
            </p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">

            {nearbyRestaurants.map((restaurant) => (
              <div
                key={restaurant.id}
                className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition"
              >
                <div className="text-4xl">🍴</div>

                <h3 className="text-xl font-bold text-green-950 mt-4">
                  {restaurant.name}
                </h3>

                <p className="text-orange-600 text-sm mt-2">
                  {restaurant.cuisine}
                </p>

                <p className="text-gray-500 mt-3">
                  📍 {restaurant.address}
                </p>

                <p className="text-green-800 font-semibold mt-3">
                  {restaurant.distance.toFixed(2)} km away
                </p>

                <a
                  href={`https://www.openstreetmap.org/?mlat=${restaurant.lat}&mlon=${restaurant.lon}#map=17/${restaurant.lat}/${restaurant.lon}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-5 bg-green-950 text-white px-6 py-3 rounded-full font-semibold hover:bg-green-800 transition"
                >
                  View Location ↗
                </a>
              </div>
            ))}

          </div>
        )}

        <p className="text-xs text-gray-500 mt-6">
          Restaurant information is provided by OpenStreetMap
          contributors. Listings may be incomplete or outdated.
        </p>

      </section>
    )}

    {/* Existing Restaurants */}
    <section className="mt-20">

      <h2 className="text-3xl font-bold text-green-950">
        Featured Restaurants
      </h2>

      <p className="text-gray-600 mt-3">
        Explore some restaurants serving delicious African meals.
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">

        {restaurants.map((restaurant) => (
          <div
            key={restaurant.id}
            className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300"
          >
            <img
              src={restaurant.image}
              alt={restaurant.name}
              className="w-full h-56 object-cover"
            />

            <div className="p-6">

              <p className="text-orange-600 text-sm font-semibold">
                {restaurant.category}
              </p>

              <h3 className="text-2xl font-bold text-green-950 mt-2">
                {restaurant.name}
              </h3>

              <p className="text-gray-500 mt-3">
                📍 {restaurant.location}
              </p>

              <p className="text-gray-600 mt-4">
                {restaurant.description}
              </p>

              <button
                onClick={() => {
                  setSelectedRestaurant(restaurant);
                  window.scrollTo({
                    top: 0,
                    behavior: "smooth",
                  });
                }}
                className="mt-6 bg-green-950 text-white px-6 py-3 rounded-full font-semibold hover:bg-green-800 transition"
              >
                View Restaurant →
              </button>

            </div>
          </div>
        ))}

      </div>
    </section>

    {/* Featured Restaurant Details */}
    {selectedRestaurant && (
      <section className="mt-16 bg-white rounded-3xl shadow-lg overflow-hidden">

        <img
          src={selectedRestaurant.image}
          alt={selectedRestaurant.name}
          className="w-full h-72 md:h-96 object-cover"
        />

        <div className="p-8 md:p-12">

          <p className="text-orange-600 font-semibold">
            {selectedRestaurant.category}
          </p>

          <h2 className="text-3xl font-bold text-green-950 mt-3">
            {selectedRestaurant.name}
          </h2>

          <p className="text-gray-500 mt-4">
            📍 {selectedRestaurant.location}
          </p>

          <p className="text-gray-600 mt-6 leading-relaxed">
            {selectedRestaurant.description}
          </p>

          <h3 className="text-2xl font-bold text-green-950 mt-8">
            Popular Dishes
          </h3>

          <div className="grid sm:grid-cols-2 gap-4 mt-5">

            {selectedRestaurant.dishes.map((dish) => (
              <div
                key={dish}
                className="bg-[#FFFDF5] p-4 rounded-xl"
              >
                🍲 {dish}
              </div>
            ))}

          </div>

          <div className="flex flex-wrap gap-4 mt-10">

            <a
              href={selectedRestaurant.website}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-orange-500 text-white px-7 py-3 rounded-full font-semibold hover:bg-orange-600 transition"
            >
              Visit Website ↗
            </a>

            <button
              onClick={() => setSelectedRestaurant(null)}
              className="border border-green-950 text-green-950 px-7 py-3 rounded-full font-semibold hover:bg-green-950 hover:text-white transition"
            >
              Close Details
            </button>

          </div>

        </div>
      </section>
    )}

  </div>
</main>

);
}

export default Restaurants;