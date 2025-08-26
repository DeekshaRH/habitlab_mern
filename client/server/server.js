const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config(); // ✅ Load environment variables before using them

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const habitRoutes = require("./routes/habitRoutes");
app.use("/api/habits", habitRoutes);

// Default route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// Start server and connect to DB
const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ Connected to MongoDB");
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
  });


