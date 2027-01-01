function easeInOutQuint(t) {
  return t < 0.5 ? 16 * t ** 5 : 1 - 16 * (1 - t) ** 5;
}

window.addEventListener("load", () => {
  const destination = document.getElementById("destination");
  if (!destination || location.hash || window.scrollY !== 0) return;

  const end = destination.getBoundingClientRect().top;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.scrollTo({ top: end, behavior: "instant" });
    return;
  }

  const controls = new AbortController();
  const start = performance.now();
  const duration = 6000;

  function frame(now) {
    if (controls.signal.aborted) return;
    const t = Math.max(0, Math.min(1, (now - start) / duration));
    // Native smooth scrolling would restart the animation on every frame.
    window.scrollTo({ top: end * easeInOutQuint(t), behavior: "instant" });
    if (t < 1) requestAnimationFrame(frame);
    else controls.abort();
  }

  for (const event of ["wheel", "touchstart", "pointerdown", "keydown", "hashchange", "pagehide"]) {
    window.addEventListener(event, () => controls.abort(), { signal: controls.signal });
  }
  requestAnimationFrame(frame);
});

function empty() {
  document.getElementById("btnText").textContent = "welcome";
}
