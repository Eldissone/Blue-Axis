document.addEventListener('DOMContentLoaded', () => {
    // 1. Intersection Observer for Reveals
    // 1. Intersection Observer for Reveals
    
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -10% 0px', // trigger when 10% from bottom
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-revealed');
                // Optional: Stop observing after it's revealed once
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    window.observeScrollElements = () => {
        const revealElements = document.querySelectorAll('.reveal-up:not(.is-revealed), .reveal-stagger-parent:not(.is-revealed), .reveal-text:not(.is-revealed)');
        revealElements.forEach(el => observer.observe(el));
    };

    window.observeScrollElements();

    // 2. Scroll Progress Bar
    const progressContainer = document.createElement('div');
    progressContainer.className = 'scroll-progress-container';
    
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress-bar';
    
    progressContainer.appendChild(progressBar);
    document.body.appendChild(progressContainer);

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    }, { passive: true });
});

/* Movimento 3D: tilt dos cartões e parallax do hero (só com rato e sem "reduzir movimento"). */
(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!fine.matches || calm.matches) return;

    const CARDS = '.solution-card';
    let current = null, raf = 0;

    const reset = (el) => { el.classList.remove('is-tilting'); el.style.removeProperty('--rx'); el.style.removeProperty('--ry'); };

    document.addEventListener('pointermove', (e) => {
        const card = e.target.closest ? e.target.closest(CARDS) : null;
        if (current && current !== card) { reset(current); current = null; }
        const pai = card && card.closest('.reveal-stagger-parent');
        if (card && (!pai || pai.classList.contains('is-revealed'))) {
            card.classList.add('tilt-3d');
            current = card;
            const x = e.clientX, y = e.clientY;
            cancelAnimationFrame(raf);
            raf = requestAnimationFrame(() => {
                const r = card.getBoundingClientRect();
                const px = (x - r.left) / r.width - 0.5, py = (y - r.top) / r.height - 0.5;
                card.classList.add('is-tilting');
                card.style.setProperty('--ry', (px * 4).toFixed(2) + 'deg');
                card.style.setProperty('--rx', (-py * 4).toFixed(2) + 'deg');
            });
        }

        const hero = document.querySelector('.hero-carousel');
        if (hero) {
            const r = hero.getBoundingClientRect();
            if (e.clientY >= r.top && e.clientY <= r.bottom) {
                const px = (e.clientX / window.innerWidth - 0.5) * 2, py = (e.clientY - r.top) / r.height - 0.5;
                hero.querySelectorAll('.hero-slide').forEach((s) => { s.style.setProperty('--hx', (-px * 14).toFixed(1) + 'px'); s.style.setProperty('--hy', (-py * 10).toFixed(1) + 'px'); });
                const arc = hero.querySelector('.hero-decoration-arc');
                if (arc) { arc.style.setProperty('--hax', (px * 22).toFixed(1) + 'px'); arc.style.setProperty('--hay', (py * 16).toFixed(1) + 'px'); }
            }
        }
    }, { passive: true });

    document.addEventListener('pointerleave', () => { if (current) { reset(current); current = null; } }, true);
})();
