const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const incidentRoutes = require("./routes/incidentRoutes");
const authRoutes = require("./routes/authRoutes"); // NEW
const { notFound, errorHandler } = require("./middleware/errorMiddleware"); // NEW

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  const dbConnected = mongoose.connection.readyState === 1;

  res.status(200).json({
    success: true,
    message: "OpsLog API is running",
    database: dbConnected ? "connected" : "disconnected",
  });
});

app.use("/api/auth", authRoutes); // NEW
app.use("/api/incidents", incidentRoutes);
// These two MUST stay last
app.use(notFound); // NEW
app.use(errorHandler); // NEW

module.exports = app;
