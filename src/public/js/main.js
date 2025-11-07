// Client-side validation for forms
document.addEventListener("DOMContentLoaded", () => {
  const forms = document.querySelectorAll("form");

  forms.forEach((form) => {
    form.addEventListener("submit", (event) => {
      // Basic client-side validation
      let isValid = true;

      // Check for empty fields
      form.querySelectorAll("input[required]").forEach((input) => {
        if (!input.value.trim()) {
          isValid = false;
          input.classList.add("is-invalid");
          // Add a simple error message if not already present
          if (!input.nextElementSibling || !input.nextElementSibling.classList.contains("invalid-feedback")) {
            const feedback = document.createElement("div");
            feedback.classList.add("invalid-feedback");
            feedback.textContent = `${input.labels[0].textContent} is required.`;
            input.parentNode.appendChild(feedback);
          }
        } else {
          input.classList.remove("is-invalid");
          // Remove existing feedback if valid
          if (input.nextElementSibling && input.nextElementSibling.classList.contains("invalid-feedback")) {
            input.nextElementSibling.remove();
          }
        }
      });

      // Validate year field
      const yearInput = form.querySelector("#year");
      if (yearInput) {
        const year = parseInt(yearInput.value, 10);
        const currentYear = new Date().getFullYear();
        if (isNaN(year) || year < 1000 || year > currentYear) {
          isValid = false;
          yearInput.classList.add("is-invalid");
          if (!yearInput.nextElementSibling || !yearInput.nextElementSibling.classList.contains("invalid-feedback")) {
            const feedback = document.createElement("div");
            feedback.classList.add("invalid-feedback");
            feedback.textContent = `Please enter a valid year between 1000 and ${currentYear}.`;
            yearInput.parentNode.appendChild(feedback);
          }
        } else {
          yearInput.classList.remove("is-invalid");
          if (yearInput.nextElementSibling && yearInput.nextElementSibling.classList.contains("invalid-feedback")) {
            yearInput.nextElementSibling.remove();
          }
        }
      }

      if (!isValid) {
        event.preventDefault(); // Prevent form submission if validation fails
        alert("Please correct the errors in the form."); // Simple alert for demonstration
      }
    });
  });
});
