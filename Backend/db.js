const mongoose = require('mongoose');           // Import Mongoose

const connectDB = async () => {
  try {
    await mongoose.connect('mongodb://localhost:27017/notesdb'); // Connect to local MongoDB
    console.log('✅ MongoDB connected');
  } catch (err) {
    console.error('❌ MongoDB connection error:', err.message);  // Log if connection fails
    process.exit(1); // Exit app if DB fails
  }
};

module.exports = connectDB; // Export the function
