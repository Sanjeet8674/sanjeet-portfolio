// ========== Custom Cursor ==========
const cursorDot = document.querySelector("[data-cursor-dot]");
const cursorOutline = document.querySelector("[data-cursor-outline]");

window.addEventListener("mousemove", (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
});

// Hide cursor on mobile
if (window.innerWidth <= 768) {
    cursorDot.style.display = 'none';
    cursorOutline.style.display = 'none';
}

// ========== Toggle Menu Icon (Mobile) ==========
const menuIcon = document.getElementById('menu-icon');
const navbar = document.querySelector('.navbar');

menuIcon.addEventListener('click', () => {
    navbar.classList.toggle('active');
    menuIcon.querySelector('i').classList.toggle('fa-xmark');
});

// Close menu when clicking a link
document.querySelectorAll('.navbar a').forEach(link => {
    link.addEventListener('click', () => {
        navbar.classList.remove('active');
        menuIcon.querySelector('i').classList.remove('fa-xmark');
    });
});

// ========== Scroll Sections Active Link ==========
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.navbar a');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

// ========== Sticky Header ==========
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    header.classList.toggle('sticky', window.scrollY > 100);
});

// ========== Typed.js ==========
const typed = new Typed('.typing-text', {
    strings: ['Full Stack Developer', 'Python Developer', 'AI/ML Enthusiast', 'Problem Solver'],
    typeSpeed: 100,
    backSpeed: 60,
    backDelay: 2000,
    loop: true
});

// ========== ScrollReveal Animation ==========
ScrollReveal({
    reset: true,
    distance: '80px',
    duration: 2000,
    delay: 200
});

ScrollReveal().reveal('.home-content, .heading', { origin: 'top' });
ScrollReveal().reveal('.home-img, .about-img, .skill-box', { origin: 'bottom' });
ScrollReveal().reveal('.about-content', { origin: 'right' });
ScrollReveal().reveal('.social-media a', { origin: 'bottom', interval: 100 });

// ========== Form Submission (Demo) ==========
const contactForm = document.querySelector('.contact form');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Get form values
    const formData = new FormData(contactForm);

    // Show success message (you can replace this with actual form submission)
    alert('Message sent successfully! (Demo mode)');
    contactForm.reset();
});

// ========== Smooth Scroll for All Anchor Links ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========== Parallax Effect on Scroll ==========
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const home = document.querySelector('.home');

    if (home) {
        home.style.backgroundPositionY = -(scrolled * 0.3) + 'px';
    }
});

// ========== Loading Animation ==========
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

console.log('🚀 Portfolio loaded successfully!');
