const menuBtn = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');

menuBtn.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('active');
    menuBtn.setAttribute('aria-expanded', isOpen);
});

/* Statistik-animation */

const counters = document.querySelectorAll('.result-grid h3');

const counterObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        const counter = entry.target;
        const target = Number(counter.dataset.target);

        let current = 0;

        const updateCounter = setInterval(() => {

            current += Math.ceil(target / 50);

            if (current >= target) {
                current = target;
                clearInterval(updateCounter);
            }

            counter.textContent = current + "%";

        }, 70);

        counterObserver.unobserve(counter);

    });

}, {
    threshold: 0.5
});

counters.forEach(counter => {
    const target = Number(counter.textContent.replace('%', '').trim());
    counter.dataset.target = target;
    counter.textContent = '0%';
    counterObserver.observe(counter);
});