const getCourses = (req, res) => {
  res.status(200).json({
    status: "success",
    message: "Courses retrieved successfully",
    courses: [],
  });
};

const addCourse = (req, res) => {
  const course = req.body;

  res.status(201).json({
    status: "success",
    message: "Course added successfully",
    course: course,
  });
};

module.exports = {
  getCourses,
  addCourse,
};