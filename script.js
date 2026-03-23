const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const links = document.querySelectorAll('.nav-links li');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('nav-active');
    hamburger.classList.toggle('toggle');
});

links.forEach(link => {
    link.addEventListener('click', () => {
        if(navLinks.classList.contains('nav-active')){
            navLinks.classList.remove('nav-active');
            hamburger.classList.remove('toggle');
        }
    });
});

const observers = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('appear');
        }
    });
}, { threshold: 0.15 });

const hiddenElements = document.querySelectorAll('.fade-in');
hiddenElements.forEach((el) => observers.observe(el));
