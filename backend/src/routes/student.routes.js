const express = require("express");

const router = express.Router();

// Import Student Controllers
const {
  getStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
} = require("../controllers/student.controller");

// Import Authentication Middleware
const authMiddleware = require("../middleware/auth.middleware");

// ======================================
// Student Routes
// ======================================

// Get All Students - Protected Route
router.get("/", authMiddleware, getStudents);

// Get Student By ID
router.get("/:id", getStudentById);

// Create Student
router.post("/", createStudent);

// Update Student
router.put("/:id", updateStudent);

// Delete Student
router.delete("/:id", deleteStudent);

// Export Router
module.exports = router;