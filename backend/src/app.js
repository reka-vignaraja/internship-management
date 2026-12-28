const express = require("express");

// Import Middleware
const logger = require("./middleware/logger.middleware");
const errorHandler = require("./middleware/error.middleware");

// Import Routes
const studentRoutes = require("./routes/student.routes");
const courseRoutes = require("./routes/course.routes");
const trainerRoutes = require("./routes/trainer.routes");
const taskRoutes = require("./routes/task.routes");
const authRoutes = require("./routes/auth.routes");

const app = express();

// Import Models
require("./models/user.model");

// Global Middleware
app.use(logger);
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
  res.send("Internship Management API is running");
});

// Health Check API
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Backend server is working",
  });
});

// Register API Routes
app.use("/api/students", studentRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/trainers", trainerRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/auth", authRoutes);


// Global Error Middleware
app.use(errorHandler);

module.exports = app;