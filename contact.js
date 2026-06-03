const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(e) {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    // Empty field validation
    if (name === "") {
        alert("Name is required");
        return;
    }

    if (email === "") {
        alert("Email is required");
        return;
    }

    if (phone === "") {
        alert("Phone Number is required");
        return;
    }

    if (subject === "") {
        alert("Subject is required");
        return;
    }

    if (message === "") {
        alert("Message is required");
        return;
    }

    // Name validation
    const nameRegex = /^[A-Za-z\s]+$/;

    if (!nameRegex.test(name)) {
        alert("Name should contain only alphabets");
        return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
        alert("Enter a valid email address");
        return;
    }

    // Phone validation
    const phoneRegex = /^[0-9]{10}$/;

    if (!phoneRegex.test(phone)) {
        alert("Phone number must be exactly 10 digits");
        return;
    }

    // Subject validation
    const subjectRegex = /^[A-Za-z\s]+$/;

    if (!subjectRegex.test(subject)) {
        alert("Subject should contain only letters");
        return;
    }

    // Success
alert("Form submitted successfully!");

// Clear form
contactForm.reset();

// Redirect after 2 seconds
setTimeout(() => {
    window.location.href = "404.html";
}, 1500);
});

