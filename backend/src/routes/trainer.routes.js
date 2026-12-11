const express = require("express");

const router = express.Router();

// Import Trainer Controllers
const {
  getTrainers,
  addTrainer,
} = require("../controllers/trainer.controller");

// GET - Retrieve Trainers
router.get("/", getTrainers);

// POST - Add Trainer
router.post("/", addTrainer);

// Export Router
module.exports = router;