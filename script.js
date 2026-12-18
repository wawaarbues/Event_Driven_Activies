
// Portfolio contact form demonstration
document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            document.getElementById("formMessage").textContent =
                "Thank you! This is a demo form. No message was sent.";

            contactForm.reset();
        });
    }

});
