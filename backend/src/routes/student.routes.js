const express = require("express");

const {
  getStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
} = require("../controllers/student.controller");

const protect = require("../middleware/auth.middleware");
const authorizeRoles = require("../middleware/role.middleware");

const router = express.Router();

// View All Students - All Roles
router.get("/", protect, getStudents);

// View Student by ID - All Roles
router.get("/:id", protect, getStudentById);

// Create Student - Admin & Trainer
router.post(
  "/",
  protect,
  authorizeRoles("Admin", "Trainer"),
  createStudent
);

// Update Student - Admin & Trainer
router.put(
  "/:id",
  protect,
  authorizeRoles("Admin", "Trainer"),
  updateStudent
);

// Delete Student - Admin Only
router.delete(
  "/:id",
  protect,
  authorizeRoles("Admin"),
  deleteStudent
);

module.exports = router;