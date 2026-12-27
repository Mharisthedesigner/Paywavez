(function () {
    const section = document.querySelector('.merchant-story');
    if (!section || typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

    gsap.registerPlugin(ScrollTrigger);
    const callouts = gsap.utils.toArray('.merchant-story__callout', section);
    const realCard = section.querySelector('.merchant-story__real-card');
    const screenCardBox = section.querySelector('.merchant-story__screen-cardbox');
    if (callouts.length !== 4 || !realCard || !screenCardBox) return;

    let initialized = false;
    function initMerchantStory() {
        if (initialized) return;
        initialized = true;

        const media = gsap.matchMedia();

        media.add('(prefers-reduced-motion: reduce)', () => {
            gsap.set(callouts, { autoAlpha: 1, x: 0, y: 0 });
            gsap.set(realCard, { autoAlpha: 1, y: 0 });
            gsap.set(screenCardBox, { autoAlpha: 1, scale: 1 });
        });

        media.add('(min-width: 761px) and (min-height: 541px) and (prefers-reduced-motion: no-preference)', () => {
            gsap.set(callouts, { autoAlpha: 0, y: 28 });
            gsap.set(realCard, { autoAlpha: 0, yPercent: 65, clipPath: 'inset(0 0 65% 0)', transformOrigin: '50% 0%' });
            gsap.set(screenCardBox, { autoAlpha: 0, scale: 0.35, transformOrigin: '50% 50%' });

            const timeline = gsap.timeline({
                scrollTrigger: {
                    trigger: section,
                    start: 'top top',
                    end: '+=3200',
                    pin: true,
                    pinSpacing: true,
                    scrub: 1,
                    anticipatePin: 1,
                    invalidateOnRefresh: true
                }
            });

            timeline.to({}, { duration: 0.25 });
            [callouts[0], callouts[2], callouts[1], callouts[3]].forEach((callout) => {
                timeline.to(callout, { autoAlpha: 1, y: 0, duration: 0.75, ease: 'none' });
                timeline.to({}, { duration: 0.22 });
            });
            timeline.to(realCard, { autoAlpha: 1, yPercent: 0, clipPath: 'inset(0 0 0% 0)', duration: 1.05, ease: 'none' });
            timeline.to({}, { duration: 0.18 });
            timeline.to(screenCardBox, { autoAlpha: 1, scale: 1, duration: 0.9, ease: 'none' });
            timeline.to({}, { duration: 0.65 });
        });

        media.add('(max-width: 760px) and (min-height: 541px) and (prefers-reduced-motion: no-preference)', () => {
            gsap.set(callouts, { autoAlpha: 0, y: 18 });
            gsap.set(realCard, { autoAlpha: 0, yPercent: 65, clipPath: 'inset(0 0 65% 0)', transformOrigin: '50% 0%' });
            gsap.set(screenCardBox, { autoAlpha: 0, scale: 0.35, transformOrigin: '50% 50%' });

            const timeline = gsap.timeline({
                scrollTrigger: {
                    trigger: section,
                    start: 'top top',
                    end: '+=2950',
                    pin: true,
                    pinSpacing: true,
                    scrub: 1,
                    anticipatePin: 1,
                    invalidateOnRefresh: true
                }
            });

            timeline.to({}, { duration: 0.2 });
            const sequence = [callouts[0], callouts[2], callouts[1], callouts[3]];
            sequence.forEach((callout, index) => {
                timeline.to(callout, { autoAlpha: 1, y: 0, duration: 0.65, ease: 'none' });
                timeline.to({}, { duration: 0.45 });
                if (index < sequence.length - 1) {
                    timeline.to(callout, { autoAlpha: 0, y: -12, duration: 0.35, ease: 'none' });
                }
            });
            timeline.to(realCard, { autoAlpha: 1, yPercent: 0, clipPath: 'inset(0 0 0% 0)', duration: 0.95, ease: 'none' });
            timeline.to({}, { duration: 0.18 });
            timeline.to(screenCardBox, { autoAlpha: 1, scale: 1, duration: 0.8, ease: 'none' });
            timeline.to({}, { duration: 0.6 });
        });

        ScrollTrigger.refresh();
    }

    window.addEventListener('paywavex:hero-ready', initMerchantStory, { once: true });
})();
