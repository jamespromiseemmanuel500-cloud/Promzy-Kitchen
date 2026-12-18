import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Home() {
  const africanDishes = [
    {
      country: "Nigeria",
      flag: "🇳🇬",
      name: "Nigerian Jollof Rice",
      description:
        "A famous West African rice dish cooked in a rich tomato and pepper sauce, full of delicious flavour.",
      image:
        "https://commons.wikimedia.org/wiki/Special:FilePath/Jollof_rice_with_chicken.jpg?width=900",
      source: "https://commons.wikimedia.org/wiki/Category:Jollof_rice",
    },
    {
      country: "Ghana",
      flag: "🇬🇭",
      name: "Waakye",
      description:
        "A popular Ghanaian meal of rice and beans traditionally served with delicious sides.",
      image:
        "https://commons.wikimedia.org/wiki/Special:FilePath/Waakye_in_Ghana.jpg?width=900",
      source: "https://commons.wikimedia.org/wiki/File:Waakye_in_Ghana.jpg",
    },
    {
      country: "Senegal",
      flag: "🇸🇳",
      name: "Thieboudienne",
      description:
        "A traditional Senegalese dish of seasoned rice, fish and vegetables.",
      image:
        "https://commons.wikimedia.org/wiki/Special:FilePath/Thi%C3%A9boudi%C3%A8ne_Boukhonk_with_tamarind.jpg?width=900",
      source:
        "https://commons.wikimedia.org/wiki/File:Thi%C3%A9boudi%C3%A8ne_Boukhonk_with_tamarind.jpg",
    },
    {
      country: "Morocco",
      flag: "🇲🇦",
      name: "Moroccan Couscous",
      description:
        "Steamed couscous traditionally served with vegetables and flavourful sauce.",
      image:
        "https://commons.wikimedia.org/wiki/Special:FilePath/Couscous-1.jpg?width=900",
      source: "https://commons.wikimedia.org/wiki/File:Couscous-1.jpg",
    },
    {
      country: "Ethiopia",
      flag: "🇪🇹",
      name: "Doro Wat",
      description:
        "A spicy Ethiopian chicken stew commonly enjoyed with traditional injera.",
      image:
        "https://commons.wikimedia.org/wiki/Special:FilePath/Ethiopian_wat.jpg?width=900",
      source: "https://commons.wikimedia.org/wiki/File:Ethiopian_wat.jpg",
    },
    {
      country: "Kenya",
      flag: "🇰🇪",
      name: "Nyama Choma",
      description:
        "A popular Kenyan grilled meat dish often enjoyed with fresh sides.",
      image:
        "https://commons.wikimedia.org/wiki/Special:FilePath/Nyama_choma_barbeque.jpg?width=900",
      source: "https://commons.wikimedia.org/wiki/File:Nyama_choma_barbeque.jpg",
    },
    {
      country: "Egypt",
      flag: "🇪🇬",
      name: "Koshari",
      description:
        "A famous Egyptian street food made with rice, lentils, pasta and tomato sauce.",
      image:
        "https://commons.wikimedia.org/wiki/Special:FilePath/Egyptian_food_Koshary.jpg?width=900",
      source: "https://commons.wikimedia.org/wiki/File:Egyptian_food_Koshary.jpg",
    },
    {
      country: "South Africa",
      flag: "🇿🇦",
      name: "Bobotie",
      description:
        "A traditional South African baked dish made with spiced minced meat and egg custard.",
      image:
        "https://commons.wikimedia.org/wiki/Special:FilePath/Bobotie%2C_South_African_dish.jpg?width=900",
      source:
        "https://commons.wikimedia.org/wiki/File:Bobotie,_South_African_dish.jpg",
    },
  ];

  // Slideshow state
  const [currentDishIndex, setCurrentDishIndex] = useState(0);

  const currentDish = africanDishes[currentDishIndex];

  // Automatically change the food image every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentDishIndex(
        (previousIndex) => (previousIndex + 1) % africanDishes.length
      );
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  // Previous image
  function previousDish() {
    setCurrentDishIndex((previousIndex) =>
      previousIndex === 0 ? africanDishes.length - 1 : previousIndex - 1
    );
  }

  // Next image
  function nextDish() {
    setCurrentDishIndex(
      (previousIndex) => (previousIndex + 1) % africanDishes.length
    );
  }

  return (
    <main className="min-h-screen bg-[#FFFDF5]">

      {/* HERO SECTION */}
      <section className="bg-[#FFFDF5] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* LEFT: HERO TEXT */}
            <div>
              <p className="text-orange-600 font-bold uppercase tracking-[3px] text-sm mb-5">
                Welcome to Promzy Kitchen
              </p>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-green-950 leading-tight">
                Discover the
                <span className="text-orange-500"> Taste </span>
                of Africa.
              </h1>

              <p className="text-gray-600 text-lg mt-7 leading-relaxed max-w-xl">
                From delicious Nigerian Jollof to traditional meals
                from across Africa, discover amazing dishes, explore
                new flavours and bring African food culture closer
                to your kitchen.
              </p>

              <div className="flex flex-wrap gap-4 mt-9">
                <Link
                  to="/explore"
                  className="bg-orange-500 text-white px-8 py-4 rounded-full font-bold shadow-lg hover:bg-orange-600 hover:-translate-y-1 transition duration-300"
                >
                  Explore Our Kitchen →
                </Link>

                <Link
                  to="/register"
                  className="border-2 border-green-950 text-green-950 px-8 py-4 rounded-full font-bold hover:bg-green-950 hover:text-white transition duration-300"
                >
                  Join Us Today
                </Link>
              </div>

              {/* STATISTICS */}
              <div className="flex gap-8 mt-12">
                <div>
                  <h3 className="text-3xl font-extrabold text-green-950">
                    8+
                  </h3>
                  <p className="text-gray-500 text-sm mt-1">
                    African Dishes
                  </p>
                </div>

                <div>
                  <h3 className="text-3xl font-extrabold text-green-950">
                    7+
                  </h3>
                  <p className="text-gray-500 text-sm mt-1">
                    Countries
                  </p>
                </div>

                <div>
                  <h3 className="text-3xl font-extrabold text-green-950">
                    ∞
                  </h3>
                  <p className="text-gray-500 text-sm mt-1">
                    Flavours
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT: AUTOMATIC FOOD SLIDESHOW */}
            <div className="relative">

              {/* Background Effects */}
              <div className="absolute -top-6 -right-5 w-40 h-40 bg-orange-200 rounded-full blur-3xl opacity-70"></div>

              <div className="absolute -bottom-8 -left-6 w-40 h-40 bg-green-200 rounded-full blur-3xl opacity-70"></div>

              {/* Image Container */}
              <div className="relative rounded-[35px] overflow-hidden shadow-2xl border-8 border-white">
                <img
                  key={currentDish.name}
                  src={currentDish.image}
                  alt={`${currentDish.name} from ${currentDish.country}`}
                  className="w-full h-[380px] md:h-[520px] object-cover animate-[fadeIn_0.8s_ease-in-out]"
                />

                {/* Dark Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none"></div>

                {/* Food Information */}
                <div className="absolute bottom-8 left-8 right-8 text-white">
                  <p className="text-orange-300 font-semibold uppercase tracking-widest text-sm">
                    {currentDish.flag} {currentDish.country}
                  </p>

                  <h2 className="text-3xl md:text-4xl font-bold mt-2">
                    {currentDish.name}
                  </h2>

                  <p className="mt-2 text-gray-200">
                    {currentDish.description}
                  </p>

                  <a
                    href={currentDish.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-4 text-orange-300 text-sm font-semibold hover:text-white transition"
                  >
                    View Photo Source →
                  </a>
                </div>

                {/* Previous Button */}
                <button
                  onClick={previousDish}
                  aria-label="Previous food image"
                  className="absolute top-1/2 left-4 -translate-y-1/2 bg-white/90 text-green-950 w-11 h-11 rounded-full shadow-lg hover:bg-orange-400 transition flex items-center justify-center text-2xl"
                >
                  ‹
                </button>

                {/* Next Button */}
                <button
                  onClick={nextDish}
                  aria-label="Next food image"
                  className="absolute top-1/2 right-4 -translate-y-1/2 bg-white/90 text-green-950 w-11 h-11 rounded-full shadow-lg hover:bg-orange-400 transition flex items-center justify-center text-2xl"
                >
                  ›
                </button>
              </div>

              {/* SLIDESHOW INDICATORS */}
              <div className="flex justify-center items-center gap-3 mt-6">
                {africanDishes.map((dish, index) => (
                  <button
                    key={dish.name}
                    onClick={() => setCurrentDishIndex(index)}
                    aria-label={`Show ${dish.name}`}
                    aria-current={currentDishIndex === index ? "true" : undefined}
                    className={`h-3 rounded-full transition-all duration-300 ${
                      currentDishIndex === index
                        ? "w-9 bg-orange-500"
                        : "w-3 bg-gray-300 hover:bg-green-700"
                    }`}
                  />
                ))}
              </div>

              {/* FLOATING BADGE */}
              <div className="absolute -bottom-6 -right-3 md:-right-6 bg-white shadow-xl rounded-2xl p-5">
                <p className="text-3xl">🍲</p>

                <p className="font-bold text-green-950 mt-2">
                  Made with Love
                </p>

                <p className="text-gray-500 text-xs">
                  Celebrating African Cuisine
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* POPULAR AFRICAN DISHES SECTION */}
      <section className="py-20 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14">
            <p className="text-orange-500 font-bold uppercase tracking-widest text-sm">
              Explore African Flavours
            </p>

            <h2 className="text-3xl md:text-5xl font-extrabold text-green-950 mt-3">
              Popular African Dishes
            </h2>

            <p className="text-gray-500 max-w-2xl mx-auto mt-5 leading-relaxed">
              Discover delicious meals from different African countries.
              Every dish has a unique taste, story and tradition.
            </p>
          </div>

          {/* FOOD CARDS */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {africanDishes.map((dish) => (
              <div
                key={dish.name}
                className="group bg-[#FFFDF5] rounded-3xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-2 transition duration-300"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    loading="lazy"
                    className="w-full h-56 object-cover group-hover:scale-110 transition duration-500"
                  />

                  <span className="absolute top-4 left-4 bg-white px-4 py-2 rounded-full text-sm font-bold text-green-950 shadow">
                    {dish.flag} {dish.country}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-green-950">
                    {dish.name}
                  </h3>

                  <p className="text-gray-600 text-sm leading-relaxed mt-3 min-h-[72px]">
                    {dish.description}
                  </p>

                  <Link
                    to="/recipes"
                    className="inline-flex items-center gap-2 mt-5 text-orange-600 font-bold hover:text-green-950 transition"
                  >
                    View Recipes <span>→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* EXPLORE BUTTON */}
          <div className="text-center mt-14">
            <Link
              to="/explore"
              className="inline-block bg-green-950 text-white px-9 py-4 rounded-full font-bold shadow-lg hover:bg-orange-500 hover:-translate-y-1 transition duration-300"
            >
              Explore More Dishes →
            </Link>
          </div>

        </div>
      </section>

      {/* WHY CHOOSE PROMZY KITCHEN */}
      <section className="py-20 px-6 md:px-12 bg-[#FFFDF5]">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14">
            <p className="text-orange-500 font-bold uppercase tracking-widest text-sm">
              What Makes Us Special
            </p>

            <h2 className="text-3xl md:text-5xl font-extrabold text-green-950 mt-3">
              Why Choose Promzy Kitchen?
            </h2>

            <p className="text-gray-600 max-w-2xl mx-auto mt-5">
              Everything you need to explore African food, discover recipes
              and enjoy amazing cooking experiences.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">

            {/* DISCOVER FOODS */}
            <div className="bg-white p-8 rounded-3xl shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300">
              <div className="text-5xl mb-6">🍲</div>

              <h3 className="text-xl font-bold text-green-950">
                Discover African Foods
              </h3>

              <p className="text-gray-600 mt-4 leading-relaxed">
                Explore delicious meals and traditional dishes from
                different African countries.
              </p>
            </div>

            {/* EASY RECIPES */}
            <div className="bg-white p-8 rounded-3xl shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300">
              <div className="text-5xl mb-6">👨‍🍳</div>

              <h3 className="text-xl font-bold text-green-950">
                Easy Recipes
              </h3>

              <p className="text-gray-600 mt-4 leading-relaxed">
                Follow simple cooking instructions and learn how to
                prepare your favourite meals.
              </p>
            </div>

            {/* FAVOURITES */}
            <div className="bg-white p-8 rounded-3xl shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300">
              <div className="text-5xl mb-6">❤️</div>

              <h3 className="text-xl font-bold text-green-950">
                Save Favourites
              </h3>

              <p className="text-gray-600 mt-4 leading-relaxed">
                Save recipes you love and easily find them whenever
                you want to cook.
              </p>
            </div>

            {/* RESTAURANTS */}
            <div className="bg-white p-8 rounded-3xl shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300">
              <div className="text-5xl mb-6">📍</div>

              <h3 className="text-xl font-bold text-green-950">
                Find Restaurants
              </h3>

              <p className="text-gray-600 mt-4 leading-relaxed">
                Discover restaurants where you can enjoy delicious
                African meals.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-green-950 py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14">
            <p className="text-orange-400 font-semibold uppercase tracking-widest">
              Simple & Easy
            </p>

            <h2 className="text-3xl md:text-5xl font-bold text-white mt-3">
              How Promzy Kitchen Works
            </h2>

            <p className="text-gray-300 mt-4 max-w-2xl mx-auto">
              Whether you want to enjoy a delicious meal outside or prepare
              something special at home, we've got you covered.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">

            {/* FIND RESTAURANTS */}
            <div className="bg-white rounded-3xl p-8 md:p-10">
              <div className="text-5xl mb-6">🍽️</div>

              <h3 className="text-2xl font-bold text-green-950">
                Find Restaurants
              </h3>

              <p className="text-gray-600 mt-4 leading-relaxed">
                Craving your favourite African dish? Discover nearby
                restaurants, explore their menus and find places
                where you can enjoy delicious meals.
              </p>

              <Link
                to="/restaurants"
                className="inline-block mt-7 bg-green-950 text-white px-7 py-3 rounded-full font-semibold hover:bg-green-800 transition"
              >
                Find Restaurants →
              </Link>
            </div>

            {/* COOK AT HOME */}
            <div className="bg-orange-100 rounded-3xl p-8 md:p-10">
              <div className="text-5xl mb-6">👨‍🍳</div>

              <h3 className="text-2xl font-bold text-green-950">
                Cook at Home
              </h3>

              <p className="text-gray-700 mt-4 leading-relaxed">
                Become your own chef! Explore African recipes,
                discover the ingredients you need and follow
                simple step-by-step cooking instructions.
              </p>

              <Link
                to="/recipes"
                className="inline-block mt-7 bg-orange-500 text-white px-7 py-3 rounded-full font-semibold hover:bg-orange-600 transition"
              >
                Explore Recipes →
              </Link>
            </div>

          </div>
        </div>
      </section>
            {/* FOOTER SECTION */}
      <footer className="bg-green-950 text-white pt-16 pb-8 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-white/20">

            {/* BRAND */}
            <div>
              <Link to="/" className="text-3xl font-extrabold">
                Promzy<span className="text-orange-500">Kitchen.</span>
              </Link>

              <p className="text-gray-300 leading-relaxed mt-5">
                Discover the rich taste of Africa. Explore traditional
                dishes, learn delicious recipes and celebrate African
                food culture with us.
              </p>

              <p className="mt-6 text-orange-400 font-semibold">
                ❤️ Made with love for African food.
              </p>
            </div>

            {/* QUICK LINKS */}
            <div>
              <h3 className="text-xl font-bold mb-6">
                Quick Links
              </h3>

              <ul className="space-y-4 text-gray-300">
                <li>
                  <Link to="/" className="hover:text-orange-400 transition">
                    Home
                  </Link>
                </li>

                <li>
                  <Link to="/about" className="hover:text-orange-400 transition">
                    About Us
                  </Link>
                </li>

                <li>
                  <Link to="/explore" className="hover:text-orange-400 transition">
                    Explore Foods
                  </Link>
                </li>

                <li>
                  <Link to="/recipes" className="hover:text-orange-400 transition">
                    Recipes
                  </Link>
                </li>

                <li>
                  <Link to="/restaurants" className="hover:text-orange-400 transition">
                    Restaurants
                  </Link>
                </li>
              </ul>
            </div>

            {/* EXPLORE */}
            <div>
              <h3 className="text-xl font-bold mb-6">
                Explore More
              </h3>

              <ul className="space-y-4 text-gray-300">
                <li>
                  <Link to="/favorites" className="hover:text-orange-400 transition">
                    My Favourite Recipes
                  </Link>
                </li>

                <li>
                  <Link to="/recipes" className="hover:text-orange-400 transition">
                    Cooking Recipes
                  </Link>
                </li>

                <li>
                  <Link to="/explore" className="hover:text-orange-400 transition">
                    African Dishes
                  </Link>
                </li>

                <li>
                  <Link to="/register" className="hover:text-orange-400 transition">
                    Create Account
                  </Link>
                </li>
              </ul>
            </div>

            {/* CONTACT */}
            <div>
              <h3 className="text-xl font-bold mb-6">
                Get in Touch
              </h3>

              <p className="text-gray-300 leading-relaxed">
                Have questions, suggestions or feedback?
                We'd love to hear from you.
              </p>

              <Link
                to="/contact"
                className="inline-block mt-6 bg-orange-500 text-white px-7 py-3 rounded-full font-bold hover:bg-orange-600 transition"
              >
                Contact Us →
              </Link>

              <div className="mt-7">
                <p className="text-orange-400 font-semibold">
                  Follow Your Taste!
                </p>

                <p className="text-gray-400 text-sm mt-2">
                  Celebrating African food, one meal at a time.
                </p>
              </div>
            </div>

          </div>

          {/* BOTTOM FOOTER */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-5 pt-8 text-gray-400 text-sm">

            <p>
              © {new Date().getFullYear()} Promzy Kitchen.
              All rights reserved.
            </p>

            <p>
              Designed with ❤️ for African Cuisine.
            </p>

            <Link
              to="/"
              className="text-orange-400 hover:text-white transition"
            >
              Back to Top ↑
            </Link>

          </div>

        </div>
      </footer>

    </main>
  );
}

export default Home;