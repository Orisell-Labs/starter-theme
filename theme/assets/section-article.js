/* Article page: reading progress bar and a "copy link" button (shown only when the browser can copy). */
(function () {
  var bar = document.querySelector("[data-art-progress]");
  var body = document.querySelector("[data-art-body]");
  var ticking = false;
  if (bar && body) {
    var update = function () {
      var r = body.getBoundingClientRect();
      var total = r.height - window.innerHeight * 0.5;
      var done = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
      bar.style.transform = "scaleX(" + done + ")";
      ticking = false;
    };
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }
  var copy = document.querySelector("[data-art-copy]");
  var status = document.querySelector("[data-art-status]");
  if (copy && navigator.clipboard) {
    copy.hidden = false;
    copy.addEventListener("click", function () {
      navigator.clipboard.writeText(copy.getAttribute("data-url")).then(function () {
        if (status) status.textContent = copy.getAttribute("data-done");
      });
    });
  }
})();
