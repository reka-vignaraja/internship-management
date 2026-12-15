require("dotenv").config({
  path: require("path").join(__dirname, ".env"),
});

const app = require("./src/app");
const connectDB = require("./src/config/db");

const PORT = process.env.PORT || 5000;

// Connect Database and Start Server
const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server Running on Port ${PORT}`);
  });
};

startServer();