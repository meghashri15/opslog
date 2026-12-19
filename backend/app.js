const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

// Middleware: runs on every request before it reaches a route
app.use(cors());
app.use(express.json());

// Health-check route: lets us confirm the API (and database) are alive
app.get("/api/health", (req, res) => {
  const dbConnected = mongoose.connection.readyState === 1;

  res.status(200).json({
    success: true,
    message: "OpsLog API is running",
    database: dbConnected ? "connected" : "disconnected",
  });
});

module.exports = app;
