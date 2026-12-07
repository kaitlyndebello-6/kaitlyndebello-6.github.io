document.querySelector("#year").textContent = new Date().getFullYear();

const menuToggle = document.querySelector("#menu-toggle");
const navLinks = document.querySelector("#nav-links");
const navigationLinks = [...navLinks.querySelectorAll("a")];
const navbar = document.querySelector(".navbar");
const backToTop = document.querySelector("#back-to-top");
const sections = [...document.querySelectorAll("main section[id]")];

function setMenuOpen(isOpen) {
    navLinks.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    menuToggle.textContent = isOpen ? "×" : "☰";
}

menuToggle.dataset.ready = "";
menuToggle.addEventListener("click", () => setMenuOpen(!navLinks.classList.contains("open")));
navigationLinks.forEach((link) => link.addEventListener("click", () => setMenuOpen(false)));
navbar.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navLinks.classList.contains("open")) {
        setMenuOpen(false);
        menuToggle.focus();
    }
});

backToTop.addEventListener("click", () => window.scrollTo({ top: 0 }));

function updateNavigation() {
    backToTop.classList.toggle("visible", window.scrollY > 500);
    const section = sections.findLast((item) => item.getBoundingClientRect().top <= navbar.offsetHeight + 32);
    navigationLinks.forEach((link) => {
        if (link.hash === `#${section?.id}`) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

window.addEventListener("scroll", updateNavigation, { passive: true });
updateNavigation();
