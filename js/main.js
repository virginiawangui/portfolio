// Mobile menu (slide-in panel)
const navbar = document.querySelector('.navbar');
const toggle = document.getElementById('menu-toggle');

function setMenu(open) {
    navbar.classList.toggle('menu-open', open);
    document.body.classList.toggle('no-scroll', open);
    toggle.innerHTML = open
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
}

if (navbar && toggle) {
    toggle.addEventListener('click', () => setMenu(!navbar.classList.contains('menu-open')));
    navbar.addEventListener('click', (e) => { if (e.target === navbar) setMenu(false); });
    document.querySelectorAll('.nav-links a').forEach(a =>
        a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
    window.addEventListener('resize', () => { if (window.innerWidth > 900) setMenu(false); });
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