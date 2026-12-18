import { Link } from "react-router-dom";

function About() {
return (
<main className="min-h-screen bg-[#FFFDF5]">

  {/* Hero Section */}
  <section className="bg-green-950 text-white px-6 md:px-12 py-24">

    <div className="max-w-7xl mx-auto text-center">

      <p className="text-orange-400 font-semibold uppercase tracking-widest">
        Get to Know Us
      </p>

      <h1 className="text-4xl md:text-6xl font-bold mt-5">
        Discover the World
        <span className="text-orange-400"> Through Food.</span>
      </h1>

      <p className="text-gray-300 max-w-2xl mx-auto mt-6 leading-relaxed text-lg">
        From traditional African dishes to delicious meals from
        around the world, Promzy Kitchen brings the world of food
        closer to you.
      </p>

    </div>

  </section>

  {/* About Section */}
  <section className="px-6 md:px-12 py-20">

    <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">

      <div>

        <p className="text-orange-600 font-semibold uppercase tracking-widest">
          Who We Are
        </p>

        <h2 className="text-3xl md:text-4xl font-bold text-green-950 mt-4">
          Welcome to Promzy Kitchen
        </h2>

        <p className="text-gray-600 mt-6 leading-8">
          Promzy Kitchen is a food discovery platform created to
          connect people with amazing meals from different parts
          of the world.
        </p>

        <p className="text-gray-600 mt-4 leading-8">
          Whether you want to discover a new dish, find a restaurant
          nearby or learn how to prepare your favourite meal,
          Promzy Kitchen makes your food journey easier and more
          enjoyable.
        </p>

        <p className="text-gray-600 mt-4 leading-8">
          We believe food is more than something we eat. It is a
          way of experiencing different cultures, traditions and
          people.
        </p>

      </div>

      <div className="rounded-3xl overflow-hidden shadow-xl">

        <img
          src="https://images.unsplash.com/photo-1547592180-85f173990554"
          alt="A variety of delicious international dishes"
          className="w-full h-80 md:h-[450px] object-cover"
        />

      </div>

    </div>

  </section>

  {/* Mission and Vision */}
  <section className="bg-white px-6 md:px-12 py-20">

    <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8">

      <div className="bg-[#FFFDF5] p-8 md:p-10 rounded-3xl">

        <div className="text-4xl">🎯</div>

        <h2 className="text-2xl font-bold text-green-950 mt-5">
          Our Mission
        </h2>

        <p className="text-gray-600 mt-4 leading-8">
          To make discovering food, finding restaurants and
          learning new recipes simple and accessible to everyone,
          wherever they are in the world.
        </p>

      </div>

      <div className="bg-[#FFFDF5] p-8 md:p-10 rounded-3xl">

        <div className="text-4xl">🌍</div>

        <h2 className="text-2xl font-bold text-green-950 mt-5">
          Our Vision
        </h2>

        <p className="text-gray-600 mt-4 leading-8">
          To become a trusted worldwide platform where people
          explore different cuisines, discover new restaurants
          and share their love for food.
        </p>

      </div>

    </div>

  </section>

  {/* What We Offer */}
  <section className="px-6 md:px-12 py-20">

    <div className="max-w-7xl mx-auto">

      <div className="text-center max-w-2xl mx-auto">

        <p className="text-orange-600 font-semibold uppercase tracking-widest">
          Explore More
        </p>

        <h2 className="text-3xl md:text-4xl font-bold text-green-950 mt-4">
          What You Can Do With Promzy Kitchen
        </h2>

        <p className="text-gray-600 mt-4">
          Everything you need to make your food journey exciting.
        </p>

      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-14">

        {/* Explore Foods */}
        <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition">

          <div className="text-4xl">🍱</div>

          <h3 className="text-xl font-bold text-green-950 mt-5">
            Explore Foods
          </h3>

          <p className="text-gray-600 mt-3 leading-relaxed">
            Discover delicious dishes from different countries
            and explore cuisines from around the world.
          </p>

          <Link
            to="/explore"
            className="inline-block text-orange-600 font-semibold mt-6 hover:text-green-950"
          >
            Explore Foods →
          </Link>

        </div>

        {/* Find Restaurants */}
        <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition">

          <div className="text-4xl">🍽️</div>

          <h3 className="text-xl font-bold text-green-950 mt-5">
            Find Restaurants
          </h3>

          <p className="text-gray-600 mt-3 leading-relaxed">
            Discover restaurants where you can enjoy amazing
            meals and explore food around your area.
          </p>

          <Link
            to="/restaurants"
            className="inline-block text-orange-600 font-semibold mt-6 hover:text-green-950"
          >
            Find Restaurants →
          </Link>

        </div>

        {/* Recipes */}
        <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition">

          <div className="text-4xl">👨‍🍳</div>

          <h3 className="text-xl font-bold text-green-950 mt-5">
            Discover Recipes
          </h3>

          <p className="text-gray-600 mt-3 leading-relaxed">
            Learn how to prepare meals with ingredients and
            step-by-step cooking instructions.
          </p>

          <Link
            to="/recipes"
            className="inline-block text-orange-600 font-semibold mt-6 hover:text-green-950"
          >
            Explore Recipes →
          </Link>

        </div>

      </div>

    </div>

  </section>

  {/* Final CTA */}
  <section className="bg-green-950 px-6 md:px-12 py-20 text-center">

    <div className="max-w-3xl mx-auto">

      <h2 className="text-3xl md:text-4xl font-bold text-white">
        Your Next Favourite Meal Is Waiting.
      </h2>

      <p className="text-gray-300 mt-5 leading-relaxed">
        Start exploring delicious meals, discover new restaurants
        and experience the world one dish at a time.
      </p>

      <Link
        to="/explore"
        className="inline-block mt-8 bg-orange-500 text-white px-8 py-4 rounded-full font-semibold hover:bg-orange-600 transition"
      >
        Start Exploring →
      </Link>

    </div>

  </section>

</main>

);
}

export default About;