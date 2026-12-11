const getTrainers = (req, res) => {
  res.status(200).json({
    status: "success",
    message: "Trainers retrieved successfully",
    trainers: [],
  });
};

const addTrainer = (req, res) => {
  const trainer = req.body;

  res.status(201).json({
    status: "success",
    message: "Trainer added successfully",
    trainer: trainer,
  });
};

module.exports = {
  getTrainers,
  addTrainer,
};