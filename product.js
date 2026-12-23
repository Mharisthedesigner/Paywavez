// A native vertical scroll range drives the five product positions.
// Keep the static grid for reduced motion or if the content cannot fit.
(() => {
  const section = document.getElementById("product");
  const stage = section.querySelector(".product-stage");
  const track = stage.querySelector(".container");
  const cards = [...track.children];
  const steps = stage.querySelector(".product-steps");
  const reduced = matchMedia("(prefers-reduced-motion:reduce)");
  const mobile = matchMedia("(max-width: 600px)");
  const tablet = matchMedia("(max-width: 1024px)");
  const last = cards.length - 1;
  const clamp = (x) => Math.min(1, Math.max(0, x));
  let distance = 0,
    gap = 0,
    enabled = false,
    frame = 0,
    visible = true,
    current = -1;
  const buttons = cards.map((card, i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-label", card.querySelector("img").alt);
    button.onclick = () =>
      scrollTo({
        top:
          scrollY +
          section.getBoundingClientRect().top +
          distance * (0.06 + (0.88 * i) / last),
        behavior: "smooth",
      });
    steps.append(button);
    return button;
  });
  function paint() {
    frame = 0;
    if (!enabled) return;
    const progress =
      clamp((-section.getBoundingClientRect().top / distance - 0.06) / 0.88) *
      last;
    const start = Math.floor(progress);
    const t = clamp((progress - start - 0.12) / 0.76);
    const position = start + t * t * (3 - 2 * t);
    const active = Math.round(position);
    // Slide the whole window only after the active card reaches its center.
    const half = mobile.matches ? 0 : tablet.matches ? 0.5 : 1;
    const center =
      half === 0.5
        ? Math.min(last - half, position + half)
        : Math.min(last - half, Math.max(half, position));
    cards.forEach((card, i) => {
      const x = i - center,
        away = Math.min(Math.abs(x), 2);
      const focusDistance = Math.min(1, Math.abs(i - position));
      const angle = -Math.sign(x) * Math.min(away, 1) * 18 * focusDistance;
      card.style.transform =
        "translate3d(" +
        x * gap +
        "px," +
        focusDistance * 8 +
        "px," +
        -focusDistance * 34 +
        "px) rotateY(" +
        angle +
        "deg) scale(" +
        (1 - focusDistance * 0.075) +
        ")";
      card.style.opacity = String(
        (1 - focusDistance * 0.21) * clamp(1 + half - Math.abs(x)),
      );
      card.style.zIndex = String(10 - Math.round(away * 3));
      card.inert = Math.abs(x) > half + 0.01;
      if (current !== active) {
        if (i === active) buttons[i].setAttribute("aria-current", "step");
        else buttons[i].removeAttribute("aria-current");
      }
    });
    current = active;
  }
  function requestPaint() {
    if (visible && enabled && !frame) frame = requestAnimationFrame(paint);
  }
  function layout() {
    enabled = !reduced.matches;
    section.classList.toggle("sliding", enabled);
    if (enabled) {
      const css = getComputedStyle(stage);
      const needed =
        [...stage.children].reduce((sum, el) => sum + el.offsetHeight, 0) +
        parseFloat(css.rowGap) * 2 +
        parseFloat(css.paddingTop) +
        parseFloat(css.paddingBottom);
      enabled = needed <= stage.clientHeight + 2;
    }
    current = -1;
    if (!enabled) {
      section.classList.remove("sliding");
      cards.forEach((card) => {
        card.removeAttribute("style");
        card.inert = false;
      });
      return;
    }
    distance = section.offsetHeight - stage.offsetHeight;
    gap = track.offsetWidth * 1.05;
    paint();
  }
  new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      requestPaint();
    },
    { rootMargin: "100% 0px" },
  ).observe(section);
  window.addEventListener("scroll", requestPaint, { passive: true });
  window.addEventListener("resize", layout);
  reduced.addEventListener("change", layout);
  window.addEventListener("paywavex:hero-ready", requestPaint);
  document.fonts.ready.then(layout);
  layout();
})();
