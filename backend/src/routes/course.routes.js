const express = require("express");

const router = express.Router();

// Import Course Controllers
const {
  getCourses,
  addCourse,
} = require("../controllers/course.controller");

// GET - Retrieve Courses
router.get("/", getCourses);

// POST - Add Course
router.post("/", addCourse);

// Export Router
module.exports = router;