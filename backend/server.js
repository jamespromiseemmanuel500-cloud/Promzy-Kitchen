const dns = require("dns");

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const favoriteRoutes = require("./routes/favoriteRoutes");

const app = express();

// Middleware
app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://promzy-kitchen.vercel.app"
  ]
}));
app.use(express.json());

// Authentication routes
app.use("/api/auth", authRoutes);

// Favorites routes
app.use("/api/favorites", favoriteRoutes);

// Home route
app.get("/", (req, res) => {
res.send("Welcome to Promzy Kitchen API!");
});

// Test route
app.get("/api/test", (req, res) => {
res.json({
message: "Promzy Kitchen backend is working!",
});
});

// Server port
const PORT = process.env.PORT || 5001;

// Connect database and start server
connectDB().then(() => {
app.listen(PORT, () => {
console.log(`Server is running on port ${PORT}`);
});
});