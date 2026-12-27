/* ==========================================================================
   Bright Way Capital International (Pvt) Ltd.
   Contact Form Validation & Feedback Handler
   ========================================================================== */

(function initContactForm() {
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");

  if (!form || !feedback) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const fullName = (document.getElementById("full-name").value || "").trim();
    const phone = (document.getElementById("phone").value || "").trim();
    const message = (document.getElementById("message").value || "").trim();

    feedback.className = "form-feedback";

    if (!fullName || !phone || !message) {
      feedback.textContent =
        "Please fill in your full name, phone number, and message before submitting.";
      feedback.classList.add("is-error");
      return;
    }

    feedback.textContent =
      "Thank you, " +
      fullName +
      "! Your inquiry has been received. A Bright Way Capital officer will contact you shortly.";
    feedback.classList.add("is-success");

    form.reset();
  });
})();
