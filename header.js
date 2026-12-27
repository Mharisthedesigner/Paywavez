(() => {
  const dialog = document.querySelector("#navigation");
  const toggle = document.querySelector("#menu");
  const links = [...dialog.querySelectorAll('nav a[href^="#"]')];

  function openMenu() {
    const current = links
      .filter(
        (link) =>
          link.hash !== "#alpha" &&
          (link.hash !== "#compliance" || location.hash === "#compliance"),
      )
      .map((link) => ({
        link,
        y: document.querySelector(link.hash).getBoundingClientRect().top,
      }))
      .filter((item) => item.y <= innerHeight * 0.32)
      .sort((a, b) => b.y - a.y)[0];
    for (const link of links) {
      if (current?.link === link) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
    dialog.showModal();
    dialog.scrollTop = 0;
    toggle.setAttribute("aria-expanded", "true");
  }
  toggle.addEventListener("click", openMenu);
  document
    .querySelector("#close")
    .addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () =>
    toggle.setAttribute("aria-expanded", "false"),
  );
  dialog.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!link) return;
    // The placeholder becomes a regular link as soon as its href is set.
    if (link.getAttribute("href") === "#") {
      event.preventDefault();
      return;
    }
    dialog.close();
    if (link.hasAttribute("data-alpha")) {
      event.preventDefault();
      const story = document.getElementById("software");
      if (story.classList.contains("stacking")) {
        const end =
          story.offsetHeight -
          story.querySelector(".software-pin").offsetHeight;
        scrollTo({
          top: scrollY + story.getBoundingClientRect().top + end,
          behavior: "smooth",
        });
      } else
        document.getElementById("alpha").scrollIntoView({ block: "center" });
    }
  });

  document.querySelector(".hero .topheading button").onclick = () =>
    document.querySelector("#apply-now").scrollIntoView();
})();
