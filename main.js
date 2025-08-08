// Optional typing effect for role text (can be used in About section if you add an element with id="roleText")
const roles = ["Business Analyst", "QA Engineer", "UI/UX Engineer", "Project Manager"];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

const roleText = document.getElementById("roleText");
if (roleText) {
  function typeRole() {
    const currentRole = roles[roleIndex];
    if (isDeleting) {
      charIndex--;
    } else {
      charIndex++;
    }
    roleText.textContent = currentRole.substring(0, charIndex);
    if (!isDeleting && charIndex === currentRole.length) {
      isDeleting = true;
      setTimeout(typeRole, 1200);
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(typeRole, 200);
    } else {
      setTimeout(typeRole, isDeleting ? 50 : 100);
    }
  }
  typeRole();

  // Add blinking cursor effect
  const style = document.createElement("style");
  style.innerHTML = `
    #roleText::after {
      content: '|';
      animation: blink 1s step-end infinite;
    }
    @keyframes blink {
      50% { opacity: 0; }
    }
  `;
  document.head.appendChild(style);
}

// Contact form submit
const form = document.querySelector(".contact-form");
form?.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("🚀 Thank you! I'll get back to you soon.");
  form.reset();
});



const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});