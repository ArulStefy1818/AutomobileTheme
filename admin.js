// Get email from localStorage (set during login)
const email = localStorage.getItem("loginEmail");

// Display email in top-right
const userEmail = document.getElementById("userEmail");

if (email) {
    userEmail.innerText = email;
} else {
    userEmail.innerText = "No User Logged In";
}

// Optional: protect page (if not logged in)
if (!email) {
    alert("Please login first");
    window.location.href = "login.html";
}

// VIEW INVOICE
document.querySelectorAll(".view-btn").forEach((btn) => {
    btn.addEventListener("click", function () {
        const row = this.closest("tr");

        const billNo = row.children[0].innerText;
        const name = row.children[1].innerText;
        const vehicle = row.children[2].innerText;
        const date = row.children[3].innerText;
        const amount = row.children[4].innerText;
        const status = row.children[5].innerText;

        const popup = `
            ----------------------------
            INVOICE DETAILS
            ----------------------------
            Bill No   : ${billNo}
            Client    : ${name}
            Vehicle   : ${vehicle}
            Date      : ${date}
            Amount    : ${amount}
            Status    : ${status}
            ----------------------------
        `;

        alert(popup);
    });
});


// PRINT INVOICE (row wise print)
document.querySelectorAll(".print-btn").forEach((btn) => {
    btn.addEventListener("click", function () {
        const row = this.closest("tr");

        const printWindow = window.open("", "_blank");

        printWindow.document.write(`
            <html>
            <head>
                <title>Print Invoice</title>
                <style>
                    body {
                        font-family: Arial;
                        padding: 20px;
                    }
                    h2 {
                        color: #ff4d1c;
                    }
                    .box {
                        border: 1px solid #ddd;
                        padding: 15px;
                        border-radius: 10px;
                        width: 300px;
                    }
                    p {
                        margin: 8px 0;
                    }
                </style>
            </head>
            <body>

                <h2>Invoice Receipt</h2>

                <div class="box">
                    <p><b>Bill No:</b> ${row.children[0].innerText}</p>
                    <p><b>Client:</b> ${row.children[1].innerText}</p>
                    <p><b>Vehicle:</b> ${row.children[2].innerText}</p>
                    <p><b>Date:</b> ${row.children[3].innerText}</p>
                    <p><b>Amount:</b> ${row.children[4].innerText}</p>
                    <p><b>Status:</b> ${row.children[5].innerText}</p>
                </div>

                <script>
                    window.print();
                    window.onafterprint = () => window.close();
                <\/script>

            </body>
            </html>
        `);

        printWindow.document.close();
    });
});

document.addEventListener("DOMContentLoaded", function () {

    // =========================
    // PROFILE SECTION
    // =========================
    const profileCard = document.querySelectorAll(".settings-card")[0];
    const profileBtn = profileCard.querySelector(".btn-save");

    const profileInputs = profileCard.querySelectorAll("input");

    profileBtn.addEventListener("click", function () {

        const name = profileInputs[0].value.trim();
        const email = profileInputs[1].value.trim();
        const phone = profileInputs[2].value.trim();

        if (!name || !email || !phone) {
            alert("⚠️ All fields are required");
            return;
        }

        const nameRegex = /^[A-Za-z\s]+$/;
        if (!nameRegex.test(name)) {
            alert("❌ Name must contain only alphabets");
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert("❌ Invalid email format");
            return;
        }

        const phoneRegex = /^[0-9]{10}$/;
        if (!phoneRegex.test(phone)) {
            alert("❌ Phone number must be 10 digits");
            return;
        }

        alert("✅ Profile updated successfully!");

        // CLEAR PROFILE FORM
        profileInputs.forEach(input => input.value = "");
    });


    // =========================
    // PASSWORD SECTION
    // =========================
    const passwordCard = document.querySelectorAll(".settings-card")[1];
    const passwordBtn = passwordCard.querySelector(".btn-save");

    const passInputs = passwordCard.querySelectorAll("input");

    const currentPass = passInputs[0];
    const newPass = passInputs[1];
    const confirmPass = passInputs[2];

    passwordBtn.addEventListener("click", function () {

        if (!currentPass.value || !newPass.value || !confirmPass.value) {
            alert("⚠️ All password fields are required");
            return;
        }

        if (newPass.value.length <= 6) {
            alert("❌ Password must be more than 6 characters");
            return;
        }

        if (newPass.value !== confirmPass.value) {
            alert("❌ Passwords do not match");
            return;
        }

        alert("🔒 Password updated successfully!");

        // CLEAR PASSWORD FORM
        passInputs.forEach(input => input.value = "");
    });


    // =========================
    // EYE ICON (SHOW/HIDE PASSWORD)
    // =========================
    function addEye(input) {
        const wrapper = document.createElement("div");
        wrapper.style.position = "relative";

        input.parentNode.insertBefore(wrapper, input);
        wrapper.appendChild(input);

        const eye = document.createElement("span");
        eye.innerHTML = "👁";
        eye.style.position = "absolute";
        eye.style.right = "10px";
        eye.style.top = "50%";
        eye.style.transform = "translateY(-50%)";
        eye.style.cursor = "pointer";

        wrapper.appendChild(eye);

        eye.addEventListener("click", function () {
            if (input.type === "password") {
                input.type = "text";
                eye.innerHTML = "🙈";
            } else {
                input.type = "password";
                eye.innerHTML = "👁";
            }
        });
    }

    // APPLY EYE ICON ONLY FOR PASSWORD SECTION
    passwordCard.querySelectorAll("input").forEach(addEye);

});

