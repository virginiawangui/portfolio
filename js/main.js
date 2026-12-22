// Mobile menu
const navbar = document.querySelector('.navbar');
const toggle = document.getElementById('menu-toggle');
if (navbar && toggle) {
    toggle.addEventListener('click', () => {
        const open = navbar.classList.toggle('menu-open');
        toggle.innerHTML = open
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';
    });
}

// Fade-in on scroll
const targets = document.querySelectorAll(
    '.hero, .about-band, .expertise-band, .projects-band, .exp-card, .exp-tools, ' +
    '.ab-card, .ab-timeline, .ab-story, .value, .p-card, .form-card, .connect-card, ' +
    '.ab-cta, .cta-strip, .showcase, .grid-section, .footer'
);
const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('show');
            io.unobserve(e.target);
        }
    });
}, { threshold: 0.12 });
targets.forEach(el => { el.classList.add('reveal'); io.observe(el); });