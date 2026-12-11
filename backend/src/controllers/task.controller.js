const getTasks = (req, res) => {
  res.status(200).json({
    status: "success",
    message: "Tasks retrieved successfully",
    tasks: [],
  });
};

const addTask = (req, res) => {
  const task = req.body;

  res.status(201).json({
    status: "success",
    message: "Task added successfully",
    task: task,
  });
};

module.exports = {
  getTasks,
  addTask,
};