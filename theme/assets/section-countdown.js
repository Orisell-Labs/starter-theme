/* Orisell starter: countdown timer (sections/countdown.html and blocks/countdown.html).
   Markup contract: a [data-countdown] element with data-end (an ISO date with a time zone offset, which the template writes with the date filter so the
   moment is the same for every visitor), a [data-countdown-grid] with four [data-unit="d|h|m|s"] numbers and an optional
   [data-countdown-expired] message. Without JavaScript the end date printed next to the grid stays readable. The grid is hidden from
   screen readers (a number changing every second would be noise); the written end date is the accessible version.
   The timer stops by itself when the time is up and does not run while the tab is hidden. */
(function () {
  "use strict";
  Array.prototype.forEach.call(document.querySelectorAll("[data-countdown]"), function (root) {
    var raw = (root.getAttribute("data-end") || "").replace(/([+-]\d\d)(\d\d)$/, "$1:$2");
    var end = Date.parse(raw);
    var grid = root.querySelector("[data-countdown-grid]");
    var expired = root.querySelector("[data-countdown-expired]");
    if (isNaN(end) || !grid) return;
    function pad(n) { return n < 10 ? "0" + n : String(n); }
    function put(u, v) { grid.querySelector('[data-unit="' + u + '"]').textContent = v; }
    function tick() {
      var left = Math.floor((end - Date.now()) / 1000);
      if (left <= 0) {
        grid.hidden = true;
        if (expired) expired.hidden = false;
        return false;
      }
      put("d", String(Math.floor(left / 86400)));
      put("h", pad(Math.floor((left % 86400) / 3600)));
      put("m", pad(Math.floor((left % 3600) / 60)));
      put("s", pad(left % 60));
      return true;
    }
    if (tick()) {
      var timer = setInterval(function () { if (document.hidden) return; if (!tick()) clearInterval(timer); }, 1000);
      document.addEventListener("visibilitychange", function () { if (!document.hidden) tick(); });
    }
  });
})();
