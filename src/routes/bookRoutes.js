const express = require("express");
const router = express.Router();
const { createBook, getBooks, updateBook, deleteBook } = require("../controllers/bookController");

// @desc    Create a new book
// @route   POST /books/add
router.post("/add", createBook);

// @desc    Get all books
// @route   GET /books
router.get("/", getBooks);

// @desc    Update a book by ID
// @route   PUT /books/edit/:id
router.put("/edit/:id", updateBook);

// @desc    Delete a book by ID
// @route   DELETE /books/delete/:id
router.delete("/delete/:id", deleteBook);

module.exports = router;
