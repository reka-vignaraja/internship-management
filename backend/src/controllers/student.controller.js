const Student = require("../models/student.model");

// Get All Students
const getStudents = async (req, res, next) => {
  try {
    const students = await Student.find();

    return res.status(200).json({
      status: "success",
      count: students.length,
      students,
    });

  } catch (error) {
    next(error);
  }
};

// Create Student
const createStudent = async (req, res, next) => {
  try {
    const student = await Student.create(req.body);

    return res.status(201).json({
      success: true,
      message: "Student created successfully",
      data: student,
    });

  } catch (error) {

    // Duplicate Email Validation
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "Email already exists",
      });
    }

    // Required Fields and Age Validation
    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
      });
    }

    // Other Server Errors
    next(error);
  }
};

module.exports = {
  getStudents,
  createStudent,
};