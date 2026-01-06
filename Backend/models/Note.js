const mongoose = require('mongoose'); // Import mongoose

// function getIndianTime() {
//   const now = new Date();
//   return new Date(now.getTime() + (5.5 * 60 * 60 * 1000)); // Add 5:30 hours
// }

// Define schema (structure) for notes
const noteSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true, // Title is required  
    unique: true, // Title must be unique
    trim: true // Remove whitespace from both ends of the string
  },
  content:{
    type: String,
    required: true, // Content is required
  },
  createdAt: {
    type: Date,
    // default: Date.now // Automatically set the creation date to now
    default: () => new Date(Date.now() + 5.5 * 60 * 60 * 1000)
    // default: getIndianTime
  }
});

// Export the model to use it in routes
module.exports = mongoose.model('Note', noteSchema);
