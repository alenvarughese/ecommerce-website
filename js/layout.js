// ============================================================
// Shared layout — fetches header/footer partials and injects
// them into <div id="site-header"> / <div id="site-footer">.
// Also re-initializes images, mega menu, and age gate after
// the partials are loaded.
// ============================================================

(function () {
  "use strict";

  /* ---------- Determine path prefix for partials ---------- */
  var depth = (document.body.dataset.partialDepth || "1") | 0;
  var prefix = "";
  for (var i = 0; i < depth; i++) prefix += "../";

  /* ---------- SVG placeholder (copied from main.js) ---------- */
  function svgPlaceholder(label, from, to) {
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="' + from + '"/>' +
      '<stop offset="100%" stop-color="' + to + '"/>' +
      "</linearGradient></defs>" +
      '<rect width="600" height="600" fill="url(#g)"/>' +
      '<circle cx="300" cy="270" r="110" fill="rgba(255,255,255,0.10)"/>' +
      '<circle cx="300" cy="270" r="70" fill="rgba(255,255,255,0.12)"/>' +
      '<text x="300" y="480" text-anchor="middle" font-family="Quicksand, Arial, sans-serif" font-size="34" font-weight="700" fill="rgba(255,255,255,0.9)">' +
      label +
      "</text></svg>";
    return "data:image/svg+xml," + encodeURIComponent(svg);
  }

  function initImages(root) {
    var localFallbacks = [prefix + "assets/product1.png", prefix + "assets/product2.png", prefix + "assets/product3.png", prefix + "assets/product4.png"];
    var fallbackIdx = 0;
    (root || document).querySelectorAll("img[data-real]").forEach(function (img) {
      var real = img.getAttribute("data-real");
      var label = img.getAttribute("data-label") || img.alt || "Image";
      var from = img.getAttribute("data-from") || "#3a0d24";
      var to = img.getAttribute("data-to") || "#EA1969";
      function onErr() {
        img.removeEventListener("error", onErr);
        var fallback = localFallbacks[(fallbackIdx++) % localFallbacks.length];
        img.src = fallback;
      }
      img.addEventListener("error", onErr);
      img.src = real;
      img.removeAttribute("data-real");
    });
  }

  /* ---------- Mega menu hover ---------- */
  function initMegaMenu(root) {
    (root || document).querySelectorAll(".list-menu__item.is-megamenu").forEach(function (item) {
      var link = item.querySelector(".header__menu-item--top");
      var dropdown = item.querySelector(".list-menu-dropdown");
      if (!link || !dropdown) return;
      var timer;

      item.addEventListener("mouseenter", function () {
        clearTimeout(timer);
        dropdown.classList.remove("hidden");
      });
      item.addEventListener("mouseleave", function () {
        timer = setTimeout(function () { dropdown.classList.add("hidden"); }, 180);
      });
    });
  }

  /* ---------- Mobile menu ---------- */
  function initMobileMenu() {
    var burger = document.getElementById("burgerBtn");
    var menu = document.getElementById("mobileMenu");
    var overlay = document.getElementById("mobileOverlay");
    var close = document.getElementById("mobileClose");
    if (!burger || !menu) return;

    function setOpen(open) {
      menu.classList.toggle("is-open", open);
      if (overlay) overlay.classList.toggle("is-open", open);
      document.body.style.overflow = open ? "hidden" : "";
    }
    burger.addEventListener("click", function () { setOpen(true); });
    if (close) close.addEventListener("click", function () { setOpen(false); });
    if (overlay) overlay.addEventListener("click", function () { setOpen(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setOpen(false);
    });
  }

  /* ---------- Sticky header shadow ---------- */
  function initHeader() {
    var header = document.getElementById("header");
    if (!header) return;
    function onScroll() {
      header.style.boxShadow = window.scrollY > 8 ? "0 6px 20px rgba(0,0,0,0.35)" : "none";
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Age gate ---------- */
  function initAgeGate() {
    var gate = document.getElementById("ageGate");
    if (!gate) return;
    document.getElementById("ageConfirm").addEventListener("click", function () {
      gate.classList.add("is-hidden");
      setTimeout(function () { gate.style.display = "none"; }, 350);
      try { sessionStorage.setItem("imbesharam-age", "1"); } catch (e) {}
    });
    document.getElementById("ageLeave").addEventListener("click", function () {
      window.location.href = "https://www.google.com";
    });
  }

  /* ---------- Cart count ---------- */
  function initCart() {
    var cart = document.querySelector(".header__icon--cart");
    if (!cart) return;
    cart.addEventListener("click", function (e) {
      e.preventDefault();
      var count = cart.querySelector(".header__cart-count");
      count.textContent = parseInt(count.textContent || "0", 10) + 1;
    });
  }

  /* ---------- Fetch & inject partials ---------- */
  function loadPartial(containerId, url) {
    var container = document.getElementById(containerId);
    if (!container) return Promise.resolve();
    return fetch(url)
      .then(function (r) {
        if (!r.ok) throw new Error(r.status);
        return r.text();
      })
      .then(function (html) {
        if (prefix && prefix !== "./") {
          html = html.replace(/src="assets\/footer\.png"/g, 'src="' + prefix + 'assets/footer.png"');
          html = html.replace(/src="footer\.png"/g, 'src="' + prefix + 'assets/footer.png"');
          html = html.replace(/href="pages\//g, 'href="' + prefix + 'pages/');
          html = html.replace(/href="collections\//g, 'href="' + prefix + 'collections/');
          html = html.replace(/href="products\//g, 'href="' + prefix + 'products/');
          html = html.replace(/href="index\.html"/g, 'href="' + prefix + 'index.html"');
        }
        container.innerHTML = html;
        return container;
      })
      .catch(function () {
        container.style.display = "none";
      });
  }

  /* ---------- Boot ---------- */
  function boot() {
    var headerUrl = prefix + "partials/header.html";
    var footerUrl = prefix + "partials/footer.html";

    Promise.all([
      loadPartial("site-header", headerUrl),
      loadPartial("site-footer", footerUrl),
    ]).then(function () {
      initImages();
      initAgeGate();
      initHeader();
      initMobileMenu();
      initMegaMenu();
      initCart();
      /* Dispatch event so page-specific JS can run */
      document.dispatchEvent(new Event("layout:ready"));
    });
  }

  document.addEventListener("DOMContentLoaded", boot);
})();
