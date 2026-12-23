(() => {
  const form = document.querySelector("#calculator form");
  const { sales, rate, processor, count, mix, fees } = form.elements;
  const result = form.querySelector("output");
  const toggle = document.querySelector("#full-toggle");
  const fields = document.querySelector("#full-fields");
  const dollars = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  });
  function reset() {
    result.value = "";
    sales.setCustomValidity("");
    rate.required = fields.hidden || !fees.value;
  }
  form.oninput = reset;
  toggle.onclick = () => {
    fields.hidden = !fields.hidden;
    toggle.setAttribute("aria-expanded", String(!fields.hidden));
    for (const field of fields.querySelectorAll("input"))
      field.disabled = fields.hidden;
    reset();
    if (!fields.hidden) count.focus();
  };
  // Square Free US rates: https://squareup.com/help/us/en/article/5068-what-are-square-s-fees
  processor.onchange = () => {
    rate.value = processor.value;
    fees.value = "";
    reset();
  };
  rate.oninput = () => {
    processor.value = "";
    fees.value = "";
  };
  fees.oninput = () => {
    if (fees.value) {
      processor.value = "";
      rate.value = "";
    }
  };
  form.onsubmit = (event) => {
    event.preventDefault();
    const raw = sales.value.trim().replace(/^\$/, "");
    const volume = Number(raw.replaceAll(",", ""));
    if (
      !/^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,2})?$/.test(raw) ||
      !Number.isFinite(volume) ||
      volume <= 0
    ) {
      sales.setCustomValidity("Enter a monthly volume greater than zero.");
      sales.reportValidity();
      return;
    }
    const n = fields.hidden ? 0 : Number(count.value);
    const fixed = Number(processor.selectedOptions[0].dataset.fixed || 0);
    const statement = !fields.hidden && fees.value !== "";
    const current = statement
      ? Number(fees.value)
      : (volume * Number(rate.value)) / 100 + n * fixed;
    const fmt = (v) => dollars.format(v);
    const lines = [
      "Current monthly cost: " +
        fmt(current) +
        " (" +
        ((current / volume) * 100).toFixed(2) +
        "%).",
    ];
    if (fixed && !n)
      lines.push(
        "Excludes " +
          fmt(fixed) +
          " per transaction. Add your transaction count in Full Calculator to include it.",
      );
    const flat = volume * 0.025 + n * 0.15;
    lines.push(
      "PayWavez flat rate: " +
        fmt(flat) +
        (n ? "" : " + $0.15 per transaction") +
        ".",
    );
    if (n)
      lines.push(
        "Monthly difference: " +
          fmt(Math.abs(current - flat)) +
          (flat > current ? " more." : flat < current ? " less." : "."),
      );
    lines.push(
      "Dual pricing: " +
        fmt(volume * 0.035) +
        " built into the card price at 3.5%.",
    );
    lines.push(
      !fields.hidden && mix.value !== ""
        ? "Credit surcharge: " +
            fmt(((volume * Number(mix.value)) / 100) * 0.03) +
            " on eligible credit sales."
        : "Credit surcharge: 3% on eligible credit sales only. Enter your card mix in Full Calculator for the amount.",
    );
    result.value = lines.join("\n");
  };
  if (window.ResizeObserver) {
    const observer = new ResizeObserver(() => window.ScrollTrigger?.refresh());
    observer.observe(form);
  }
})();

// Animate the phone and copy independently as the funding section enters view.
(() => {
  const section = document.querySelector("#capital");
  const media = gsap.matchMedia();
  media.add("(prefers-reduced-motion: no-preference)", () => {
    gsap
      .timeline({
        scrollTrigger: { trigger: section, start: "top 82%", once: true },
        defaults: { ease: "power3.out", duration: 1 },
      })
      .from(
        section.querySelector("img"),
        {
          yPercent: 29,
          scale: 0.62,
          opacity: 0,
          transformOrigin: "center bottom",
          duration: 1.3,
        },
        0,
      )
      .from(
        section.querySelectorAll("h2,p:last-of-type"),
        { x: -70, opacity: 0, stagger: 0.12 },
        0.13,
      )
      .from(
        section.querySelectorAll("small,p:first-of-type,a"),
        { x: 70, opacity: 0, stagger: 0.1 },
        0.21,
      );
  });
})();
