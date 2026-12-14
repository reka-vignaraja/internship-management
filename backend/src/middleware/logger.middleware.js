const logger = (req, res, next) => {
  console.log(`
    Method: ${req.method}
    URL: ${req.originalUrl}
    Time: ${new Date().toLocaleString()}
  `);

  next();
};

module.exports = logger;