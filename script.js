/* ─── Vanguard Applications — Site Script ─────────────────── */

(function () {
    'use strict';

    // ── Sticky nav shadow on scroll ────────────────────────────
    const nav = document.getElementById('nav');
    const onScroll = () => {
        nav.classList.toggle('scrolled', window.scrollY > 20);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // ── Procedural star field ──────────────────────────────────
    const starsContainer = document.getElementById('stars');
    if (starsContainer) {
        const COUNT = 90;
        const frag = document.createDocumentFragment();
        for (let i = 0; i < COUNT; i++) {
            const s = document.createElement('div');
            s.className = 'star';
            const size = Math.random() * 2.2 + 0.6; // 0.6–2.8px
            const dur  = (Math.random() * 4 + 2).toFixed(1) + 's';
            const del  = (Math.random() * 6).toFixed(2) + 's';
            const peak = (Math.random() * 0.55 + 0.15).toFixed(2);
            s.style.cssText = `
                width:${size}px;
                height:${size}px;
                top:${Math.random() * 100}%;
                left:${Math.random() * 100}%;
                --d:${dur};
                --delay:${del};
                --peak:${peak};
            `;
            frag.appendChild(s);
        }
        starsContainer.appendChild(frag);
    }

    // ── Smooth nav link active highlight ──────────────────────
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => {
                    link.style.color = link.getAttribute('href') === '#' + entry.target.id
                        ? 'var(--text-primary)'
                        : '';
                });
            }
        });
    }, { rootMargin: '-40% 0px -55% 0px' });

    sections.forEach(sec => observer.observe(sec));

    // ── Fade-in on scroll (Intersection Observer) ──────────────
    // Mark body so CSS can apply the hidden initial state safely.
    // Without JS, elements remain fully visible (no inline styles).
    document.body.classList.add('js-enhanced');

    const revealEls = document.querySelectorAll('.game-card, .about-stat, .contact-pill');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('revealed');
                }, i * 80);
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealEls.forEach(el => revealObserver.observe(el));
})();
