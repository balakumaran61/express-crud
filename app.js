require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const session = require("express-session"); // For session management
const flash = require("connect-flash"); // For flash messages
const ejsMate = require("ejs-mate");
const bodyParser = require("body-parser");
const cookieParser = require('cookie-parser'); // For parsing cookies

const connectDB = require("./src/config/db");
const Book = require("./src/models/Book"); // Import the Book model
const { errorHandler } = require('./src/middleware/errorMiddleware'); // Custom error handler

const app = express();

// Connect to MongoDB
connectDB();

// EJS Setup
app.engine("ejs", ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "src", "views"));

// Session Middleware
app.use(
  session({
    secret: "secret", // Replace with a strong secret in production
    resave: false,
    saveUninitialized: true,
    cookie: { maxAge: 60000 }, // 1 minute for demonstration
  })
);

// Flash Middleware
app.use(flash());

// Custom Middleware to make flash messages available to all templates
app.use((req, res, next) => {
  res.locals.success_msg = req.flash("success");
  res.locals.error_msg = req.flash("error");
  // res.locals.user and res.locals.role are no longer used for client-side header rendering
  next();
});

// Middleware
app.use(express.json()); // For parsing application/json
app.use(express.urlencoded({ extended: true })); // For parsing application/x-www-form-urlencoded
app.use(cookieParser()); // Enable cookie parsing

// Global authentication middleware
const { authenticateToken } = require('./src/middleware/authMiddleware');
app.use(authenticateToken); // Apply globally

app.use(express.static(path.join(__dirname, "src", "public"))); // Serve static files
app.use(bodyParser.urlencoded({ extended: true }));
app.use(methodOverride("_method")); // For PUT and DELETE requests from forms

// Basic Route - Redirect to login
app.get("/", (req, res) => {
  res.redirect("/login");
});

// Public routes for login and registration forms
app.get("/login", (req, res) => res.render("login"));
app.get("/register", (req, res) => res.render("register")); // Admin-only registration form

// Routes
const authRoutes = require("./src/routes/authRoutes");
const studentRoutes = require("./src/routes/studentRoutes");
const bookRoutes = require("./src/routes/bookRoutes");

app.use("/auth", authRoutes); // Auth routes for POST login/register
app.use("/students", studentRoutes);
app.use("/books", bookRoutes);

// Error handling middleware
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
