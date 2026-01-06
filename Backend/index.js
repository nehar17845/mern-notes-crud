const express = require('express');         // Import express for building APIs
const cors = require('cors');               // Allows frontend requests (from different port)
const connectDB = require('./db');          // Import custom MongoDB connection file
const notesRoute = require('./routes/notes'); // Import note-related routes

const app = express();                      // Initialize express app
app.use(cors());                            // Enable CORS
app.use(express.json());                    // Parse JSON in request body

connectDB();                                // Connect to MongoDB

app.use('/api/notes', notesRoute);          // API route prefix: all /api/notes requests go to routes/notes.js

app.listen(5000, () => console.log('🚀 Backend running at http://localhost:5000'));
