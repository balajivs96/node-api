const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const startTime = Date.now();

    await mongoose.connect(process.env.MONGO_URI);

    const endTime = Date.now();
    console.log(`✅ MongoDB Connected in ${endTime - startTime} ms`);
  } catch (error) {
    console.error("❌ MongoDB connection error:");
    console.error(error.message); // show detailed error message
    console.error("Stopping the server...");
    process.exit(1); // exit process if DB fails
  }
};

module.exports = connectDB;
// 223.185.25.241/32