const mongoose = require("mongoose");
const dns = require("node:dns");

// Configure DNS Servers
dns.setServers(["8.8.8.8", "8.8.4.4"]);

// Connect MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("Database Connected Successfully");
  } catch (error) {
    console.error("Database Connection Failed:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;