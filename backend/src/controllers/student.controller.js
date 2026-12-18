const Student = require("../models/student.model");

// Get All Students
const getStudents = async (req, res, next) => {
  try {
    const students = await Student.find();

    res.status(200).json({
      status: "success",
      count: students.length,
      students
    });
  } catch (error) {
    next(error);
  }
};

// Add Student
const addStudent = async (req, res, next) => {
  try {
    const student = await Student.create(req.body);

    res.status(201).json({
      status: "success",
      message: "Student added successfully",
      student
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getStudents,
  addStudent
};