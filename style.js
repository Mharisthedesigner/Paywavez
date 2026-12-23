// Start as soon as the DOM and animation scripts are ready.
const preloader = document.getElementById("preloader");
document.addEventListener("DOMContentLoaded", () => {
    preloader.classList.add("loaded");
    preloader.addEventListener("transitionend", event => {
        if (event.target === preloader.querySelector(".box:last-child")) preloader.remove();
    });
    setTimeout(() => preloader.remove(), 550);
    startHeroEntrance();
}, {once:true});

gsap.registerPlugin(ScrollTrigger);

const hero = document.querySelector(".hero");
const machine = hero.querySelector(".heroimage img");
const leftContent = hero.querySelector(".left");
const rightContent = hero.querySelector(".right");
const header = document.querySelector(".header");


// =====================================
// INITIAL HERO STATE
// =====================================

gsap.set(header, {
    y: -100,
    opacity: 0
});

gsap.set(leftContent, {
    x: -150,
    opacity: 0
});

gsap.set(rightContent, {
    x: 150,
    opacity: 0
});

gsap.set(machine, {
    y: 200,
    scale: 1,
    opacity: 0,
    transformOrigin: "center center"
});

gsap.set(hero, {
    opacity: 1
});


// =====================================
// HERO ENTRANCE FUNCTION
// =====================================

function startHeroEntrance() {

    const entrance = gsap.timeline({
        defaults: {
            ease: "power3.out"
        },

        onComplete: () => {

            // Final clean state
            gsap.set(header, {
                y: 0,
                opacity: 1
            });

            gsap.set(leftContent, {
                x: 0,
                opacity: 1
            });

            gsap.set(rightContent, {
                x: 0,
                opacity: 1
            });

            gsap.set(machine, {
                y: 0,
                scale: 1,
                opacity: 1
            });

            // Start scroll animation
            createScrollAnimation();

            // Feature creates its own ScrollTrigger only AFTER Hero's pin exists.
            window.dispatchEvent(new Event("paywavex:hero-ready"));

            ScrollTrigger.refresh();
        }
    });


    // =================================
    // HEADER FROM TOP
    // =================================

    entrance.to(header, {
        y: 0,
        opacity: 1,
        duration: 0.8
    });


    // =================================
    // LEFT FROM LEFT
    // =================================

    entrance.to(leftContent, {
        x: 0,
        opacity: 1,
        duration: 1
    }, "-=0.4");


    // =================================
    // RIGHT FROM RIGHT
    // =================================

    entrance.to(rightContent, {
        x: 0,
        opacity: 1,
        duration: 1
    }, "-=0.8");


    // =================================
    // MACHINE FROM BOTTOM
    // =================================

    entrance.to(machine, {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 1.2,
        ease: "power3.out"
    }, "-=0.8");
}


// =====================================
// SCROLL ANIMATION
// =====================================

function createScrollAnimation() {
    // The next section comes into view behind the final machine fade.
    const next = document.getElementById('logosection');
    const up = document.querySelector('.back-top');
    function measure() {
        const overlap = innerWidth > 830 ? hero.offsetHeight : Math.min(innerHeight, hero.offsetHeight);
        next.style.marginTop = -overlap + 'px';
    }
    function syncArrow(trigger) {
        const shown = trigger.progress >= 1;
        up.classList.toggle('visible', shown);
        hero.inert = shown;
    }
    measure();
    ScrollTrigger.addEventListener('refreshInit', measure);


    ScrollTrigger.matchMedia({

        // ==============================
        // DESKTOP
        // ==============================

        "(min-width: 831px)": function () {

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: hero,
                    start: "top top",
                    end: "+=2800",
                    scrub: 0.35,
                    onUpdate: syncArrow,
                    onRefresh: syncArrow,
                    pin: true,
                    anticipatePin: 1
                }
            });

            // Machine slightly bigger
            tl.to(machine, {
                scale: 1.5,
                duration: 1.2,
                ease: "power2.out"
            });

            // Hide content
            tl.to([leftContent, rightContent], {
                opacity: 0,
                duration: 0.8,
                ease: "power2.inOut"
            });

            // Zoom
            tl.to(machine, {
                scale: 4,
                duration: 2,
                ease: "none"
            });

            // Fade machine
            tl.to(machine, {
                scale: 5,
                opacity: 0,
                duration: 0.8,
                ease: "power2.in"
            });

            // Finish both fades together, without another empty scroll interval.
            tl.to(hero, {
                autoAlpha: 0,
                duration: 0.42,
                ease: "power1.inOut"
            }, ">-0.42");
        },


        // ==============================
        // MOBILE
        // ==============================

        "(max-width: 830px)": function () {

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: hero,
                    start: "bottom bottom",
                    end: "+=1800",
                    scrub: 0.35,
                    onUpdate: syncArrow,
                    onRefresh: syncArrow,
                    pin: true,
                    anticipatePin: 1
                }
            });

            // Machine slightly bigger
            tl.to(machine, {
                scale: 1.4,
                duration: 1,
                ease: "power2.out"
            });

            // Hide content
            tl.to([leftContent, rightContent], {
                opacity: 0,
                duration: 0.7,
                ease: "power2.inOut"
            });

            // Zoom
            tl.to(machine, {
                scale: 3.5,
                duration: 2,
                ease: "none"
            });

            // Fade machine
            tl.to(machine, {
                scale: 4,
                opacity: 0,
                duration: 0.8,
                ease: "power2.in"
            });

            // Finish both fades together, without another empty scroll interval.
            tl.to(hero, {
                autoAlpha: 0,
                duration: 0.42,
                ease: "power1.inOut"
            }, ">-0.42");
        }
    });
}


// =====================================
// RESIZE
// =====================================

window.addEventListener("resize", () => {
    ScrollTrigger.refresh();
});

