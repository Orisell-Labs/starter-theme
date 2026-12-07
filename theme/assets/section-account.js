/* Account pages: show/hide password buttons. Without JavaScript the buttons stay hidden and the field is a normal password box. */
(function () {
  Array.prototype.forEach.call(document.querySelectorAll("[data-pw-toggle]"), function (b) {
    var input = b.parentNode.querySelector("input");
    b.hidden = false;
    b.addEventListener("click", function () {
      var show = input.type === "password";
      input.type = show ? "text" : "password";
      var label = b.getAttribute(show ? "data-hide" : "data-show");
      b.setAttribute("aria-label", label);
      b.setAttribute("aria-pressed", show ? "true" : "false");
    });
  });
})();
