// Mobile navigation: open and close the menu accessibly.
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-link");

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

navItems.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation menu");
  });
});

// Highlight the navigation link for the section currently on screen.
const sections = document.querySelectorAll("main section[id]");
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navItems.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach((section) => sectionObserver.observe(section));

// Reveal content gently as it enters the viewport.
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

// Small typing effect for the hero introduction.
const typingTarget = document.getElementById("typing-text");
const phrases = ["Programming", "Artificial Intelligence", "Data Analytics", "Web Development"];
let phraseIndex = 0;
let letterIndex = 0;
let deleting = false;

function typePhrase() {
  const phrase = phrases[phraseIndex];
  typingTarget.textContent = phrase.slice(0, letterIndex);
  if (!deleting && letterIndex < phrase.length) {
    letterIndex++;
    setTimeout(typePhrase, 85);
  } else if (deleting && letterIndex > 0) {
    letterIndex--;
    setTimeout(typePhrase, 42);
  } else {
    deleting = !deleting;
    if (!deleting) phraseIndex = (phraseIndex + 1) % phrases.length;
    setTimeout(typePhrase, deleting ? 1100 : 250);
  }
}
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  typePhrase();
} else {
  typingTarget.textContent = "Programming & technology";
}

// Contact form validation. A mailto link prepares a message; there is no backend.
const contactForm = document.getElementById("contact-form");
const feedback = document.getElementById("form-feedback");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(contactForm);
  const name = String(formData.get("name")).trim();
  const email = String(formData.get("email")).trim();
  const subject = String(formData.get("subject")).trim();
  const message = String(formData.get("message")).trim();

  if (!name || !email || !subject || !message) {
    feedback.textContent = "Please complete all fields before preparing your email.";
    feedback.style.color = "#e5b5b5";
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    feedback.textContent = "Please enter a valid email address.";
    feedback.style.color = "#e5b5b5";
    return;
  }

  const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
  const mailto = `mailto:hadiieeeiii@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  feedback.textContent = "Your email app should open with the message prepared.";
  feedback.style.color = "#c9c9c2";
  window.location.href = mailto;
});

// Keep the footer year current.
document.getElementById("year").textContent = new Date().getFullYear();
