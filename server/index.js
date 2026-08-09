require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");

const studentRoute = require("./routes/student.routes");

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(
  bodyParser.urlencoded({
    extended: true,
  })
);

// MongoDB
let mongoConnection = null;

async function connectDB() {
  if (mongoose.connection.readyState === 1) {
    return;
  }

  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is missing");
  }

  if (!mongoConnection) {
    mongoConnection = mongoose.connect(process.env.MONGO_URI);
  }

  await mongoConnection;

  console.log(
    `✅ Connected to MongoDB! Database: "${mongoose.connection.name}"`
  );
}

// Home / Health check
app.get("/", async (req, res) => {
  try {
    await connectDB();

    res.json({
      success: true,
      message: "Student Management System API is running 🚀",
      database: "Connected",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "MongoDB connection failed",
      error: error.message,
    });
  }
});

// Student API
app.use("/students", async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "MongoDB connection failed",
      error: error.message,
    });
  }
}, studentRoute);

// 404
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err);

  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

// Local server
if (!process.env.VERCEL) {
  const PORT = process.env.PORT || 4000;

  app.listen(PORT, () => {
    console.log(`✅ Server running on port ${PORT}`);
  });
}

// Vercel
module.exports = app;