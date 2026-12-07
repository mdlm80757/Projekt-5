const menuBtn = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');

menuBtn.addEventListener('click', () => {
    nav.classList.toggle('active');
});