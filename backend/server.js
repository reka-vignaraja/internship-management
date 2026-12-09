const express = require("express");

const app = express();

const PORT = 5000;

// Middleware
app.use(express.json());

// Root Route
app.get("/", (req, res) => {
  res.send("Backend Server Running");
});

// Health Check API
app.get("/health", (req, res) => {
  res.json({
    status: "success",
    message: "Server Running Successfully"
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});