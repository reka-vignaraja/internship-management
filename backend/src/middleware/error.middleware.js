const errorHandler = (err, req, res, next) => {
  console.error(err.message);

  // Mongoose Validation Error
  if (err.name === "ValidationError") {
    return res.status(400).json({
      success: false,
      message: err.message
    });
  }

  // Duplicate Email Error
  if (err.code === 11000) {
    return res.status(409).json({
      success: false,
      message: "Email already exists"
    });
  }

  // Internal Server Error
  res.status(500).json({
    success: false,
    message: "Something went wrong"
  });
};

module.exports = errorHandler;