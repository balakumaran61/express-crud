const express = require("express");
const router = express.Router();
const { authenticateToken, authorizeRole } = require('../middleware/authMiddleware');
const {
  createBook,
  getBooks,
  updateBook,
  deleteBook,
  showAddBookForm,
  showEditBookForm,
} = require("../controllers/bookController");

// @desc    Get all books (Accessible by authenticated users - students and admins)
// @route   GET /books
router.get("/", authenticateToken, getBooks);

// @desc    Show add book form (Admin Only)
// @route   GET /books/add
router.get("/add", authenticateToken, authorizeRole('admin'), showAddBookForm);

// @desc    Create a new book (Admin Only)
// @route   POST /books/add
router.post("/add", authenticateToken, authorizeRole('admin'), createBook);

// @desc    Show edit book form (Admin Only)
// @route   GET /books/edit/:id
router.get("/edit/:id", authenticateToken, authorizeRole('admin'), showEditBookForm);

// @desc    Update a book by ID (Admin Only)
// @route   PUT /books/edit/:id
router.put("/edit/:id", authenticateToken, authorizeRole('admin'), updateBook);

// @desc    Delete a book by ID (Admin Only)
// @route   DELETE /books/delete/:id
router.delete("/delete/:id", authenticateToken, authorizeRole('admin'), deleteBook);

module.exports = router;
