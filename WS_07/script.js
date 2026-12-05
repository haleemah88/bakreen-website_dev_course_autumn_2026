
// Welcome message in the browser console
console.log("Welcome to my Personal Portfolio Website!");

// Contact Form Validation

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        const feedback = document.getElementById("formFeedback");

        if (name === "" || email === "" || message === "") {
            feedback.textContent = "Please complete all fields.";
            feedback.className = "mt-3 text-danger";
            return;
        }

        feedback.textContent = "Thank you! Your form has been checked successfully.";
        feedback.className = "mt-3 text-success";

        contactForm.reset();

    });

}
