const jwt = require("jsonwebtoken");

// ======================================
// Authentication Middleware
// ======================================

const authMiddleware = (req, res, next) => {
  // Read Authorization header
  const authHeader = req.headers.authorization;

  // Check token availability
  if (!authHeader) {
    return res.status(401).json({
      success: false,
      message: "Access denied. Token required.",
    });
  }

  // Check Bearer token format
  const match = authHeader.match(/^Bearer\s+(\S+)$/i);

  if (!match) {
    return res.status(401).json({
      success: false,
      message: "Invalid authorization format.",
    });
  }

  // Extract token
  const token = match[1];

  // Check JWT configuration
  if (!process.env.JWT_SECRET) {
    return res.status(500).json({
      success: false,
      message: "Authentication configuration error",
    });
  }

  try {
    // Verify JWT token
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET,
      {
        algorithms: ["HS256"],
      }
    );

    // Validate user information
    if (!decoded || typeof decoded.id !== "string") {
      return res.status(401).json({
        success: false,
        message: "Invalid token.",
      });
    }

    // Attach authenticated user to request
    req.user = {
      id: decoded.id,
      role: decoded.role,
    };
  } catch (error) {
    // Expired token
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        success: false,
        message: "Token expired. Please login again.",
      });
    }

    // Invalid token
    return res.status(401).json({
      success: false,
      message: "Invalid token.",
    });
  }

  // Allow access to controller
  next();
};

// Export middleware
module.exports = authMiddleware;