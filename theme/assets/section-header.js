/* Header: keeps aria-expanded on the desktop sub-menu buttons in step with what CSS shows (hover, focus, click) and closes a panel with Esc or a click elsewhere. The phone menu, search box and cart drawer are native popovers and need no script. Without this file the panels still open on hover and focus. */
(function () {
  var hover = window.matchMedia && matchMedia("(hover: hover)").matches;
  var items = document.querySelectorAll(".hd-item.has-sub");
  function set(btn, open) { btn.setAttribute("aria-expanded", open ? "true" : "false"); }
  Array.prototype.forEach.call(items, function (li) {
    var btn = li.querySelector(".hd-sub-toggle"), pointer = false;
    if (!btn) return;
    if (hover) {
      li.addEventListener("mouseenter", function () { set(btn, true); });
      li.addEventListener("mouseleave", function () { li.classList.remove("is-closed"); set(btn, li.contains(document.activeElement)); });
    }
    btn.addEventListener("pointerdown", function () { pointer = true; });
    li.addEventListener("focusin", function () { if (pointer) { pointer = false; return; } set(btn, true); });
    li.addEventListener("focusout", function (e) { if (!li.contains(e.relatedTarget)) { li.classList.remove("is-closed"); set(btn, false); } });
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") !== "true";
      li.classList.toggle("is-closed", !open);
      set(btn, open);
    });
    li.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && btn.getAttribute("aria-expanded") === "true") { li.classList.add("is-closed"); set(btn, false); btn.focus(); }
    });
  });
  document.addEventListener("click", function (e) {
    Array.prototype.forEach.call(items, function (li) {
      if (!li.contains(e.target)) { li.classList.remove("is-closed"); set(li.querySelector(".hd-sub-toggle"), false); }
    });
  });
})();
