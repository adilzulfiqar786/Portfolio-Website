
/* =================================
   1. DARK MODE FUNCTIONALITY
================================= */

const themeButton = document.getElementById("themeToggle");

themeButton.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {

        themeButton.textContent = "☀️";

    } else {

        themeButton.textContent = "🌙";

    }

});


/* =================================
   2. CONTACT FORM ELEMENTS
================================= */

const contactForm = document.getElementById("contactForm");

const userName = document.getElementById("userName");

const userEmail = document.getElementById("userEmail");

const userMessage = document.getElementById("userMessage");

const formMessage = document.getElementById("formMessage");


/* =================================
   3. FORM SUBMIT EVENT
================================= */

contactForm.addEventListener("submit", function(event) {

    // Stop Page Refresh
    event.preventDefault();


    /* GET INPUT VALUES */

    const nameValue = userName.value.trim();

    const emailValue = userEmail.value.trim();

    const messageValue = userMessage.value.trim();


    // Clear Previous Message

    formMessage.textContent = "";

    formMessage.className = "";


    /* =================================
       4. NAME VALIDATION
    ================================= */

    if (nameValue === "") {

        formMessage.textContent = "Please enter your name.";

        formMessage.className = "error";

        return;

    }


    /* =================================
       5. EMAIL EMPTY VALIDATION
    ================================= */

    if (emailValue === "") {

        formMessage.textContent = "Please enter your email.";

        formMessage.className = "error";

        return;

    }


    /* =================================
       6. EMAIL FORMAT VALIDATION
    ================================= */

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(emailValue)) {

        formMessage.textContent = "Please enter a valid email.";

        formMessage.className = "error";

        return;

    }


    /* =================================
       7. MESSAGE EMPTY VALIDATION
    ================================= */

    if (messageValue === "") {

        formMessage.textContent = "Please enter your message.";

        formMessage.className = "error";

        return;

    }


    /* =================================
       8. MESSAGE LENGTH VALIDATION
    ================================= */

    if (messageValue.length < 10) {

        formMessage.textContent = "Message must be at least 10 characters.";

        formMessage.className = "error";

        return;

    }


    /* =================================
       9. SUCCESS MESSAGE
    ================================= */

    formMessage.textContent = "Your message has been submitted successfully!";

    formMessage.className = "success";


    /* =================================
       10. RESET FORM
    ================================= */

    contactForm.reset();

});
