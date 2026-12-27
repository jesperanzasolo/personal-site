// The homepage comic (templates/index.html, drawings from bin/draw-comic).
//   - Each panel inks itself the first time it scrolls into view: its lines
//     draw on and its color prints in behind them (global.css, .is-inked).
//   - Panels marked .play react: hover with a mouse, or tap. The goal panel
//     is a real button, so a keyboard can take the shot too.
// Reduced motion: every panel is inked from the start and nothing moves.
(function () {
  var panels = Array.prototype.slice.call(document.querySelectorAll(".comic .panel"));
  if (!panels.length) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function ink(p) { p.classList.add("is-inked"); }
  if (reduce || typeof IntersectionObserver !== "function") {
    panels.forEach(ink);
  } else {
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { ink(e.target); seen.unobserve(e.target); }
      });
    }, { threshold: 0.2 });
    panels.forEach(function (p) { seen.observe(p); });
  }

  // Taps play a panel; a second tap plays it back. Links inside still work.
  Array.prototype.slice.call(document.querySelectorAll(".comic .play")).forEach(function (p) {
    function toggle() {
      var on = p.classList.toggle("is-playing");
      if (p.hasAttribute("aria-pressed")) p.setAttribute("aria-pressed", on ? "true" : "false");
    }
    p.addEventListener("click", function (e) {
      if (e.target.closest("a, button")) return;
      toggle();
    });
    p.addEventListener("keydown", function (e) {
      if (p.getAttribute("role") !== "button") return;
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); }
    });
  });
})();
