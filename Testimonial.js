
(function () {
    const section = document.querySelector(".testimonial-section");
    const sliderEl = document.querySelector(".testimonial-slider");
    if (!section || !sliderEl || typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;

    gsap.registerPlugin(ScrollTrigger);

    const wrapper = sliderEl.querySelector(".swiper-wrapper");
    const button = section.querySelector(".testimonial-section__google-link");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let swiperInstance = null;

    function prepareLoopSlides() {
        if (!wrapper || wrapper.dataset.loopReady === "true") return;
        const originalSlides = Array.from(wrapper.children);
        originalSlides.forEach((slide) => {
            const clone = slide.cloneNode(true);
            clone.setAttribute("aria-hidden", "true");
            wrapper.appendChild(clone);
        });
        wrapper.dataset.loopReady = "true";
    }

    prepareLoopSlides();

    const cards = gsap.utils.toArray(".testimonial-card", section);

    function initSwiper() {
        if (typeof Swiper === "undefined") return;

        if (swiperInstance) {
            swiperInstance.destroy(true, true);
            swiperInstance = null;
        }

        swiperInstance = new Swiper(sliderEl, {
            slidesPerView: 1,
            spaceBetween: 16,
            speed: 900,
            loop: true,
            grabCursor: true,
            allowTouchMove: true,
            autoplay: {
                delay: 2600,
                disableOnInteraction: false,
                pauseOnMouseEnter: true
            },
            pagination: {
                el: ".testimonial-pagination",
                clickable: true
            },
            breakpoints: {
                540: {
                    slidesPerView: 1,
                    spaceBetween: 18
                },
                761: {
                    slidesPerView: 2,
                    spaceBetween: 18
                },
                1100: {
                    slidesPerView: 3,
                    spaceBetween: 24
                }
            }
        });
    }

    initSwiper();

    if (reducedMotion) {
        gsap.set(cards, { autoAlpha: 1, y: 0 });
        if (button) gsap.set(button, { autoAlpha: 1, y: 0 });
        return;
    }

    gsap.set(cards, {
        autoAlpha: 0,
        y: 55
    });

    if (button) {
        gsap.set(button, {
            autoAlpha: 0,
            y: 24
        });
    }

    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: section,
            start: "top 72%",
            once: true
        }
    });

    tl.to(cards, {
        autoAlpha: 1,
        y: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out"
    });

    if (button) {
        tl.to(button, {
            autoAlpha: 1,
            y: 0,
            duration: 0.55,
            ease: "power2.out"
        }, "-=0.2");
    }
})();
