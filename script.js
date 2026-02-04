$(document).ready(function() {
    // 1. Smooth Scroll for Navigation Links
    $('.cms-content-root .nav-link, .cms-content-root .btn-action').on('click', function(e) {
        if (this.hash !== "") {
            e.preventDefault();
            var hash = this.hash;
            $('html, body').animate({
                scrollTop: $(hash).offset().top - 80 // Adjust for fixed header height
            }, 800);

            // Close mobile menu if open
            $('.cms-content-root .nav-menu').removeClass('active');
        }
    });

    // 2. Mobile Menu Toggle
    $('.cms-content-root .mobile-menu-btn').on('click', function() {
        $('.cms-content-root .nav-menu').toggleClass('active');

        // Toggle Icon
        var icon = $(this).find('.material-symbols-outlined');
        if ($('.cms-content-root .nav-menu').hasClass('active')) {
            icon.text('close');
        } else {
            icon.text('menu');
        }
    });

    // 3. Reveal on Scroll (Intersection Observer)
    var revealCallback = function(entries, observer) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                $(entry.target).addClass('visible');
                observer.unobserve(entry.target);
            }
        });
    };

    var revealObserver = new IntersectionObserver(revealCallback, {
        threshold: 0.15
    });

    $('.cms-content-root .reveal').each(function() {
        revealObserver.observe(this);
    });
});
