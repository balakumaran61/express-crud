// Function to get a cookie by name
function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
    return null;
}

document.addEventListener("DOMContentLoaded", function() {
    // Auto-close alerts after 4 seconds
    const alerts = document.querySelectorAll(".alert");
    alerts.forEach(function(alert) {
        setTimeout(function() {
            new bootstrap.Alert(alert).close();
        }, 3000);
    });

    // Client-side role-based navigation rendering
    const userRole = getCookie('userRole');
    const isAuthenticated = !!userRole; // User is authenticated if userRole cookie exists

    const navLogin = document.getElementById('nav-login');
    const navLogout = document.getElementById('nav-logout');
    const navBooks = document.getElementById('nav-books');
    const navAddBook = document.getElementById('nav-add-book');
    const navManageStudents = document.getElementById('nav-manage-students');

    const addBookButton = document.getElementById('add-book-button');
    const bookActionsHeader = document.getElementById('book-actions-header');
    const bookActionsColumns = document.querySelectorAll('.book-actions-column');

    if (isAuthenticated) {
        if (navLogin) navLogin.style.display = 'none';
        if (navLogout) navLogout.style.display = 'block';
        if (navBooks) navBooks.style.display = 'block';

        if (userRole === 'admin') {
            if (navAddBook) navAddBook.style.display = 'block';
            if (navManageStudents) navManageStudents.style.display = 'block';
            if (addBookButton) addBookButton.style.display = 'block';
            if (bookActionsHeader) bookActionsHeader.style.display = 'table-cell';
            bookActionsColumns.forEach(col => col.style.display = 'table-cell');
        } else {
            // Student specific visibility
            if (navAddBook) navAddBook.style.display = 'none';
            if (navManageStudents) navManageStudents.style.display = 'none';
            if (addBookButton) addBookButton.style.display = 'none';
            if (bookActionsHeader) bookActionsHeader.style.display = 'none';
            bookActionsColumns.forEach(col => col.style.display = 'none');
        }
    } else {
        // Not authenticated
        if (navLogin) navLogin.style.display = 'block';
        if (navLogout) navLogout.style.display = 'none';
        if (navBooks) navBooks.style.display = 'none';
        if (navAddBook) navAddBook.style.display = 'none';
        if (navManageStudents) navManageStudents.style.display = 'none';
        if (addBookButton) addBookButton.style.display = 'none';
        if (bookActionsHeader) bookActionsHeader.style.display = 'none';
        bookActionsColumns.forEach(col => col.style.display = 'none');
    }
});
