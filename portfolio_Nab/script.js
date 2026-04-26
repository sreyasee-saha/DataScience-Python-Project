// Initialize AOS (Animate On Scroll)
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        once: true,
        offset: 80,
        duration: 1200,
        easing: 'ease-in-out-sine',
        delay: 50,
    });
    
    // Set current year in footer
    document.getElementById('year').textContent = new Date().getFullYear();
});

// Custom Cursor
const cursorDot = document.querySelector('[data-cursor-dot]');
const cursorOutline = document.querySelector('[data-cursor-outline]');

if (window.innerWidth > 768) {
    window.addEventListener('mousemove', function(e) {
        const posX = e.clientX;
        const posY = e.clientY;

        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        // Slight delay for the outline
        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
    });

    // Cursor hover effect on clickable items
    const clickables = document.querySelectorAll('a, button, input, textarea, select, .lightbox-close, .story-img-wrapper, .story-gallery-item');
    clickables.forEach(item => {
        item.addEventListener('mouseenter', () => {
            cursorOutline.style.width = '60px';
            cursorOutline.style.height = '60px';
            cursorOutline.style.backgroundColor = 'rgba(212, 175, 55, 0.1)';
            cursorOutline.style.border = '1px solid rgba(212, 175, 55, 0.8)';
        });
        item.addEventListener('mouseleave', () => {
            cursorOutline.style.width = '40px';
            cursorOutline.style.height = '40px';
            cursorOutline.style.backgroundColor = 'transparent';
            cursorOutline.style.border = '1px solid rgba(212, 175, 55, 0.5)';
        });
    });
}

// Scroll Progress Bar & Navigation
const scrollProgress = document.getElementById('scrollProgress');
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section, header');

window.addEventListener('scroll', () => {
    // Scroll Progress
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    scrollProgress.style.width = scrolled + "%";

    // Sticky Navbar
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Active Navigation Link on Scroll
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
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

// Mobile Hamburger Menu
const hamburger = document.querySelector('.hamburger');
const navLinksContainer = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinksContainer.classList.toggle('active');
    const icon = hamburger.querySelector('i');
    if (navLinksContainer.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (navLinksContainer.classList.contains('active')) {
            navLinksContainer.classList.remove('active');
            const icon = hamburger.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
});

// Parallax Effect for Hero Background
const heroBg = document.querySelector('.hero-bg');
const heroGlow = document.querySelector('.hero-glow');
const heroContent = document.querySelector('.hero-content');

window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY;
    if (window.innerWidth > 768) {
        if(heroBg) heroBg.style.transform = `translateY(${scrollPos * 0.4}px)`;
        if(heroGlow) heroGlow.style.transform = `translate(-50%, calc(-50% + ${scrollPos * 0.2}px))`;
        if(heroContent) heroContent.style.transform = `translateY(${scrollPos * 0.1}px)`;
    }
});

// Lightbox Modal Logic
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxTitle = document.getElementById('lightbox-title');
const lightboxCat = document.getElementById('lightbox-cat');
const closeBtn = document.querySelector('.lightbox-close');
const lightboxLoader = document.querySelector('.lightbox-loader');

// Open Lightbox for Gallery Items
const allGalleryItems = document.querySelectorAll('.story-gallery-item, .story-img-wrapper');
allGalleryItems.forEach(item => {
    item.addEventListener('click', function() {
        const imgEl = this.querySelector('img');
        if (!imgEl) return;
        
        const img = imgEl.src;
        let title = '';
        
        if (this.classList.contains('story-gallery-item')) {
            const titleEl = this.querySelector('.story-gallery-title');
            if (titleEl) title = titleEl.textContent;
        } else {
            // It's a story-img-wrapper, let's try to get title from the sibling story-content
            const row = this.closest('.story-row');
            if (row) {
                const titleEl = row.querySelector('.story-title');
                if (titleEl) title = titleEl.textContent;
            }
        }
        
        openLightbox(img, title, '');
    });
});

function openLightbox(src, title, cat) {
    lightbox.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Reset state
    lightboxImg.classList.remove('loaded');
    lightboxLoader.style.display = 'block';
    
    // Load new image
    lightboxImg.src = src;
    lightboxTitle.textContent = title;
    if (lightboxCat) lightboxCat.textContent = cat;
    
    lightboxImg.onload = function() {
        lightboxLoader.style.display = 'none';
        lightboxImg.classList.add('loaded');
    };
}

// Close Lightbox function
function closeLightbox() {
    lightboxImg.classList.remove('loaded');
    setTimeout(() => {
        lightbox.style.display = 'none';
        document.body.style.overflow = 'auto';
    }, 300);
}

closeBtn.addEventListener('click', closeLightbox);

// Close Lightbox when clicking outside the image
lightbox.addEventListener('click', function(e) {
    if (e.target === lightbox || e.target.classList.contains('lightbox-content-wrapper') || e.target.classList.contains('lightbox-backdrop')) {
        closeLightbox();
    }
});

// Close Lightbox on Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && lightbox.style.display === 'block') {
        closeLightbox();
    }
});

// Form Submission Custom Interaction (EmailJS)
const contactForm = document.getElementById('contactForm');
if(contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const btn = this.querySelector('.submit-btn');
        const originalText = btn.innerHTML;
        
        btn.innerHTML = '<span>Sending... <i class="fas fa-circle-notch fa-spin"></i></span>';
        
        // Initialized with EmailJS IDs
        emailjs.sendForm('service_5nfeayf', 'template_tsj3hsq', this)
            .then(() => {
                btn.innerHTML = '<span>Message Sent! <i class="fas fa-check"></i></span>';
                btn.style.background = 'var(--gold-gradient)';
                btn.style.color = '#000';
                btn.style.borderColor = 'transparent';
                this.reset();
                
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.style.background = 'transparent';
                    btn.style.color = 'var(--accent-gold)';
                    btn.style.border = '1px solid var(--accent-gold)';
                }, 4000);
            }, (error) => {
                console.log('FAILED...', error);
                btn.innerHTML = '<span>Error Sending <i class="fas fa-times"></i></span>';
                
                setTimeout(() => {
                    btn.innerHTML = originalText;
                }, 4000);
            });
    });
}
