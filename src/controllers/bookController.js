const Book = require("../models/Book");

// @desc    Create a new book
// @route   POST /books/add
// @access  Public
exports.createBook = async (req, res) => {
  try {
    const newBook = await Book.create(req.body);
    req.flash("success", "Book added successfully!");
    res.redirect("/books");
  } catch (error) {
    console.error(error);
    req.flash("error", `Error adding book: ${error.message}`);
    res.redirect("/books/add");
  }
};

// @desc    Get all books
// @route   GET /books
// @access  Public
exports.getBooks = async (req, res) => {
  try {
    const books = await Book.find();
    res.render("index", { books });
  } catch (error) {
    console.error(error);
    req.flash("error", `Error fetching books: ${error.message}`);
    res.redirect("/"); // Redirect to home or an error page
  }
};

// @desc    Show add book form
// @route   GET /books/add
// @access  Public
exports.showAddBookForm = (req, res) => {
  res.render("add");
};

// @desc    Show edit book form
// @route   GET /books/edit/:id
// @access  Public
exports.showEditBookForm = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) {
      req.flash("error", "Book not found");
      return res.redirect("/books");
    }
    res.render("edit", { book });
  } catch (error) {
    console.error(error);
    req.flash("error", `Error fetching book: ${error.message}`);
    res.redirect("/books");
  }
};

// @desc    Update a book by ID
// @route   PUT /books/edit/:id
// @access  Public
exports.updateBook = async (req, res) => {
  try {
    const updatedBook = await Book.findByIdAndUpdate(req.params.id, req.body, {
      new: true, // Return the updated document
      runValidators: true, // Run schema validators on update
    });

    if (!updatedBook) {
      return res.status(404).json({ message: "Book not found" });
    }

    req.flash("success", "Book updated successfully!");
    res.redirect("/books");
  } catch (error) {
    console.error(error);
    req.flash("error", `Error updating book: ${error.message}`);
    res.redirect("/books/edit/" + req.params.id);
  }
};

// @desc    Delete a book by ID
// @route   DELETE /books/delete/:id
// @access  Public
exports.deleteBook = async (req, res) => {
  try {
    const deletedBook = await Book.findByIdAndDelete(req.params.id);

    if (!deletedBook) {
      return res.status(404).json({ message: "Book not found" });
    }

    req.flash("success", "Book deleted successfully!");
    res.redirect("/books");
  } catch (error) {
    console.error(error);
    req.flash("error", `Error deleting book: ${error.message}`);
    res.redirect("/books");
  }
};
