const slides = document.querySelectorAll('.slide');
const dotsBox = document.getElementById('slide-dots');
let current = 0;

slides.forEach((_, i) => {
    const d = document.createElement('button');
    d.className = 'sdot';
    d.setAttribute('aria-label', 'Go to project ' + (i + 1));
    d.addEventListener('click', () => show(i));
    dotsBox.appendChild(d);
});

function show(i) {
    slides[current].classList.remove('active');
    current = (i + slides.length) % slides.length;
    slides[current].classList.add('active');
    document.querySelectorAll('.sdot').forEach((d, n) =>
        d.classList.toggle('active', n === current));
}

document.getElementById('next').addEventListener('click', () => show(current + 1));
document.getElementById('prev').addEventListener('click', () => show(current - 1));
setInterval(() => show(current + 1), 6000);
show(0);

document.querySelectorAll('.filter').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const f = btn.dataset.filter;
        document.querySelectorAll('.p-card').forEach(c => {
            c.style.display = (f === 'all' || c.dataset.cat === f) ? '' : 'none';
        });
    });
});