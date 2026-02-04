(function() {
    'use strict';

    function initCMSContent() {
        const root = document.querySelector('.cms-content-root');
        if (!root) return;

        // 1. Mobile Menu Toggle
        const navToggle = root.querySelector('.nav-toggle');
        const navMenu = root.querySelector('.nav-menu');
        if (navToggle && navMenu) {
            navToggle.addEventListener('click', function(e) {
                e.stopPropagation();
                navMenu.classList.toggle('active');
                const icon = navToggle.querySelector('.material-symbols-outlined');
                if (icon) {
                    icon.textContent = navMenu.classList.contains('active') ? 'close' : 'menu';
                }
            });

            // Close menu when clicking outside
            document.addEventListener('click', function(e) {
                if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
                    navMenu.classList.remove('active');
                    const icon = navToggle.querySelector('.material-symbols-outlined');
                    if (icon) icon.textContent = 'menu';
                }
            });

            // Close menu when clicking a link
            navMenu.querySelectorAll('.nav-link').forEach(link => {
                link.addEventListener('click', () => {
                    navMenu.classList.remove('active');
                    const icon = navToggle.querySelector('.material-symbols-outlined');
                    if (icon) icon.textContent = 'menu';
                });
            });
        }

        // 2. Smooth Scroll for Anchor Links
        root.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href === '#') return;

                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // 3. Scroll Reveal Animations (Intersection Observer)
        const revealElements = root.querySelectorAll('.reveal');
        if ('IntersectionObserver' in window) {
            const revealObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        // revealObserver.unobserve(entry.target); // Optional: keep animating if desired
                    }
                });
            }, {
                threshold: 0.15,
                rootMargin: '0px 0px -50px 0px'
            });

            revealElements.forEach(el => revealObserver.observe(el));
        } else {
            // Fallback for older browsers
            revealElements.forEach(el => el.classList.add('visible'));
        }
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initCMSContent);
    } else {
        initCMSContent();
    }
})();
