/* Orisell starter: slideshow and banner-video behaviour (blocks/slideshow.html, blocks/banner.html, sections/hero.html).
   The markup works without this file: the slides are a scroll-snap strip (swipe, wheel, keyboard) and a video banner shows
   its poster. This script adds: previous/next buttons, dots, optional autoplay with a pause button, slide labels for screen
   readers, and playing the background video. Texts come from data-l-* attributes the template fills with the `t` filter.
   Autoplay never runs in the editor, with prefers-reduced-motion, while hovered or focused, off screen or in a hidden tab. */
(function () {
  "use strict";
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var editing = !!document.querySelector('meta[name="' + 'gc' + '-editing"]');
  var all = function (sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); };
  var fmt = function (s, n, total) { return (s || "").replace("{n}", n).replace("{total}", total); };

  all("[data-ss]", function (root) {
    var track = root.querySelector("[data-ss-track]");
    var slides = Array.prototype.slice.call(track.children);
    var total = slides.length, per = parseInt(root.getAttribute("data-per"), 10) || 1;
    if (total < 2) return;
    var last = Math.max(0, total - per), cur = 0, timer, hold = false, off = false, visible = true;
    var secs = editing || reduce ? 0 : parseFloat(root.getAttribute("data-autoplay")) || 0;
    var rtl = getComputedStyle(root).direction === "rtl";
    var dots = root.querySelector("[data-ss-dots]"), pause = root.querySelector("[data-ss-pause]");
    var seen = [], dotEls = [];

    slides.forEach(function (s, i) {
      s.setAttribute("role", "group");
      s.setAttribute("aria-roledescription", "slide");
      s.setAttribute("aria-label", fmt(root.getAttribute("data-l-slide"), i + 1, total));
      if (dots && per === 1) {
        var d = document.createElement("button");
        d.type = "button";
        d.className = "ss-dot";
        d.setAttribute("aria-label", fmt(root.getAttribute("data-l-dot"), i + 1, total));
        d.addEventListener("click", function () { go(i); });
        dots.appendChild(d);
        dotEls.push(d);
      }
    });

    function go(i) {
      var dx = slides[i].getBoundingClientRect().left - track.getBoundingClientRect().left;
      track.scrollBy({ left: dx, behavior: reduce ? "auto" : "smooth" });
      cur = i;
      sync();
    }
    function step(dir) { go(dir > 0 ? (cur >= last ? 0 : cur + 1) : (cur <= 0 ? last : cur - 1)); }
    function sync() {
      dotEls.forEach(function (d, i) { d.setAttribute("aria-current", i === cur ? "true" : "false"); });
      if (per === 1 && !editing) slides.forEach(function (s, i) { s.inert = i !== cur; });
      play();
    }
    function play() {
      clearTimeout(timer);
      var running = secs && !hold && !off && visible && !document.hidden;
      track.setAttribute("aria-live", running ? "off" : "polite");
      if (running) timer = setTimeout(function () { step(1); }, secs * 1000);
    }

    if ("IntersectionObserver" in window) {
      /* Which slide is in view (swipe, wheel and buttons all end up here). */
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { seen[slides.indexOf(e.target)] = e.isIntersecting; });
        var first = seen.indexOf(true);
        if (first > -1 && first !== cur) { cur = first; sync(); }
      }, { root: track, threshold: 0.6 });
      slides.forEach(function (s) { io.observe(s); });
      new IntersectionObserver(function (es) { visible = es[0].isIntersecting; play(); }).observe(root);
    }

    root.querySelector("[data-ss-prev]") && root.querySelector("[data-ss-prev]").addEventListener("click", function () { step(-1); });
    root.querySelector("[data-ss-next]") && root.querySelector("[data-ss-next]").addEventListener("click", function () { step(1); });
    track.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); step((e.key === "ArrowRight") !== rtl ? 1 : -1); }
    });
    if (pause) {
      pause.hidden = !secs;
      pause.addEventListener("click", function () {
        off = !off;
        root.classList.toggle("is-paused", off);
        pause.setAttribute("aria-label", pause.getAttribute(off ? "data-l-play" : "data-l-pause"));
        play();
      });
    }
    root.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") { hold = true; play(); } });
    root.addEventListener("pointerleave", function () { hold = false; play(); });
    root.addEventListener("focusin", function () { hold = true; play(); });
    root.addEventListener("focusout", function () { hold = false; play(); });
    document.addEventListener("visibilitychange", play);
    root.classList.add("is-ready");
    sync();
  });

  /* Background video: start it unless the visitor prefers reduced motion, and offer a pause button. */
  all("[data-bn-video]", function (box) {
    var v = box.querySelector("video"), b = box.querySelector("[data-bn-pause]");
    if (!v) return;
    if (!reduce) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    if (!b) return;
    b.hidden = reduce;
    b.addEventListener("click", function () {
      if (v.paused) v.play(); else v.pause();
      box.classList.toggle("is-paused", v.paused);
      b.setAttribute("aria-label", b.getAttribute(v.paused ? "data-l-play" : "data-l-pause"));
    });
  });
})();
