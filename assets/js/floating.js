// Floating Buttons - Toggle functionality
const floatingButtons = document.querySelector(".floating-buttons");
const toggleBtn = document.getElementById("toggleFloatingBtn");
const scrollTopBtn = document.getElementById("scrollTopBtn");

// Toggle expand/collapse
toggleBtn.addEventListener("click", function () {
  floatingButtons.classList.toggle("collapsed");
});

// Show/hide scroll-to-top button when footer is visible
window.addEventListener("scroll", function () {
  const footer = document.querySelector(".hd-footer");
  const footerRect = footer.getBoundingClientRect();
  const windowHeight = window.innerHeight;

  // Show button when footer starts appearing in viewport
  if (footerRect.top < windowHeight) {
    scrollTopBtn.classList.add("visible");
  } else {
    scrollTopBtn.classList.remove("visible");
  }
});

// Smooth scroll to top when clicked
scrollTopBtn.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
