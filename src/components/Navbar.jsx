import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
const navigate = useNavigate();
const [menuOpen, setMenuOpen] = useState(false);

const token = localStorage.getItem("token");
const user = JSON.parse(localStorage.getItem("user") || "null");

function handleLogout() {
localStorage.removeItem("token");
localStorage.removeItem("user");
setMenuOpen(false);
navigate("/", { replace: true });
}

function closeMenu() {
setMenuOpen(false);
}

const navLinks = [
{ name: "Home", path: "/" },
{ name: "Explore", path: "/explore" },
{ name: "Restaurants", path: "/restaurants" },
{ name: "Recipes", path: "/recipes" },
{ name: "Favorites", path: "/favorites" },
{ name: "About", path: "/about" },
{ name: "Contact", path: "/contact" },
];

return (
<nav className="w-full bg-green-950 text-white px-6 md:px-12 py-5">
<div className="max-w-7xl mx-auto flex items-center justify-between">

    {/* Logo */}
    <Link to="/" className="text-2xl font-bold" onClick={closeMenu}>
      Promzy <span className="text-orange-400">Kitchen.</span>
    </Link>

    {/* Desktop Navigation */}
    <div className="hidden md:flex items-center gap-8">
      {navLinks.map((link) => (
        <Link
          key={link.path}
          to={link.path}
          className="hover:text-orange-400 transition"
        >
          {link.name}
        </Link>
      ))}
    </div>

    {/* Desktop User Section */}
    <div className="hidden md:flex items-center gap-4">
      {token ? (
        <>
          <span className="text-orange-300 font-medium">
            Welcome, {user?.name || "User"}!
          </span>

          <button
            onClick={handleLogout}
            className="bg-orange-400 text-green-950 px-5 py-2 rounded-full font-semibold hover:bg-orange-300 transition"
          >
            Logout
          </button>
        </>
      ) : (
        <>
          <Link
            to="/signin"
            className="font-semibold hover:text-orange-400 transition"
          >
            Sign In
          </Link>

          <Link
            to="/register"
            className="bg-orange-400 text-green-950 px-5 py-2 rounded-full font-semibold hover:bg-orange-300 transition"
          >
            Create Account
          </Link>
        </>
      )}
    </div>

    {/* Mobile Menu Button */}
    <button
      onClick={() => setMenuOpen(!menuOpen)}
      className="md:hidden text-3xl"
      aria-label="Toggle navigation menu"
      aria-expanded={menuOpen}
    >
      {menuOpen ? "✕" : "☰"}
    </button>
  </div>

  {/* Mobile Navigation */}
  {menuOpen && (
    <div className="md:hidden mt-6 border-t border-green-800 pt-5 space-y-5">
      {navLinks.map((link) => (
        <Link
          key={link.path}
          to={link.path}
          onClick={closeMenu}
          className="block hover:text-orange-400 transition"
        >
          {link.name}
        </Link>
      ))}

      <div className="border-t border-green-800 pt-5">
        {token ? (
          <>
            <p className="text-orange-300 mb-4">
              Welcome, {user?.name || "User"}!
            </p>

            <button
              onClick={handleLogout}
              className="bg-orange-400 text-green-950 px-5 py-2 rounded-full font-semibold"
            >
              Logout
            </button>
          </>
        ) : (
          <div className="flex flex-wrap gap-4">
            <Link
              to="/signin"
              onClick={closeMenu}
              className="font-semibold hover:text-orange-400"
            >
              Sign In
            </Link>

            <Link
              to="/register"
              onClick={closeMenu}
              className="bg-orange-400 text-green-950 px-5 py-2 rounded-full font-semibold"
            >
              Create Account
            </Link>
          </div>
        )}
      </div>
    </div>
  )}
</nav>

);
}

export default Navbar;