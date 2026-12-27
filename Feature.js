gsap.registerPlugin(ScrollTrigger);


/* =========================================================
   SELECT CARDS
========================================================= */

const cards = gsap.utils.toArray(".scroll-card");


/* =========================================================
   CHECK
========================================================= */

function initFeatureScroll() {
    if (cards.length < 5) return;
    // Hero's pin is already registered before this function runs.
    // MatchMedia keeps desktop's original animation separate from mobile.
    const mm = gsap.matchMedia();

    mm.add("(min-width: 701px) and (min-height: 541px)", () => {
    // Hero pin has already been registered, so Feature starts at its actual position.



    /* =====================================================
       INITIAL STATES
    ===================================================== */

    // BOX 1
    gsap.set(cards[0], {
        opacity: 1,
        scale: 1
    });


    // BOX 2
    gsap.set(cards[1], {
        opacity: 1,
        scale: 0.72
    });


    // BOX 3
    gsap.set(cards[2], {
        opacity: 0,
        scale: 0.72
    });


    // BOX 4
    gsap.set(cards[3], {
        opacity: 0,
        scale: 0.72
    });


    // BOX 5
    gsap.set(cards[4], {
        opacity: 0,
        scale: 0.72,
        xPercent: -50
    });


    /* =====================================================
       FEATURE TIMELINE
    ===================================================== */

    const timeline = gsap.timeline({

        scrollTrigger: {

            trigger: ".scroll-section",

            start: "top top",

            /*
                Total feature scroll distance
            */

            end: "+=4000",

            pin: true,

            scrub: 1,

            anticipatePin: 1,

            invalidateOnRefresh: true
        }
    });


    /* =====================================================
       BOX 1
    ===================================================== */

    timeline.to(cards[0], {

        scale: 1.25,

        opacity: 0,

        duration: 1.4,

        ease: "none"
    });


    /* =====================================================
       BOX 2
    ===================================================== */

    timeline.to(cards[1], {

        scale: 1,

        duration: 1,

        ease: "none"
    });


    timeline.to(cards[1], {

        scale: 1.25,

        opacity: 0,

        duration: 1.4,

        ease: "none"
    });


    /* =====================================================
       BOX 3
    ===================================================== */

    timeline.to(cards[2], {

        opacity: 1,

        scale: 1,

        duration: 1,

        ease: "none"
    });


    timeline.to(cards[2], {

        scale: 1.25,

        opacity: 0,

        duration: 1.4,

        ease: "none"
    });


    /* =====================================================
       BOX 4
    ===================================================== */

    timeline.to(cards[3], {

        opacity: 1,

        scale: 1,

        duration: 1,

        ease: "none"
    });


    timeline.to(cards[3], {

        scale: 1.25,

        opacity: 0,

        duration: 1.4,

        ease: "none"
    });


    /* =====================================================
       BOX 5
    ===================================================== */

    timeline.to(cards[4], {

        opacity: 1,

        scale: 1,

        xPercent: -50,

        duration: 1.5,

        ease: "none"
    });


    /* =====================================================
       HOLD LAST BOX
    ===================================================== */

    timeline.to({}, {

        duration: 0.8
    });

    });

    mm.add("(max-width: 700px) and (min-height: 541px)", () => {
        // On mobile show ONLY card 1 at the beginning; center every card.
        gsap.set(cards, {
            autoAlpha: 0,
            scale: 0.82,
            xPercent: -50
        });
        gsap.set(cards[0], {
            autoAlpha: 1,
            scale: 1,
            xPercent: -50
        });

        const mobileTimeline = gsap.timeline({
            scrollTrigger: {
                trigger: ".scroll-section",
                start: "top top",
                end: "+=3400",
                pin: true,
                scrub: 1,
                anticipatePin: 1,
                invalidateOnRefresh: true
            }
        });

        // Hold the first card briefly before scrolling to the next.
        mobileTimeline.to({}, { duration: 0.6 });

        for (let i = 0; i < cards.length - 1; i++) {
            // Completely hide the current card BEFORE showing the next.
            mobileTimeline.to(cards[i], {
                autoAlpha: 0,
                scale: 1.16,
                duration: 1,
                ease: "none"
            });

            mobileTimeline.to(cards[i + 1], {
                autoAlpha: 1,
                scale: 1,
                duration: 1,
                ease: "none"
            });

            mobileTimeline.to({}, { duration: 0.5 });
        }

        // Keep the fifth card visible at the end.
        mobileTimeline.to({}, { duration: 0.8 });
    });
}

// Do not register the Feature pin until the Hero entrance is finished.
window.addEventListener("paywavex:hero-ready", initFeatureScroll, { once: true });
