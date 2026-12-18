import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register() {
const navigate = useNavigate();

const [formData, setFormData] = useState({
name: "",
email: "",
password: "",
confirmPassword: "",
});

const [error, setError] = useState("");
const [loading, setLoading] = useState(false);

function handleChange(e) {
setFormData({
...formData,
[e.target.name]: e.target.value,
});
}

async function handleSubmit(e) {
e.preventDefault();
setError("");

if (formData.password !== formData.confirmPassword) {
  setError("Passwords do not match.");
  return;
}

setLoading(true);

try {
  const response = await fetch(
    "https://promzy-kitchen-1.onrender.com/api/auth/register",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: formData.name,
        email: formData.email,
        password: formData.password,
      }),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Registration failed.");
  }

  alert("Account created successfully!");

  navigate("/signin");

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
        Create Account
      </h1>

      <p className="text-gray-500 mt-3">
        Join Promzy Kitchen and discover delicious meals.
      </p>

    </div>

    {error && (
      <p className="mt-6 bg-red-100 text-red-600 p-3 rounded-xl">
        {error}
      </p>
    )}

    <form onSubmit={handleSubmit} className="mt-8 space-y-5">

      <input
        type="text"
        name="name"
        placeholder="Full Name"
        value={formData.name}
        onChange={handleChange}
        required
        className="w-full px-5 py-4 rounded-xl border border-gray-300 outline-none focus:border-orange-500"
      />

      <input
        type="email"
        name="email"
        placeholder="Email Address"
        value={formData.email}
        onChange={handleChange}
        required
        className="w-full px-5 py-4 rounded-xl border border-gray-300 outline-none focus:border-orange-500"
      />

      <input
        type="password"
        name="password"
        placeholder="Password"
        value={formData.password}
        onChange={handleChange}
        required
        minLength={8}
        className="w-full px-5 py-4 rounded-xl border border-gray-300 outline-none focus:border-orange-500"
      />

      <input
        type="password"
        name="confirmPassword"
        placeholder="Confirm Password"
        value={formData.confirmPassword}
        onChange={handleChange}
        required
        className="w-full px-5 py-4 rounded-xl border border-gray-300 outline-none focus:border-orange-500"
      />

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-green-950 text-white py-4 rounded-xl font-semibold hover:bg-green-800 transition disabled:opacity-50"
      >
        {loading ? "Creating Account..." : "Create Account"}
      </button>

    </form>

    <p className="text-center text-gray-600 mt-8">
      Already have an account?{" "}
      <Link
        to="/signin"
        className="text-orange-600 font-semibold hover:underline"
      >
        Sign In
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

export default Register;