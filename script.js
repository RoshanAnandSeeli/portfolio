// Custom Cursor Follower
const cursor = document.querySelector('.cursor');
const follower = document.querySelector('.cursor-follower');

document.addEventListener('mousemove', e => {
    // Simple cursor position
    cursor.style.transform = `translate(${e.clientX - 6}px, ${e.clientY - 6}px)`;
    
    // Smooth follower position
    follower.style.transform = `translate(${e.clientX - 20}px, ${e.clientY - 20}px)`;
});

// Cursor hover effects
const interactiveElements = document.querySelectorAll('a, button, .project-card, .skill-card');
interactiveElements.forEach(el => {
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

// Typewriter effect
const texts = ['B.Tech CSE Student', 'Java Developer', 'Web Developer', 'Fast Learner'];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typewriterElement = document.querySelector('.typewriter');

function typeWriter() {
    const currentText = texts[textIndex];
    
    if (isDeleting) {
        typewriterElement.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typewriterElement.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }
    
    if (!isDeleting && charIndex === currentText.length) {
        isDeleting = true;
        setTimeout(typeWriter, 2000);
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
        setTimeout(typeWriter, 500);
    } else {
        setTimeout(typeWriter, isDeleting ? 50 : 100);
    }
}

typeWriter();

// Reveal Animations on Scroll
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            
            // Stats animation if it's the about section
            if (entry.target.classList.contains('about-text')) {
                animateStats();
            }
            
            // Skill bar animation
            if (entry.target.classList.contains('skill-card')) {
                const bar = entry.target.querySelector('.progress');
                if (bar) {
                    bar.style.width = bar.getAttribute('data-progress') + '%';
                }
            }
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Animate stats counter
function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(stat => {
        if (stat.classList.contains('animated')) return;
        stat.classList.add('animated');
        
        const target = parseInt(stat.getAttribute('data-target'));
        let current = 0;
        const duration = 2000;
        const step = target / (duration / 30);
        
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                stat.textContent = target + '+';
                clearInterval(timer);
            } else {
                stat.textContent = Math.floor(current);
            }
        }, 30);
    });
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Scroll Top Logic
const scrollTopBtn = document.querySelector('.scroll-top');
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 500) {
        scrollTopBtn.classList.add('active');
    } else {
        scrollTopBtn.classList.remove('active');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Form submission demo
document.querySelector('.contact-form').addEventListener('submit', e => {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    const originalText = btn.textContent;
    btn.textContent = 'Message Initialized...';
    btn.disabled = true;
    
    setTimeout(() => {
        alert('Transmission successful. I will get back to you soon.');
        btn.textContent = originalText;
        btn.disabled = false;
        e.target.reset();
    }, 1500);
});

// CTA Scroll
document.querySelector('.cta-btn').addEventListener('click', () => {
    document.querySelector('#projects').scrollIntoView({ behavior: 'smooth' });
});
