const express = require("express");
const router = express.Router();

// Import Auth Controllers
const {
  registerUser,
  loginUser,
} = require("../controllers/auth.controller");

// ================= AUTH ROUTES =================

// Register User
router.post("/register", registerUser);

// Login User
router.post("/login", loginUser);

// Export Router
module.exports = router;