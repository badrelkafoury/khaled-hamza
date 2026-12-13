/* Campaign site — interactions */
(function () {
  "use strict";

  /* Mobile nav */
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  if (toggle && header) {
    toggle.addEventListener("click", function () {
      var open = header.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    header.querySelectorAll(".nav a").forEach(function (a) {
      a.addEventListener("click", function () {
        header.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* Reveal on scroll */
  var revealables = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealables.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    revealables.forEach(function (el) { io.observe(el); });
  } else {
    revealables.forEach(function (el) { el.classList.add("in"); });
  }

  /* Expand long posts */
  document.querySelectorAll(".post-more").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var text = document.getElementById(btn.getAttribute("data-target"));
      if (!text) return;
      var clamped = text.classList.toggle("is-clamped");
      btn.textContent = clamped ? "اقرأ المنشور كامل" : "اختصار المنشور";
      if (!clamped) {
        text.scrollIntoView({ block: "start", behavior: "smooth" });
      }
    });
  });

  /* Lightbox */
  var box = document.querySelector(".lightbox");
  var boxImg = box ? box.querySelector("img") : null;
  var closeBtn = box ? box.querySelector(".lightbox-close") : null;

  function closeBox() {
    if (!box) return;
    box.classList.remove("open");
    if (boxImg) boxImg.removeAttribute("src");
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".gallery button").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var img = btn.querySelector("img");
      if (!img || !box || !boxImg) return;
      boxImg.src = img.getAttribute("data-full") || img.src;
      boxImg.alt = img.alt;
      box.classList.add("open");
      document.body.style.overflow = "hidden";
    });
  });

  if (box) {
    box.addEventListener("click", function (e) {
      if (e.target === box) closeBox();
    });
  }
  if (closeBtn) closeBtn.addEventListener("click", closeBox);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeBox();
  });
})();
