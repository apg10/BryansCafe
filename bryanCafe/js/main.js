document.addEventListener("DOMContentLoaded", () => {
  initializeCurrentYear();
  initializeMobileNavigation();
  initializeContactForm();
});

function initializeCurrentYear() {
  const yearNodes = document.querySelectorAll("[data-current-year]");
  const currentYear = new Date().getFullYear();

  yearNodes.forEach((node) => {
    node.textContent = String(currentYear);
  });
}

function initializeMobileNavigation() {
  const navToggle = document.querySelector(".nav-toggle");
  const siteNav = document.querySelector(".site-nav");

  if (!navToggle || !siteNav) {
    return;
  }

  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) {
      siteNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

function initializeContactForm() {
  const form = document.querySelector("[data-contact-form]");
  const status = document.querySelector("[data-form-status]");

  if (!form || !status) {
    return;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.reportValidity()) {
      status.textContent = "";
      return;
    }

    form.reset();
    status.textContent = "Your message has been sent.";
  });
}
