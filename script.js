document.addEventListener('DOMContentLoaded', () => {
    // NAVBAR
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        document.addEventListener('click', (e) => {
            if (!navbar.contains(e.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }
    
    window.addEventListener('scroll', () => {
        if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 50);
    });

    // HERO SLIDER
    const slides = document.querySelectorAll('.hero-slide');
    const indicators = document.querySelectorAll('.indicator');
    let currentSlide = 0;
    let slideInterval;

    function goToSlide(index) {
        slides.forEach(s => s.classList.remove('active'));
        indicators.forEach(i => i.classList.remove('active'));
        currentSlide = index;
        if (slides[currentSlide]) slides[currentSlide].classList.add('active');
        if (indicators[currentSlide]) indicators[currentSlide].classList.add('active');
    }

    function nextSlide() {
        goToSlide((currentSlide + 1) % slides.length);
    }

    if (slides.length > 0) {
        slideInterval = setInterval(nextSlide, 6000);
        indicators.forEach(ind => {
            ind.addEventListener('click', () => {
                clearInterval(slideInterval);
                goToSlide(parseInt(ind.dataset.slide));
                slideInterval = setInterval(nextSlide, 6000);
            });
        });
    }

    // HERO TITLE LETTER ANIMATION
    const heroTitle = document.getElementById('heroTitle');
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.innerHTML = '';
        let delay = 0;
        for (let i = 0; i < text.length; i++) {
            const span = document.createElement('span');
            span.classList.add('letter');
            span.textContent = text[i] === ' ' ? '\u00A0' : text[i];
            span.style.animationDelay = `${delay}s`;
            heroTitle.appendChild(span);
            delay += 0.04;
        }
    }

    // SCROLL REVEAL
    const revealElements = document.querySelectorAll('.reveal-left, .reveal-right, .reveal-up');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });
    revealElements.forEach(el => revealObserver.observe(el));

    // SECTION HEADING LETTER ANIMATION
    const headings = document.querySelectorAll('.animate-letters, .animate-letters-white');
    const headingObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.animated) {
                entry.target.dataset.animated = 'true';
                const text = entry.target.textContent;
                const isWhite = entry.target.classList.contains('animate-letters-white');
                entry.target.innerHTML = '';
                let delay = 0;
                for (let i = 0; i < text.length; i++) {
                    const span = document.createElement('span');
                    span.classList.add('letter');
                    span.textContent = text[i] === ' ' ? '\u00A0' : text[i];
                    span.style.animationDelay = `${delay}s`;
                    if (isWhite) span.style.color = '#fff';
                    entry.target.appendChild(span);
                    delay += 0.03;
                }
            }
        });
    }, { threshold: 0.5 });
    headings.forEach(h => headingObserver.observe(h));

    // COUNTER ANIMATION
    const counters = document.querySelectorAll('.counter-number');
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.counted) {
                entry.target.dataset.counted = 'true';
                const target = parseInt(entry.target.dataset.target);
                const duration = 2000;
                const step = target / (duration / 16);
                let current = 0;
                const timer = setInterval(() => {
                    current += step;
                    if (current >= target) {
                        current = target;
                        clearInterval(timer);
                    }
                    entry.target.textContent = Math.floor(current);
                }, 16);
            }
        });
    }, { threshold: 0.5 });
    counters.forEach(c => counterObserver.observe(c));

    // FAQ ACCORDION
    document.querySelectorAll('.faq-question').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.parentElement;
            const isActive = item.classList.contains('active');
            document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
            if (!isActive) item.classList.add('active');
        });
    });

    // LIGHTBOX
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    let lightboxImages = [];
    let lightboxIndex = 0;

    function openLightbox(images, index) {
        lightboxImages = images;
        lightboxIndex = index;
        if (lightboxImg) lightboxImg.src = lightboxImages[lightboxIndex];
        if (lightbox) lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        if (lightbox) lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightbox) lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    if (lightboxPrev) lightboxPrev.addEventListener('click', () => {
        lightboxIndex = (lightboxIndex - 1 + lightboxImages.length) % lightboxImages.length;
        lightboxImg.src = lightboxImages[lightboxIndex];
    });

    if (lightboxNext) lightboxNext.addEventListener('click', () => {
        lightboxIndex = (lightboxIndex + 1) % lightboxImages.length;
        lightboxImg.src = lightboxImages[lightboxIndex];
    });

    document.addEventListener('keydown', (e) => {
        if (!lightbox || !lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft' && lightboxPrev) lightboxPrev.click();
        if (e.key === 'ArrowRight' && lightboxNext) lightboxNext.click();
    });

    // PROJECT CARDS LIGHTBOX
    const projectCards = document.querySelectorAll('.project-card');
    if (projectCards.length > 0) {
        const projectImgs = Array.from(projectCards).map(c => c.querySelector('img').src);
        projectCards.forEach((card, i) => {
            card.addEventListener('click', () => openLightbox(projectImgs, i));
        });
    }

    // GALLERY ITEMS LIGHTBOX
    const galleryItems = document.querySelectorAll('.gallery-item');
    if (galleryItems.length > 0) {
        const galleryImgs = Array.from(galleryItems).map(c => c.querySelector('img').src);
        galleryItems.forEach((item, i) => {
            item.addEventListener('click', () => openLightbox(galleryImgs, i));
        });
    }

    // SERVICE CARDS LIGHTBOX
    const serviceCards = document.querySelectorAll('.service-card');
    if (serviceCards.length > 0) {
        const serviceImgs = Array.from(serviceCards).map(c => c.querySelector('img').src);
        serviceCards.forEach((card, i) => {
            card.addEventListener('click', () => openLightbox(serviceImgs, i));
        });
    }

    // FORM HANDLING
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.textContent;
            btn.textContent = 'Thank you! We\'ll call you soon.';
            btn.style.background = '#2ecc71';
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = '';
                form.reset();
            }, 3000);
        });
    });
});
