const express = require("express");

const router = express.Router();

// Import Student Controllers
const {
  getStudents,
  createStudent,
} = require("../controllers/student.controller");

// GET - Retrieve Students
router.get("/", getStudents);

// POST - Add Student
router.post("/", createStudent);

// Export Router
module.exports = router;