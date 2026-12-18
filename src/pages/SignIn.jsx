import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function SignIn() {
const navigate = useNavigate();

const [showPassword, setShowPassword] = useState(false);

const [formData, setFormData] = useState({
email: "",
password: "",
});

const [loading, setLoading] = useState(false);
const [error, setError] = useState("");

function handleChange(e) {
setFormData({
...formData,
[e.target.name]: e.target.value,
});
}

async function handleSubmit(e) {
e.preventDefault();

setError("");
setLoading(true);

try {
  const response = await fetch(
    "https://promzy-kitchen-1.onrender.com/api/auth/login",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Login failed.");
  }

  // Save login information
  localStorage.setItem("token", data.token);
  localStorage.setItem("user", JSON.stringify(data.user));

  navigate("/");

} catch (err) {
  setError(err.message);
} finally {
  setLoading(false);
}

}

return (
<main className="min-h-screen bg-[#FFFDF5] flex items-center justify-center px-6 py-16">

  <div className="w-full max-w-md bg-white p-8 md:p-10 rounded-3xl shadow-lg">

    <div className="text-center">

      <Link to="/" className="text-3xl font-bold text-green-950">
        Promzy <span className="text-orange-500">Kitchen.</span>
      </Link>

      <h1 className="text-3xl font-bold text-green-950 mt-8">
        Welcome Back!
      </h1>

      <p className="text-gray-500 mt-3">
        Sign in to continue exploring delicious meals.
      </p>

    </div>

    {error && (
      <p className="mt-6 bg-red-100 text-red-600 p-3 rounded-xl">
        {error}
      </p>
    )}

    <form onSubmit={handleSubmit} className="mt-8 space-y-6">

      <div>
        <label className="block text-green-950 font-semibold mb-2">
          Email Address
        </label>

        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full px-5 py-4 rounded-xl border border-gray-300 outline-none focus:border-orange-500"
        />
      </div>

      <div>
        <label className="block text-green-950 font-semibold mb-2">
          Password
        </label>

        <div className="relative">

          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            required
            className="w-full px-5 py-4 rounded-xl border border-gray-300 outline-none focus:border-orange-500"
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-5 top-1/2 -translate-y-1/2 text-sm font-semibold text-orange-600"
          >
            {showPassword ? "Hide" : "Show"}
          </button>

        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-green-950 text-white py-4 rounded-xl font-semibold hover:bg-green-800 transition disabled:opacity-50"
      >
        {loading ? "Signing In..." : "Sign In"}
      </button>

    </form>

    <p className="text-center text-gray-600 mt-8">
      Don't have an account?{" "}
      <Link
        to="/register"
        className="text-orange-600 font-semibold hover:underline"
      >
        Create Account
      </Link>
    </p>

    <Link
      to="/"
      className="block text-center text-gray-500 mt-6 hover:text-orange-600"
    >
      ← Back to Home
    </Link>

  </div>

</main>

);
}

export default SignIn;