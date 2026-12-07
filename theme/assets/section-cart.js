/* Cart page: +/- steppers and automatic saving of quantity changes. Without JavaScript the quantity
   boxes still work and the visible "Update cart" button saves them. */
(function () {
  var form = document.querySelector("[data-cart-form]");
  if (!form) return;
  var timer, status = form.querySelector("[data-cart-status]");
  form.classList.add("is-js");
  function save() {
    clearTimeout(timer);
    timer = setTimeout(function () {
      if (status) status.textContent = form.querySelector(".cart-update").textContent;
      form.setAttribute("aria-busy", "true");
      form.requestSubmit ? form.requestSubmit() : form.submit();
    }, 600);
  }
  Array.prototype.forEach.call(form.querySelectorAll("[data-cart-qty]"), function (box) {
    var input = box.querySelector("input");
    Array.prototype.forEach.call(box.querySelectorAll("[data-step]"), function (b) {
      b.hidden = false;
      b.addEventListener("click", function () {
        var v = (parseInt(input.value, 10) || 0) + parseInt(b.getAttribute("data-step"), 10);
        input.value = Math.max(0, Math.min(999, v));
        save();
      });
    });
    input.addEventListener("change", save);
  });
})();
