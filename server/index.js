require("dotenv").config();

const dns = require("dns");

// DNS resolver fix for MongoDB SRV connection
dns.setServers(["8.8.8.8", "1.1.1.1"]);

try {
  dns.setDefaultResultOrder("ipv4first");
} catch (err) {
  // Ignore if not supported
}

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");

// Express Routes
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

// Student Routes
app.use("/students", studentRoute);

// MongoDB Connection
if (!process.env.MONGO_URI) {
  console.error("❌ MONGO_URI is missing in .env");
} else {
  mongoose
    .connect(process.env.MONGO_URI)
    .then((connection) => {
      console.log(
        `✅ Connected to MongoDB! Database name: "${connection.connections[0].name}"`
      );
    })
    .catch((err) => {
      console.error("❌ MongoDB Connection Error:", err.message);
    });
}

// PORT
const port = process.env.PORT || 4000;

// Start server locally
if (require.main === module) {
  app.listen(port, () => {
    console.log(`✅ Server running on port ${port}`);
  });
}

// 404 Error
app.use((req, res) => {
  res.status(404).send("Page not found");
});

// Error Handler
app.use((err, req, res, next) => {
  console.error(err.message);

  const statusCode = err.statusCode || 500;

  res.status(statusCode).send(err.message);
});

// Export app for deployment
module.exports = app;