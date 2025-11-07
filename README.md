# Book CRUD Application

This project is a beginner-friendly CRUD (Create, Read, Update, Delete) application built using Node.js, Express.js, MongoDB, and Bootstrap. It's designed help students understand the fundamentals of full-stack web development by focusing on managing book records.

## Features

*   **Create:** Add new book records.
*   **Read:** View a list of all books.
*   **Update:** Modify existing book details.
*   **Delete:** Remove book records.
*   **Simple UI:** A clean and intuitive user interface built with Bootstrap 5.
*   **Client-side Validation:** Basic form validation to ensure data integrity.

## Technologies Used

*   **Backend:** Node.js, Express.js
*   **Database:** MongoDB (with Mongoose ODM)
*   **Frontend:** EJS (Embedded JavaScript) for templating, Bootstrap 5 for styling, vanilla JavaScript for client-side validation.
*   **Environment Variables:** `dotenv` for managing sensitive information.
*   **HTTP Method Override:** `method-override` for enabling PUT and DELETE requests from HTML forms.

## Project Structure

The project follows a clear and organized structure to make it easy for students to navigate and understand:

```
book-crud-app/
├── .env                  # Environment variables (e.g., MongoDB URI)
├── .gitignore            # Specifies intentionally untracked files to ignore
├── app.js                # Main application file (Express setup, DB connection, routes)
├── package.json          # Project dependencies and scripts
├── package-lock.json     # Records the exact dependency tree
└── src/
    ├── config/
    │   └── db.js         # MongoDB connection logic
    ├── controllers/
    │   └── bookController.js # CRUD logic for books
    ├── models/
    │   └── Book.js       # Mongoose schema for the Book model
    ├── public/
    │   └── js/
    │       └── main.js   # Client-side JavaScript for form validation
    ├── routes/
    │   └── bookRoutes.js # API routes for book operations
    └── views/
        ├── layout.ejs    # Base HTML structure with Bootstrap CDN
        ├── index.ejs     # Displays a list of all books
        ├── add.ejs       # Form for adding a new book
        └── edit.ejs      # Form for editing an existing book
```

## Getting Started

Follow these instructions to set up and run the project on your local machine.

### Prerequisites

Before you begin, ensure you have the following installed:

*   **Node.js:** [Download & Install Node.js](https://nodejs.org/en/download/)
*   **MongoDB:** [Download & Install MongoDB Community Server](https://www.mongodb.com/try/download/community)
    *   Make sure MongoDB is running on your system (usually on `mongodb://localhost:27017`).

### Installation

1.  **Clone the repository:**

    ```bash
    git clone <repository-url>
    cd book-crud-app
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Create a `.env` file:**

    In the root directory of your project, create a file named `.env` and add your MongoDB connection URI. If you're running a local MongoDB instance without authentication, it will look like this:

    ```
    MONGO_URI=mongodb://localhost:27017/bookstore
    ```

    If your MongoDB instance requires authentication (e.g., username and password), update the `MONGO_URI` accordingly:

    ```
    MONGO_URI=mongodb://<username>:<password>@<host>:<port>/<database-name>
    ```
    Replace `<username>`, `<password>`, `<host>`, `<port>`, and `<database-name>` with your actual MongoDB credentials and connection details.

### Running the Server

To start the application, run:

```bash
npm start
# Or for development with nodemon (auto-restarts on file changes):
npm run dev
```

The server will typically run on `http://localhost:3000`.

### Testing CRUD Operations

Once the server is running, open your web browser and navigate to `http://localhost:3000/books`.

*   **Create (Add Book):**
    *   Click the "Add New Book" button.
    *   Fill out the form with book details (Title, Author, Genre, Year, Publisher).
    *   Click "Add Book". You will be redirected to the book list page, and the new book should appear.

*   **Read (View Books):**
    *   The `index.ejs` page (`http://localhost:3000/books`) displays a table of all books currently in the database.

*   **Update (Edit Book):**
    *   On the book list page, click the "Edit" button next to the book you want to modify.
    *   The edit form will be pre-filled with the book's current details.
    *   Make your changes and click "Update Book". You will be redirected to the book list page with the updated information.

*   **Delete (Remove Book):**
    *   On the book list page, click the "Delete" button next to the book you want to remove.
    *   A confirmation dialog will appear. Confirm the deletion.
    *   The book will be removed from the list, and the page will refresh.

## Git Branching Strategy for Students

This project uses a feature-branching strategy to demonstrate incremental development, making it easier for students to follow the development process step-by-step. Each major feature is developed on a separate branch and then merged into the main branch.

Here's the sequence of branches and their corresponding commits:

1.  **`feature/project-setup`**
    *   **Commit:** "Initial project structure and dependencies"
    *   *Description:* Sets up the basic directory structure, `package.json`, and a minimal `app.js`.

2.  **`feature/mongodb-connectivity`**
    *   **Commit:** "MongoDB connectivity setup"
    *   *Description:* Implements the MongoDB connection logic in `src/config/db.js` and integrates it into `app.js`. Includes `.env` and `.gitignore`.

3.  **`feature/book-model`**
    *   **Commit:** "Book model with additional properties"
    *   *Description:* Defines the Mongoose `Book` schema in `src/models/Book.js` with `title`, `author`, `genre`, `year`, and `publisher` fields.

4.  **`feature/api-endpoints`**
    *   **Commit:** "CRUD API endpoints and controller logic"
    *   *Description:* Creates `src/controllers/bookController.js` with CRUD functions and `src/routes/bookRoutes.js` to define API endpoints (`/books/add`, `/books`, `/books/edit/:id`, `/books/delete/:id`). Integrates routes into `app.js`.

5.  **`feature/ejs-ui`**
    *   **Commit:** "EJS views with Bootstrap UI"
    *   *Description:* Develops the EJS template files (`layout.ejs`, `index.ejs`, `add.ejs`, `edit.ejs`) to provide the Bootstrap-based user interface for displaying, adding, and editing books.

6.  **`feature/api-integration`**
    *   **Commit:** "UI API integration and redirects"
    *   *Description:* Implements client-side logic for form submissions and fetch-based DELETE requests, ensuring proper redirects after CRUD operations. Includes `src/public/js/main.js` for client-side validation.

7.  **`main` (or `master`)**
    *   **Commit:** "Final project and documentation"
    *   *Description:* Merges all feature branches and adds this comprehensive `README.md` file.

Students can check out each branch to see the project's evolution step-by-step and understand how each component is added and integrated. To switch to a specific branch, use `git checkout <branch-name>`.
