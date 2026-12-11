const express = require("express");

const router = express.Router();

// Import Student Controllers
const {
  getStudents,
  addStudent,
} = require("../controllers/student.controller");

// GET - Retrieve Students
router.get("/", getStudents);

// POST - Add Student
router.post("/", addStudent);

// Export Router
module.exports = router;