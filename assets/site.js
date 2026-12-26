(function () {
  "use strict";

  /**
   * Walks the hero's enemies in on the defender, which shoots the nearest one in range at a steady pace.
   * @param {HTMLElement|null} field The hero's field; nothing happens when null.
   * @returns {void} Places every `.foe`, then keeps moving them unless reduced motion is asked for.
   */
  function initField(field) {
    if (!field) return;
    var svg = field.querySelector("svg");
    var bolt = field.querySelector(".bolt");
    var foes = Array.from(field.querySelectorAll(".foe"), function (el, i) {
      return { el: el, angle: i * 2.4, distance: 210 + (i * 137) % 620, speed: el.src.indexOf("runner") >= 0 ? 52 : 22 };
    });

    function place(foe) {
      var x = Math.cos(foe.angle) * foe.distance, y = Math.sin(foe.angle) * foe.distance;
      foe.el.style.transform = "translate(" + x + "px," + y + "px) rotate(" + (foe.angle * 180 / Math.PI - 90) + "deg)";
      foe.el.style.visibility = "visible";
    }

    function shoot(foe) {
      var scale = 760 / svg.clientWidth;
      bolt.setAttribute("x2", Math.cos(foe.angle) * foe.distance * scale);
      bolt.setAttribute("y2", Math.sin(foe.angle) * foe.distance * scale);
      foe.distance = 760 + Math.random() * 260;
      foe.angle = Math.random() * Math.PI * 2;
    }

    foes.forEach(place);
    if (!foes.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    var last = 0, nextShot = 900, flash = 0;
    function step(now) {
      var seconds = Math.min(0.05, (now - last) / 1000);
      last = now;
      foes.forEach(function (foe) { foe.distance -= foe.speed * seconds; });
      if (now > nextShot) {
        var nearest = foes.reduce(function (a, b) { return b.distance < a.distance ? b : a; });
        if (nearest.distance < 330) {
          shoot(nearest);
          flash = 1;
        }
        nextShot = now + 750;
      }
      foes.forEach(place);
      flash = Math.max(0, flash - seconds * 5);
      bolt.style.opacity = flash;
      requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /**
   * Highlights the table-of-contents link for the section currently being read.
   * @returns {void} Toggles `is-active` on the `.toc` links as the reader scrolls.
   */
  function initTocSpy() {
    var links = document.querySelectorAll(".toc a");
    if (!links.length || !("IntersectionObserver" in window)) return;
    var byId = {};
    links.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) { a.classList.remove("is-active"); });
        var link = byId[entry.target.id];
        if (link) link.classList.add("is-active");
      });
    }, { rootMargin: "-20% 0px -70% 0px" });

    document.querySelectorAll(".doc section[id]").forEach(function (s) { observer.observe(s); });
  }

  initField(document.querySelector(".field"));
  initTocSpy();
})();
