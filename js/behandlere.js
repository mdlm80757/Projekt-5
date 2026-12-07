const menuBtn = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');

menuBtn.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('active');
    menuBtn.setAttribute('aria-expanded', isOpen);
});
