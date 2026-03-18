// Custom Cursor
const cursor = document.querySelector('.cursor');
const follower = document.querySelector('.cursor-follower');

document.addEventListener('mousemove', e => {
    cursor.style.transform = `translate(${e.clientX - 6}px, ${e.clientY - 6}px)`;
    follower.style.transform = `translate(${e.clientX - 20}px, ${e.clientY - 20}px)`;
});

document.querySelectorAll('a, button, .project-card, .skill-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.transform += ' scale(2.5)';
        cursor.style.background = 'white';
        follower.style.opacity = '0';
    });
    el.addEventListener('mouseleave', () => {
        cursor.style.transform = cursor.style.transform.replace(' scale(2.5)', '');
        cursor.style.background = 'hsl(var(--primary))';
        follower.style.opacity = '1';
    });
});

// Typewriter
const texts = ['B.Tech CSE Student', 'Java Developer', 'Web Developer', 'Fast Learner'];
let textIndex = 0, charIndex = 0, isDeleting = false;
const typewriterEl = document.querySelector('.typewriter');

function typeWriter() {
    const current = texts[textIndex];
    typewriterEl.textContent = current.substring(0, isDeleting ? --charIndex : ++charIndex);

    if (!isDeleting && charIndex === current.length) {
        isDeleting = true;
        return setTimeout(typeWriter, 2000);
    }
    if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
        return setTimeout(typeWriter, 500);
    }
    setTimeout(typeWriter, isDeleting ? 50 : 100);
}
typeWriter();

// Reveal on scroll
const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('active');
    });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href'))?.scrollIntoView({ behavior: 'smooth' });
    });
});

// Scroll top button
const scrollTopBtn = document.querySelector('.scroll-top');
window.addEventListener('scroll', () => {
    scrollTopBtn.classList.toggle('active', window.pageYOffset > 500);
});
scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// CTA button
document.querySelector('.cta-btn').addEventListener('click', () => {
    document.querySelector('#projects').scrollIntoView({ behavior: 'smooth' });
});

// Lightbox
const profileImg = document.getElementById('profileImg');
const lightbox = document.getElementById('lightbox');
const lightboxClose = document.getElementById('lightboxClose');

const openLightbox = () => lightbox.classList.add('active');
const closeLightbox = () => lightbox.classList.remove('active');

profileImg.addEventListener('click', openLightbox);
lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });
