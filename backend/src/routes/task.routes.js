const express = require("express");

const router = express.Router();

// Import Task Controllers
const {
  getTasks,
  addTask,
} = require("../controllers/task.controller");

// GET - Retrieve Tasks
router.get("/", getTasks);

// POST - Add Task
router.post("/", addTask);

// Export Router
module.exports = router;