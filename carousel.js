document.querySelectorAll('[data-carousel]').forEach((carousel) => {
    const hero = carousel.closest('.hero');
    const slides = [...carousel.querySelectorAll('[data-carousel-slide]')];
    const controls = hero.querySelector('.hero__carousel');
    const dots = [...controls.querySelectorAll('[data-carousel-dot]')];
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let activeIndex = slides.findIndex((slide) => slide.classList.contains('is-active'));
    let timer;

    const showSlide = (index) => {
        activeIndex = (index + slides.length) % slides.length;
        slides.forEach((slide, slideIndex) => {
            const isActive = slideIndex === activeIndex;
            slide.classList.toggle('is-active', isActive);
            slide.setAttribute('aria-hidden', String(!isActive));
        });
        dots.forEach((dot, dotIndex) => {
            const isActive = dotIndex === activeIndex;
            dot.classList.toggle('is-active', isActive);
            dot.setAttribute('aria-pressed', String(isActive));
        });
    };

    const stopAutoplay = () => window.clearInterval(timer);
    const startAutoplay = () => {
        stopAutoplay();
        if (slides.length > 1 && !reducedMotion.matches && !document.hidden) {
            timer = window.setInterval(() => showSlide(activeIndex + 1), 6500);
        }
    };

    controls.querySelector('[data-carousel-prev]').addEventListener('click', () => {
        showSlide(activeIndex - 1);
        startAutoplay();
    });
    controls.querySelector('[data-carousel-next]').addEventListener('click', () => {
        showSlide(activeIndex + 1);
        startAutoplay();
    });
    dots.forEach((dot) => {
        dot.addEventListener('click', () => {
            showSlide(Number(dot.dataset.carouselDot));
            startAutoplay();
        });
    });
    hero.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowLeft') showSlide(activeIndex - 1);
        if (event.key === 'ArrowRight') showSlide(activeIndex + 1);
    });
    hero.addEventListener('mouseenter', stopAutoplay);
    hero.addEventListener('mouseleave', startAutoplay);
    hero.addEventListener('focusin', stopAutoplay);
    hero.addEventListener('focusout', (event) => {
        if (!hero.contains(event.relatedTarget)) startAutoplay();
    });
    document.addEventListener('visibilitychange', startAutoplay);
    reducedMotion.addEventListener('change', startAutoplay);

    showSlide(activeIndex < 0 ? 0 : activeIndex);
    startAutoplay();
});