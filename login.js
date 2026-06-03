// Toggle Login & Signup Forms
const loginBtn = document.getElementById("loginBtn");
const signupBtn = document.getElementById("signupBtn");
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

document.getElementById("showSignup").onclick = (e) => {
    e.preventDefault();
    loginForm.classList.remove("active");
    signupForm.classList.add("active");
};

document.getElementById("showLogin").onclick = (e) => {
    e.preventDefault();
    signupForm.classList.remove("active");
    loginForm.classList.add("active");
};

loginBtn.onclick = () => {
    loginForm.classList.add("active");
    signupForm.classList.remove("active");
};

signupBtn.onclick = () => {
    signupForm.classList.add("active");
    loginForm.classList.remove("active");
};


// Password Toggle
function togglePassword(id, icon) {
    const input = document.getElementById(id);

    if (input.type === "password") {
        input.type = "text";
        icon.classList.remove("fa-eye");
        icon.classList.add("fa-eye-slash");
    } else {
        input.type = "password";
        icon.classList.remove("fa-eye-slash");
        icon.classList.add("fa-eye");
    }
}


// Validation Helpers
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isAlphabet(name) {
    return /^[A-Za-z\s]+$/.test(name);
}


// SIGNUP VALIDATION
document.querySelector("#signupForm form").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = this.querySelector("input[type='text']").value.trim();
    const role = this.querySelector("select").value;
    const email = this.querySelector("input[type='email']").value.trim();
    const password = document.getElementById("signupPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (!name || !email || !password || !confirmPassword || role === "Select Role") {
        alert("❌ Please fill all fields");
        return;
    }

    if (!isAlphabet(name)) {
        alert("❌ Name must contain only alphabets");
        return;
    }

    if (!isValidEmail(email)) {
        alert("❌ Invalid email format");
        return;
    }

    if (password.length < 6) {
        alert("❌ Password must be at least 6 characters");
        return;
    }

    if (password !== confirmPassword) {
        alert("❌ Passwords do not match");
        return;
    }

    alert("✅ Signup successful! Please login now");

    // Switch to login form
    signupForm.classList.remove("active");
    loginForm.classList.add("active");

    this.reset();
});


// LOGIN VALIDATION
document.querySelector("#loginForm form").addEventListener("submit", function (e) {
    e.preventDefault();

    const role = this.querySelector("select").value;
    const email = this.querySelector("input[type='email']").value.trim();
    const password = document.getElementById("loginPassword").value;

    if (!role || role === "Select Role" || !email || !password) {
        alert("❌ Please fill all fields");
        return;
    }

    if (!isValidEmail(email)) {
        alert("❌ Invalid email format");
        return;
    }

    if (password.length < 6) {
        alert("❌ Password must be at least 6 characters");
        return;
    }

    // Store email in localStorage
    localStorage.setItem("loginEmail", email);
    localStorage.setItem("userRole", role);

    alert("✅ Login successful");


    // Role-based redirect
    if (role === "Admin") {
        window.location.href = "admin.html";
    } else if (role === "Customer") {
        window.location.href = "customer.html";
    }
});