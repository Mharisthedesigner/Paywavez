/* =========================================================
   PAYWAVEZ — LAST TOUCH SCROLL ANIMATIONS
   - Merchant machine: slides up from below
   - Main section headings: slide down + fade in
   Existing Hero / Feature / Merchant / Pricing / Testimonial
   timelines are intentionally left untouched.
========================================================= */

(function () {
  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined")
    return;

  gsap.registerPlugin(ScrollTrigger);

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (reduceMotion) return;

  let initialized = false;

  function initLastTouchAnimations() {
    if (initialized) return;
    initialized = true;

    /* =====================================================
           2. MERCHANT MACHINE
           Enters from the bottom before the pinned story takes over.
        ===================================================== */
    const merchantSection = document.querySelector(".merchant-story");
    const merchantMachine = merchantSection
      ? merchantSection.querySelector(".merchant-story__device")
      : null;

    if (merchantSection && merchantMachine) {
      gsap.fromTo(
        merchantMachine,
        {
          autoAlpha: 0,
          y: 150,
        },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: merchantSection,
            start: "top 78%",
            once: true,
            invalidateOnRefresh: true,
          },
        },
      );
    }

    /* =====================================================
           3. MAIN SECTION HEADINGS
           Every main heading enters from the top with fade.
           Hero heading is excluded because it already has its own
           entrance animation.
        ===================================================== */
    const headingSelectors = [
      ".product-stage > .heading h1",
      ".scroll-section .scroll-heading",
      ".merchant-story__title",
      ".pricing-section__heading h1",
      ".testimonial-section__heading h1",
      ".final-cta__box h2",
    ];

    headingSelectors.forEach((selector) => {
      document.querySelectorAll(selector).forEach((heading) => {
        gsap.fromTo(
          heading,
          {
            autoAlpha: 0,
            y: -65,
          },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: heading,
              start: "top 88%",
              once: true,
              invalidateOnRefresh: true,
            },
          },
        );
      });
    });

    /* Footer column headings get the same treatment, lightly staggered. */
    const footerHeadings = gsap.utils.toArray(".site-footer__column h3");
    if (footerHeadings.length) {
      gsap.fromTo(
        footerHeadings,
        {
          autoAlpha: 0,
          y: -35,
        },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.09,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".site-footer__links-grid",
            start: "top 88%",
            once: true,
            invalidateOnRefresh: true,
          },
        },
      );
    }

    ScrollTrigger.refresh();
  }

  /*
       Existing project creates downstream pinned ScrollTriggers only after
       the Hero entrance. Register these animations after the same event so
       their positions are measured against the final page layout.
    */
  window.addEventListener("paywavex:hero-ready", initLastTouchAnimations, {
    once: true,
  });
})();
