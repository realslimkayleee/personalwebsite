document.addEventListener('DOMContentLoaded', () => {
    // === 1. Dynamic Dates ===
    const dateElement = document.getElementById('live-date');
    const yearElement = document.getElementById('current-year');
    
    const now = new Date();
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    if (dateElement) {
        dateElement.textContent = now.toLocaleDateString('en-US', options).toUpperCase();
    }
    if (yearElement) {
        yearElement.textContent = now.getFullYear();
    }

    // === 2. Typewriter Effect ===
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const typewriterEl = document.getElementById('typewriter-headline');
    
    if (typewriterEl) {
        const textToType = typewriterEl.getAttribute('data-text');
        
        if (prefersReducedMotion) {
            typewriterEl.textContent = textToType;
        } else {
            let i = 0;
            typewriterEl.textContent = ''; // clear initially
            const typeWriter = () => {
                if (i < textToType.length) {
                    typewriterEl.textContent += textToType.charAt(i);
                    i++;
                    setTimeout(typeWriter, 50); // typing speed
                }
            };
            // Start typing slightly after load
            setTimeout(typeWriter, 500);
        }
    }

    // === 3. Carousel Logic ===
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    let currentSlide = 0;
    const slideCount = slides.length;
    let autoPlayInterval;

    const goToSlide = (n) => {
        slides[currentSlide].classList.remove('active');
        dots[currentSlide].classList.remove('active');
        currentSlide = (n + slideCount) % slideCount;
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    };

    const nextSlide = () => goToSlide(currentSlide + 1);
    const prevSlide = () => goToSlide(currentSlide - 1);

    if (slideCount > 0) {
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                prevSlide();
                resetAutoPlay();
            });
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                nextSlide();
                resetAutoPlay();
            });
        }

        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                goToSlide(index);
                resetAutoPlay();
            });
        });

        // Swipe support for mobile
        let touchStartX = 0;
        let touchEndX = 0;
        const track = document.querySelector('.carousel-track');
        
        if (track) {
            track.addEventListener('touchstart', e => {
                touchStartX = e.changedTouches[0].screenX;
            }, { passive: true });
            
            track.addEventListener('touchend', e => {
                touchEndX = e.changedTouches[0].screenX;
                handleSwipe();
                resetAutoPlay();
            }, { passive: true });
        }

        const handleSwipe = () => {
            const threshold = 50;
            if (touchEndX < touchStartX - threshold) nextSlide();
            if (touchEndX > touchStartX + threshold) prevSlide();
        };

        // Autoplay logic
        const startAutoPlay = () => {
            if (!prefersReducedMotion) {
                autoPlayInterval = setInterval(nextSlide, 5000);
            }
        };

        const resetAutoPlay = () => {
            clearInterval(autoPlayInterval);
            startAutoPlay();
        };

        startAutoPlay();
    }

    // === 4. Scroll Animations (Intersection Observer) ===
    if (!prefersReducedMotion) {
        // Normal fade in
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.15
        };

        const sectionObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        document.querySelectorAll('.fade-in-section').forEach(section => {
            sectionObserver.observe(section);
        });

        // Staggered cards
        const staggerCards = document.querySelectorAll('.fade-in-stagger');
        const staggerObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // find index for stagger delay
                    const index = Array.from(staggerCards).indexOf(entry.target);
                    setTimeout(() => {
                        entry.target.classList.add('is-visible');
                    }, index * 200); // 200ms stagger between cards
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        staggerCards.forEach(card => {
            staggerObserver.observe(card);
        });
    }
});
