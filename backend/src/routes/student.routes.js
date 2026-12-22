const express = require("express");

// Import Student Controllers
const {
  getStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent
} = require("../controllers/student.controller");

const router = express.Router();

// Get All Students
router.get("/", getStudents);

// Get Student by ID
router.get("/:id", getStudentById);

// Create Student
router.post("/", createStudent);

// Update Student
router.put("/:id", updateStudent);

// Delete Student
router.delete("/:id", deleteStudent);

// Export Router
module.exports = router;