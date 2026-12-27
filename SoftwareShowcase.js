(() => {
  const story = document.getElementById("software");
  const pin = story.querySelector(".software-pin");
  const deck = story.querySelector(".software-deck");
  const cards = [...deck.children];
  const reduce = matchMedia("(prefers-reduced-motion:reduce)");
  const clamp = (n) => Math.min(1, Math.max(n, 0));
  let frame = 0,
    active = true;
  function draw() {
    frame = 0;
    if (!story.classList.contains("stacking")) return;
    const bounds = story.getBoundingClientRect();
    const pos =
      clamp(-bounds.top / (bounds.height - pin.offsetHeight)) *
      (cards.length - 1);
    cards.forEach((card, i) => {
      // Hold each card still while reading, then slide the next one over it.
      const enter = i === 0 ? 1 : clamp((pos - i + 0.84) / 0.66);
      const leave = i === cards.length - 1 ? 0 : clamp((pos - i - 0.16) / 0.66);
      const ease = (n) => n * n * (3 - 2 * n);
      const shift = ease(leave);
      const offset = (1 - ease(enter)) * pin.offsetHeight;
      card.style.transform =
        "translate3d(0,calc(" +
        offset +
        "px + " +
        shift * 11 +
        "%),0) scale(" +
        (1 - 0.075 * shift) +
        ")";
      card.style.opacity = String(
        clamp(enter * 4) * (1 - 0.72 * shift) * (1 - clamp(pos - i - 1)),
      );
      card.inert = enter < 0.5 || leave >= 0.5;
    });
  }
  function requestDraw() {
    if (active && !frame) frame = requestAnimationFrame(draw);
  }
  function layout() {
    story.classList.toggle("stacking", !reduce.matches);
    if (!reduce.matches) {
      const style = getComputedStyle(pin);
      const needed =
        parseFloat(style.paddingTop) +
        parseFloat(style.paddingBottom) +
        parseFloat(style.rowGap) +
        pin.firstElementChild.offsetHeight +
        deck.offsetHeight;
      if (needed > pin.clientHeight + 1) story.classList.remove("stacking");
    }
    if (!story.classList.contains("stacking"))
      cards.forEach((c) => {
        c.inert = false;
        c.removeAttribute("style");
      });
    draw();
  }
  new IntersectionObserver(
    ([entry]) => {
      active = entry.isIntersecting;
      requestDraw();
    },
    { rootMargin: "100% 0px" },
  ).observe(story);
  addEventListener("scroll", requestDraw, { passive: true });
  addEventListener("resize", layout);
  reduce.addEventListener("change", layout);
  document.fonts.ready.then(layout);
  layout();
})();
