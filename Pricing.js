/* Created after Hero, Feature and MerchantStory establish their scroll positions. */
(function () {
    const section = document.querySelector('.pricing-section');
    if (!section || typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

    gsap.registerPlugin(ScrollTrigger);
    const left = section.querySelector('.pricing-plan--left');
    const right = section.querySelector('.pricing-plan--right');
    const center = section.querySelector('.pricing-plan--center');
    if (!left || !right || !center) return;

    let initialized = false;
    function initPricing() {
        if (initialized) return;
        initialized = true;

        // Respect reduced-motion preferences, without hiding any content.
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        // Set initial visibility only once the section's ScrollTrigger is ready.
        // xPercent avoids changing the layout width on narrow screens.
        gsap.set(left, { autoAlpha: 0, x: -85 });
        gsap.set(right, { autoAlpha: 0, x: 85 });
        gsap.set(center, { autoAlpha: 0, scale: 0.72, y: 45, transformOrigin: '50% 50%' });

        const timeline = gsap.timeline({
            scrollTrigger: {
                trigger: section,
                start: 'top 76%',
                once: true,
                invalidateOnRefresh: true
            }
        });

        timeline.to(left, {
            autoAlpha: 1, x: 0,
            duration: 1.05, ease: 'power3.out'
        });
        timeline.to(right, {
            autoAlpha: 1, x: 0,
            duration: 1.05, ease: 'power3.out'
        }, '<');
        timeline.to(center, {
            autoAlpha: 1, y: 0, scale: 1,
            duration: 1.05, ease: 'back.out(1.15)'
        }, '-=0.45');

        ScrollTrigger.refresh();
    }

    // Same event the working code uses to initialize downstream ScrollTriggers.
    // Pricing.js is loaded AFTER MerchantStory.js so it measures the final pin spacing.
    window.addEventListener('paywavex:hero-ready', initPricing, { once: true });
})();
