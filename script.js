 // ====== SELECT ELEMENTS ======
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-links a");
const orderButtons = document.querySelectorAll(".order-btn");
const contactForm = document.querySelector(".contact-form");

// ====== HAMBURGER MENU TOGGLE ======
hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active"); // toggle mobile menu visibility
  hamburger.classList.toggle("open"); // animate hamburger icon
});

// ====== NAVIGATION LINK CLICK ======
// Smooth scroll to section and close mobile menu
navItems.forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const targetId = link.getAttribute("href");
    const targetSection = document.querySelector(targetId);

    if (targetSection) {
      targetSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }

    // Close mobile menu after clicking
    navLinks.classList.remove("active");
    hamburger.classList.remove("open");
  });
});

// ====== ORDER BUTTON ======
orderButtons.forEach(button => {
  button.addEventListener("click", () => {
    const itemName = button.closest(".menu-card").querySelector("h3").textContent;
    alert(`✅ You ordered: ${itemName}`);
  });
});

// ====== CONTACT FORM VALIDATION ======
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = contactForm.querySelector('input[type="text"]').value.trim();
    const email = contactForm.querySelector('input[type="email"]').value.trim();
    const message = contactForm.querySelector('textarea').value.trim();

    if (!name || !email || !message) {
      alert("⚠️ Please fill all required fields.");
      return;
    }

    alert(`✅ Thank you ${name}, your message has been sent!`);
    contactForm.reset();
  });
}