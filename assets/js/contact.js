document.addEventListener("DOMContentLoaded", function () {
  // Initialize EmailJS with your public key
  emailjs.init("LOqBYnQ4cpog5JU4i");

  var form = document.getElementById("contact-form-fill");
  if (!form) {
    console.error("Contact form not found!");
    return;
  }

  // Create toast container if it doesn't exist
  function createToastContainer() {
    if (!document.querySelector(".toast-container")) {
      var container = document.createElement("div");
      container.className = "toast-container";
      document.body.appendChild(container);
    }
  }

  // Function to show toast notification
  function showToast(message, type = "error") {
    createToastContainer();

    var toast = document.createElement("div");
    toast.className = `toast toast-${type}`;

    var icon =
      type === "error"
        ? '<i class="fas fa-exclamation-circle"></i>'
        : type === "success"
          ? '<i class="fas fa-check-circle"></i>'
          : '<i class="fas fa-info-circle"></i>';

    toast.innerHTML = `
      ${icon}
      <span>${message}</span>
      <button class="toast-close" onclick="this.parentElement.remove()">
        <i class="fas fa-times"></i>
      </button>
    `;

    document.querySelector(".toast-container").appendChild(toast);

    // Trigger animation
    setTimeout(() => {
      toast.classList.add("show");
    }, 10);

    // Auto remove after 5 seconds
    setTimeout(() => {
      toast.classList.remove("show");
      setTimeout(() => {
        if (toast.parentElement) {
          toast.remove();
        }
      }, 300);
    }, 5000);
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email2").value.trim();
    var message = document.getElementById("message").value.trim();

    // Validation with specific messages
    if (!name) {
      showToast("Please enter your name", "error");
      document.getElementById("name").focus();
      return;
    }

    if (!email) {
      showToast("Please enter your email address", "error");
      document.getElementById("email2").focus();
      return;
    }

    // Basic email validation
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showToast("Please enter a valid email address", "error");
      document.getElementById("email2").focus();
      return;
    }

    if (!message) {
      showToast("Please enter your message", "error");
      document.getElementById("message").focus();
      return;
    }

    // Show loading state
    var submitBtn = form.querySelector('button[type="submit"]');
    var originalBtnText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML =
      '<span class="gt-text-btn"><span class="gt-text-2"><i class="fas fa-spinner fa-spin"></i> SENDING...</span></span>';

    // Send email via EmailJS
    emailjs
      .send("service_omfmchl", "template_8fajfvp", {
        from_name: name,
        from_email: email,
        message: message,
        time: new Date().toLocaleString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
          timeZoneName: "short",
        }),
        to_email: "info@sirucx.ae",
      })
      .then(
        function (response) {
          console.log("SUCCESS!", response.status, response.text);
          showToast("Message sent successfully! Redirecting...", "success");

          // Redirect after showing success message
          setTimeout(() => {
            window.location.href = "thank-you.html";
          }, 1500);
        },
        function (error) {
          console.error("FAILED...", error);
          showToast(
            "Failed to send message. Please try again or contact us at info@sirucx.ae",
            "error",
          );
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnText;
        },
      );
  });
});
