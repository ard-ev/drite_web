// Shared interactions for the public pages (index.html, contact.html).
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/* ---------- Reveal on scroll ---------- */
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.18 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

/* ---------- Scroll progress, sticky navbar, parallax, back to top ---------- */
const navbar = document.querySelector(".navbar");
const progressBar = document.querySelector(".scroll-progress");
const backToTop = document.querySelector("[data-back-to-top]");
const parallaxImage = document.querySelector("[data-parallax]");
let scrollTicking = false;

function onScroll() {
    const scrollY = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

    if (progressBar) progressBar.style.transform = `scaleX(${maxScroll > 0 ? scrollY / maxScroll : 0})`;
    if (navbar) navbar.classList.toggle("is-scrolled", scrollY > 24);
    if (backToTop) backToTop.classList.toggle("is-visible", scrollY > window.innerHeight * 0.8);
    if (parallaxImage && !prefersReducedMotion && scrollY < window.innerHeight * 1.2) {
        parallaxImage.style.transform = `translate3d(0, ${scrollY * 0.28}px, 0) scale(1.08)`;
    }
    scrollTicking = false;
}

window.addEventListener("scroll", () => {
    if (!scrollTicking) {
        requestAnimationFrame(onScroll);
        scrollTicking = true;
    }
}, { passive: true });
onScroll();

if (backToTop) {
    backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" }));
}

/* ---------- Mobile menu ---------- */
const menuToggle = document.querySelector("[data-menu-toggle]");
const primaryNav = document.querySelector("#primary-nav");

function setMenu(open) {
    if (!menuToggle) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("menu-open", open);
}

if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", () => setMenu(menuToggle.getAttribute("aria-expanded") !== "true"));
    primaryNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") setMenu(false);
    });
    window.matchMedia("(min-width: 721px)").addEventListener("change", (event) => {
        if (event.matches) setMenu(false);
    });
}

/* ---------- Active section in navigation ---------- */
const sectionLinks = [...document.querySelectorAll('nav a[href^="#"]')];
if (sectionLinks.length) {
    const linkFor = new Map(sectionLinks.map((link) => [link.getAttribute("href").slice(1), link]));
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            const link = linkFor.get(entry.target.id);
            if (!link) return;
            if (entry.isIntersecting) {
                sectionLinks.forEach((other) => other.classList.remove("is-active"));
                link.classList.add("is-active");
            } else {
                link.classList.remove("is-active");
            }
        });
    }, { rootMargin: "-45% 0px -50% 0px" });
    linkFor.forEach((_, id) => {
        const section = document.getElementById(id);
        if (section) sectionObserver.observe(section);
    });
}

/* ---------- Tilt and spotlight cards (mouse only) ---------- */
if (finePointer && !prefersReducedMotion) {
    const tiltCards = [
        ...document.querySelectorAll("[data-tilt]"),
        ...document.querySelectorAll("[data-tilt-group] > *")
    ];

    tiltCards.forEach((card) => {
        card.classList.add("tilt-card");
        card.addEventListener("pointermove", (event) => {
            const rect = card.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;
            card.style.transform = `perspective(700px) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) translateY(-4px)`;
        });
        card.addEventListener("pointerleave", () => {
            card.style.transform = "";
        });
    });

    document.querySelectorAll("[data-spotlight]").forEach((card) => {
        card.addEventListener("pointermove", (event) => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
            card.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
        });
    });
}
