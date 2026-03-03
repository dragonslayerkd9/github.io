// ReSpace - Scroll-triggered animations

document.addEventListener('DOMContentLoaded', function() {
    const selectors = [
        '.animate-fade-up',
        '.animate-fade-left',
        '.animate-fade-right',
        '.animate-scale',
        '.animate-on-scroll'
    ];

    const animatedElements = document.querySelectorAll(selectors.join(', '));

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                const el = entry.target;
                if (el.classList.contains('animate-visible')) return;
                const delay = el.getAttribute('data-delay') || 0;
                setTimeout(function() {
                    el.classList.add('animate-visible');
                    const statNum = el.querySelector ? el.querySelector('.stat-number') : null;
                    if (statNum && statNum.getAttribute('data-count') && !statNum.getAttribute('data-animated')) {
                        statNum.setAttribute('data-animated', 'true');
                        animateNumber(statNum, parseInt(statNum.getAttribute('data-count'), 10));
                    }
                }, parseInt(delay, 10));
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -30px 0px'
    });

    animatedElements.forEach(function(el) {
        observer.observe(el);
    });

    function animateNumber(el, target) {
        const duration = 1500;
        const start = 0;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(start + (target - start) * eased);
            el.textContent = current;
            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                el.textContent = target;
            }
        }
        requestAnimationFrame(update);
    }
});
