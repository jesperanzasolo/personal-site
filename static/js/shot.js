// The establishing shot (templates/partials/shot.html). While a mouse is over
// it, the eye moves a little and near towers shift more than far ones, so the
// city has depth. Each layer's --d says how near it stands; the motion itself
// is in global.css (.shot .layer). Touch and reduced motion leave it still.
(function () {
  var panel = document.querySelector(".shot-panel");
  if (!panel) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var x = 0, y = 0, frame = 0;
  function set() {
    frame = 0;
    panel.style.setProperty("--px", x.toFixed(3));
    panel.style.setProperty("--py", y.toFixed(3));
  }
  function queue() { if (!frame) frame = requestAnimationFrame(set); }
  panel.addEventListener("pointermove", function (e) {
    if (e.pointerType !== "mouse" || reduce.matches) return;
    var r = panel.getBoundingClientRect();
    // -1 to 1 across the panel, from its centre
    x = (e.clientX - r.left) / r.width * 2 - 1;
    y = (e.clientY - r.top) / r.height * 2 - 1;
    queue();
  }, { passive: true });
  // Leaving, the eye settles back to centre
  panel.addEventListener("pointerleave", function () { x = 0; y = 0; queue(); });
})();
