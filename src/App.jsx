import { Routes, Route, Navigate, Outlet, Link } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Explore from "./pages/Explore";
import Restaurants from "./pages/Restaurants";
import Recipes from "./pages/Recipes";
import About from "./pages/About";
import Contact from "./pages/Contact";
import SignIn from "./pages/SignIn";
import Register from "./pages/Register";
import Favorites from "./pages/Favorites";

// Message displayed when a visitor opens a protected page
function LoginRequired() {
return (
<div className="min-h-[80vh] bg-[#FFFDF5] flex items-center justify-center px-6 py-16">
<div className="max-w-xl w-full text-center bg-white rounded-3xl shadow-xl p-8 md:p-12">

    <div className="text-6xl mb-6">🍲</div>

    <p className="text-orange-500 font-semibold uppercase tracking-widest text-sm">
      Welcome to Promzy Kitchen
    </p>

    <h1 className="text-3xl md:text-4xl font-bold text-green-950 mt-4">
      There's More to Discover!
    </h1>

    <p className="text-gray-600 leading-relaxed mt-5">
      Sign in or create an account to unlock delicious recipes,
      save your favourite meals, discover restaurants and explore
      everything Promzy Kitchen has to offer.
    </p>

    <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">

      <Link
        to="/signin"
        className="bg-green-950 text-white px-8 py-4 rounded-full font-semibold hover:bg-green-800 transition"
      >
        Sign In
      </Link>

      <Link
        to="/register"
        className="bg-orange-500 text-white px-8 py-4 rounded-full font-semibold hover:bg-orange-600 transition"
      >
        Create Account
      </Link>

    </div>

    <Link
      to="/"
      className="inline-block mt-7 text-green-800 font-semibold hover:text-orange-500"
    >
      ← Back to Homepage
    </Link>

  </div>
</div>

);
}

// Protect pages that require an account
function ProtectedRoute() {
const token = localStorage.getItem("token");

if (!token) {
return <LoginRequired />;
}

return <Outlet />;
}

function App() {
const token = localStorage.getItem("token");

return (
<Routes>

  {/* Main website with Navbar */}
  <Route element={<><Navbar /><Outlet /></>}>

    {/* Public pages */}
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
    <Route path="/contact" element={<Contact />} />

    {/* Protected pages */}
    <Route element={<ProtectedRoute />}>
      <Route path="/explore" element={<Explore />} />
      <Route path="/restaurants" element={<Restaurants />} />
      <Route path="/recipes" element={<Recipes />} />
      <Route path="/favorites" element={<Favorites />} />
    </Route>

  </Route>

  {/* Authentication pages */}
  <Route
    path="/signin"
    element={token ? <Navigate to="/" replace /> : <SignIn />}
  />

  <Route
    path="/register"
    element={token ? <Navigate to="/" replace /> : <Register />}
  />

  {/* Unknown pages */}
  <Route path="*" element={<Navigate to="/" replace />} />

</Routes>

);
}

export default App;