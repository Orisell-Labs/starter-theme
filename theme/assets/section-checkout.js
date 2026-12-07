/* Checkout: re-prices in place while the address is typed and when delivery or payment change, so the delivery
   choices and the exact total are there before "Place order" is pressed. Nothing is calculated here: the server
   sends the regions back (data-co-live) and this script swaps them in. Without JavaScript the "Update totals"
   button does the same with a page load. */
(function () {
  var form = document.querySelector("[data-checkout-form]");
  if (!form || !window.fetch || !window.DOMParser || !window.URLSearchParams) return;
  form.classList.add("is-js");
  // The form has buttons named "action", so form.action would be those buttons, not the address.
  var url = form.getAttribute("action");
  var timer = 0, seq = 0, busy = null, regions = ["alerts", "shipping", "payment", "summary"];
  var status = form.querySelector("[data-co-status]");
  var label = form.getAttribute("data-updated-label") || "";
  var shownInput = form.querySelector("input[name=shown_total]");

  function schedule(delay) {
    clearTimeout(timer);
    timer = setTimeout(run, delay);
  }

  function run() {
    clearTimeout(timer);
    timer = 0;
    var mine = ++seq;
    var body = new URLSearchParams(new FormData(form));
    body.set("action", "update");
    body.delete("code");
    form.setAttribute("aria-busy", "true");
    var done = fetch(url, { method: "POST", body: body, credentials: "same-origin", headers: { "X-Requested-With": "fetch" } })
      .then(function (r) { return r.text(); })
      .then(function (html) {
        if (mine !== seq) return;
        var doc = new DOMParser().parseFromString(html, "text/html");
        var shown = doc.querySelector("input[name=shown_total]");
        if (!shown) return; // not a checkout page (an error page): leave the form as it is
        var held = document.activeElement;
        var heldName = held && held.type === "radio" ? held.name : "", heldValue = heldName ? held.value : "";
        regions.forEach(function (name) {
          var cur = document.querySelector("[data-co-live=" + name + "]");
          var next = doc.querySelector("[data-co-live=" + name + "]");
          if (cur && next) cur.innerHTML = next.innerHTML;
        });
        if (heldName) {
          var again = form.querySelector('input[name="' + heldName + '"][value="' + heldValue.replace(/"/g, "") + '"]');
          if (again) again.focus();
        }
        shownInput.value = shown.value;
        var total = document.querySelector("[data-co-total]");
        if (status && total && label) status.textContent = label.replace("{total}", total.textContent.trim());
      })
      .catch(function () { /* the server checks the total again when the order is placed */ })
      .then(function () { if (mine === seq) { form.removeAttribute("aria-busy"); busy = null; } });
    busy = done;
    return done;
  }

  form.addEventListener("input", function (e) {
    if (e.target.id === "co-city") schedule(600);
  });
  form.addEventListener("change", function (e) {
    var t = e.target;
    if (t.id === "co-city" || t.name === "shipping_method_id" || t.name === "payment_method") schedule(50);
    else if (t.name === "country" || t.name === "postal_code" || t.name === "province") schedule(250);
  });

  form.addEventListener("submit", function (e) {
    var s = e.submitter;
    if (!s || !s.hasAttribute("data-co-place")) return;
    if (form.getAttribute("data-placing") === "1") { e.preventDefault(); return; }
    // A price update is waiting or on its way: finish it first, so the order goes with the total on screen.
    if (timer || busy) {
      e.preventDefault();
      var before = shownInput.value;
      s.setAttribute("aria-busy", "true");
      (timer ? run() : busy).then(function () {
        s.removeAttribute("aria-busy");
        if (shownInput.value === before) { if (form.requestSubmit) form.requestSubmit(s); return; }
        // The total changed: the buyer sees it before ordering.
        var total = document.querySelector("[data-co-total]");
        if (total) { total.classList.add("co-flash"); total.scrollIntoView({ block: "center", behavior: "smooth" }); }
      });
      return;
    }
    form.setAttribute("data-placing", "1");
    s.setAttribute("aria-busy", "true");
  });
  window.addEventListener("pageshow", function () { form.removeAttribute("data-placing"); });

  // An address the browser filled in or remembered is priced straight away.
  var city = form.querySelector("#co-city");
  if (city && city.value && !form.querySelector("input[name=shipping_method_id]")) run();
  if (document.getElementById("co-errors")) document.getElementById("co-errors").focus();
})();
