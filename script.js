document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();

    document.getElementById("successMessage").textContent =
        "Thank you! Your message has been submitted successfully.";
});
