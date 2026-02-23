const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const ageGate = document.getElementById("ageGate");
const confirmAge = document.getElementById("confirmAge");
const ageKey = "bestbudz_age_verified";

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

if (ageGate && confirmAge) {
  const ageVerified = window.localStorage.getItem(ageKey) === "true";
  if (ageVerified) {
    ageGate.classList.add("age-gate--hidden");
  }

  confirmAge.addEventListener("click", () => {
    window.localStorage.setItem(ageKey, "true");
    ageGate.classList.add("age-gate--hidden");
  });
}

const revealElements = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

revealElements.forEach((el) => revealObserver.observe(el));
