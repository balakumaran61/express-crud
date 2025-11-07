const mongoose = require("mongoose");

// Define the Book schema
const BookSchema = new mongoose.Schema({
  // Mongoose automatically adds an _id field as the primary key
  // We can add a custom bookId if needed, but _id is sufficient for a primary key
  title: {
    type: String,
    required: true, // Title is a mandatory field
    trim: true, // Remove whitespace from both ends of a string
  },
  author: {
    type: String,
    required: true,
    trim: true,
  },
  genre: {
    type: String,
    required: true,
    trim: true,
  },
  year: {
    type: Number,
    required: true,
    min: 1000, // Assuming books are published after the year 999
    max: new Date().getFullYear(), // Max year is the current year
  },
  publisher: {
    type: String,
    required: true,
    trim: true,
  },
});

// Create and export the Book model
module.exports = mongoose.model("Book", BookSchema);
