const getStudents = (req, res) => {
  res.status(200).json({
    status: "success",
    message: "Students retrieved successfully",
    students: [],
  });
};

const addStudent = (req, res) => {
  const student = req.body;

  res.status(201).json({
    status: "success",
    message: "Student added successfully",
    student: student,
  });
};

module.exports = {
  getStudents,
  addStudent,
};