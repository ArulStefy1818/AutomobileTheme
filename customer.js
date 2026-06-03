
// ==========================
// DISPLAY EMAIL
// ==========================

const storedEmail = localStorage.getItem("loginEmail");
const emailBox = document.querySelector(".user-email");

if (storedEmail && emailBox) {
  emailBox.innerText = storedEmail;
}


// ==========================
// SAFE EVENT HELPERS
// ==========================

function safeQueryAll(selector, callback) {
  const elements = document.querySelectorAll(selector);
  if (!elements) return;
  elements.forEach(callback);
}


// ==========================
// VIEW INVOICE BUTTON
// ==========================

safeQueryAll(".view-invoice", (btn) => {
  btn.addEventListener("click", () => {

    const card = btn.closest(".invoice-card");
    if (!card) return;

    const title = card.querySelector("h2")?.innerText;
    const amount = card.querySelectorAll("p")[2]?.innerText;

    alert(
      "📄 Invoice Details\n\n" +
      title + "\n\n" +
      amount
    );
  });
});


// ==========================
// PAY NOW BUTTON
// ==========================

safeQueryAll(".pay-now", (btn) => {
  btn.addEventListener("click", () => {

    const card = btn.closest(".invoice-card");
    if (!card) return;

    const title = card.querySelector("h2")?.innerText;

    if (confirm("Pay this invoice?\n\n" + title)) {

      const status = card.querySelector(".invoice-status");

      if (status) {
        status.innerText = "Paid";
        status.style.background = "#16a34a";
        status.style.color = "#fff";
      }

      btn.innerText = "Paid ✔";
      btn.disabled = true;

      alert("Payment Successful!");
    }
  });
});


// ==========================
// DOWNLOAD BUTTON (SAFE)
// ==========================

const downloadBtn = document.querySelector(".download-card button");

if (downloadBtn) {
  downloadBtn.addEventListener("click", () => {
    alert("Downloading Invoice PDF...");

    setTimeout(() => {
      alert("Download Completed!");
    }, 1200);
  });
}


// ==========================
// PROFILE PAGE
// ==========================

document.addEventListener("DOMContentLoaded", () => {

  const profileName = document.querySelector(".profile-info h2");
  const emailBox = document.querySelector(".user-email");

  if (profileName && emailBox) {
    profileName.innerText = emailBox.innerText.trim();
  }
});


// ==========================
// EDIT PROFILE
// ==========================

document.addEventListener("click", (e) => {

  if (!e.target.classList.contains("edit-btn")) return;

  const nameField = document.querySelector(".profile-info h2");
  const rows = document.querySelectorAll(".profile-row p");

  if (!nameField || rows.length < 2) return;

  const newName = prompt("Edit Email:", nameField.innerText);
  const newPhone = prompt("Edit Phone:", rows[0]?.innerText);
  const newAddress = prompt("Edit Address:", rows[1]?.innerText);

  if (newName) nameField.innerText = newName;
  if (newPhone) rows[0].innerText = newPhone;
  if (newAddress) rows[1].innerText = newAddress;

  alert("Profile Updated!");
});


// ==========================
// LOGOUT
// ==========================

document.addEventListener("click", (e) => {

  if (!e.target.classList.contains("logout-btn")) return;

  if (confirm("Logout?")) {
    localStorage.removeItem("loginEmail");
    window.location.href = "index.html";
  }
});

document.addEventListener("DOMContentLoaded", () => {

  // ===============================
  // VIEW DETAILS BUTTON
  // ===============================
  const viewButtons = document.querySelectorAll(".view-btn");

  viewButtons.forEach((button) => {
    button.addEventListener("click", () => {

      const card = button.closest(".vehicle-box");

      const name = card.querySelector("h2")?.innerText;
      const details = card.querySelectorAll(".vehicle-details p");

      alert(
        "🚗 Vehicle Details\n\n" +
        "Name: " + name + "\n" +
        details[0].innerText + "\n" +
        details[1].innerText + "\n" +
        details[2].innerText
      );

    });
  });


  // ===============================
  // BOOK SERVICE BUTTON
  // ===============================
  const serviceButtons = document.querySelectorAll(".service-btn");

  serviceButtons.forEach((button) => {
    button.addEventListener("click", () => {

      const card = button.closest(".vehicle-box");

      const name = card.querySelector("h2")?.innerText;

      const confirmBook = confirm(
        "Do you want to book service for\n\n" + name + "?"
      );

      if (confirmBook) {
        alert("✅ Service booked successfully for " + name);

        // redirect to booking page
        window.location.href = "booking1.html";
      }

    });
  });

});

document.addEventListener("DOMContentLoaded", () => {

  // ===============================
  // VIEW DETAILS BUTTON
  // ===============================
  const detailButtons = document.querySelectorAll(".details-btn");

  detailButtons.forEach((btn) => {
    btn.addEventListener("click", () => {

      const card = btn.closest(".booking-card");

      const title = card.querySelector("h2")?.innerText;
      const details = card.querySelectorAll("p");

      alert(
        "📅 Booking Details\n\n" +
        "Service: " + title + "\n" +
        details[0].innerText + "\n" +
        details[1].innerText + "\n" +
        details[2].innerText
      );

    });
  });


  // ===============================
  // CANCEL BUTTON
  // ===============================
  const cancelButtons = document.querySelectorAll(".cancel-btn");

  cancelButtons.forEach((btn) => {
    btn.addEventListener("click", () => {

      const card = btn.closest(".booking-card");

      const confirmCancel = confirm(
        "⚠️ Are you sure you want to cancel this booking?"
      );

      if (confirmCancel) {

        // animation before remove
        card.style.transition = "0.4s ease";
        card.style.opacity = "0";
        card.style.transform = "scale(0.9)";

        setTimeout(() => {
          card.remove();
          alert("❌ Booking cancelled successfully");
        }, 400);

      }

    });
  });

});

document.addEventListener("DOMContentLoaded", () => {

  // ===============================
  // VIEW REPORT BUTTON
  // ===============================
  const viewButtons = document.querySelectorAll(".view-service");

  viewButtons.forEach((btn) => {
    btn.addEventListener("click", () => {

      const card = btn.closest(".service-card");

      const title = card.querySelector("h2")?.innerText;
      const info = card.querySelectorAll(".service-info p");

      alert(
        "🛠 Service Report\n\n" +
        "Service: " + title + "\n" +
        info[0].innerText + "\n" +
        info[1].innerText + "\n" +
        info[2].innerText
      );

    });
  });


  // ===============================
  // INVOICE BUTTON
  // ===============================
  const invoiceButtons = document.querySelectorAll(".invoice-service");

  invoiceButtons.forEach((btn) => {
    btn.addEventListener("click", () => {

      const card = btn.closest(".service-card");

      const serviceName = card.querySelector("h2")?.innerText;

      const confirmInvoice = confirm(
        "📄 Open invoice for\n\n" + serviceName + "?"
      );

      if (confirmInvoice) {
        alert("Opening Invoice for " + serviceName);

        // redirect to invoice page
        window.location.href = "invoice1.html";
      }

    });
  });

});