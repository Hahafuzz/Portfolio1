// ADIL SHUKOOR — PORTFOLIO INTERACTIONS
// Beginner-friendly vanilla JavaScript. No external JS libraries are used.

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-link");
  const themeToggle = document.getElementById("themeToggle");
  const backToTop = document.getElementById("backToTop");
  const typedRole = document.getElementById("typedRole");

  // Mobile navigation: open/close the menu and update accessibility state.
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  // Close the mobile menu after a navigation link is selected.
  navItems.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Highlight the navigation link for the section currently in view.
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

  // Light/dark theme toggle. The dark palette is the default.
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
    themeToggle.textContent = document.body.classList.contains("light-theme") ? "☾" : "☼";
    themeToggle.setAttribute("aria-label", document.body.classList.contains("light-theme")
      ? "Switch to dark mode" : "Switch to light mode");
  });

  // Typing animation for the short role description.
  const roles = ["BCA student", "curious learner", "future developer"];
  let roleIndex = 0;
  let characterIndex = roles[0].length;
  let deleting = true;
  function typeRole() {
    const currentRole = roles[roleIndex];
    if (deleting) {
      characterIndex--;
      typedRole.textContent = currentRole.substring(0, characterIndex);
      if (characterIndex <= 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(typeRole, 350);
        return;
      }
    } else {
      const nextRole = roles[roleIndex];
      characterIndex++;
      typedRole.textContent = nextRole.substring(0, characterIndex);
      if (characterIndex >= nextRole.length) {
        deleting = true;
        setTimeout(typeRole, 1500);
        return;
      }
    }
    setTimeout(typeRole, deleting ? 55 : 90);
  }
  setTimeout(typeRole, 1500);

  // Reveal cards and content gently as they enter the viewport.
  const revealElements = document.querySelectorAll(
    ".section-heading, .about-lead, .detail-card, .skill-card, .achievement-card, .project-card, .certificate-card, .timeline-item, .education-card, .contact-grid"
  );
  revealElements.forEach((element) => element.classList.add("reveal"));
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => revealObserver.observe(element));

  // Back-to-top button appears after scrolling down.
  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("visible", window.scrollY > 500);
  });
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Resume button: add your own PDF to the project and update this path.
  document.getElementById("resumeButton").addEventListener("click", () => {
    alert("Add your resume PDF to this project, then change this button to link to that file. See the README instructions.");
  });

  // Certificate detail preview modal.
  const modal = document.getElementById("certificateModal");
  document.querySelectorAll(".certificate-preview").forEach((button) => {
    button.addEventListener("click", () => {
      document.getElementById("modalTitle").textContent = button.dataset.title;
      document.getElementById("modalIssuer").textContent = "Issuer: " + button.dataset.issuer;
      document.getElementById("modalDate").textContent = "Completion: " + button.dataset.date;
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    });
  });
  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }
  modal.querySelectorAll("[data-close-modal]").forEach((element) => {
    element.addEventListener("click", closeModal);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeModal();
  });

  // Project links use # until you add real GitHub and live-demo URLs.
  document.querySelectorAll(".placeholder-link").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (link.getAttribute("href") === "#") {
        event.preventDefault();
        alert("Replace this placeholder with the project's real GitHub repository or live demo URL.");
      }
    });
  });

  // Front-end form validation only. No message is sent to a server.
  const contactForm = document.getElementById("contactForm");
  const formMessage = document.getElementById("formMessage");
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !subject || !message) {
      showFormMessage("Please complete every field before continuing.", "error");
    } else if (!emailPattern.test(email)) {
      showFormMessage("Please enter a valid email address.", "error");
    } else {
      showFormMessage("Looks good! This demo does not send messages. Connect a backend or form service to receive submissions.", "success");
    }
  });
  function showFormMessage(message, type) {
    formMessage.textContent = message;
    formMessage.className = "form-note " + type;
  }

  // Automatically keep the footer year current.
  document.getElementById("year").textContent = new Date().getFullYear();
});
