require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");

// Routes
const studentRoute = require("./routes/student.routes");

const app = express();

// =========================
// Middleware
// =========================

app.use(cors());

app.use(bodyParser.json());

app.use(
  bodyParser.urlencoded({
    extended: true,
  })
);

// =========================
// MongoDB Connection
// =========================

let mongoConnection = null;

async function connectDB() {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is missing in environment variables");
  }

  if (!mongoConnection) {
    mongoConnection = mongoose.connect(process.env.MONGO_URI);
  }

  await mongoConnection;

  console.log(
    `✅ Connected to MongoDB! Database: "${mongoose.connection.name}"`
  );

  return mongoose.connection;
}

// =========================
// Health Check
// =========================

app.get("/", async (req, res) => {
  try {
    await connectDB();

    res.status(200).json({
      success: true,
      message: "Student Management System API is running 🚀",
      database: "Connected",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server is running but MongoDB is not connected",
      error: error.message,
    });
  }
});

// =========================
// Student Routes
// =========================

app.use("/students", async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    console.error("❌ MongoDB Connection Error:", error.message);

    res.status(500).json({
      success: false,
      message: "MongoDB connection failed",
      error: error.message,
    });
  }
}, studentRoute);

// =========================
// 404 Handler
// =========================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// =========================
// Error Handler
// =========================

app.use((err, req, res, next) => {
  console.error("❌ Error:", err.message);

  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

// =========================
// Local Development Server
// =========================

const PORT = process.env.PORT || 4000;

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`✅ Server running on port ${PORT}`);
  });
}

// =========================
// Export for Vercel
// =========================

module.exports = app;