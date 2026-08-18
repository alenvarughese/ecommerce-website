// ============================================================
// Pages — rendering + interactions for all cloned pages
// ============================================================

(function () {
  "use strict";

  /* ---------- SVG placeholder ---------- */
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

  function fmtINR(n) {
    return "₹" + n.toLocaleString("en-IN");
  }

  function starsHtml(rating) {
    var full = Math.round(rating);
    var s = "";
    for (var i = 0; i < 5; i++) s += i < full ? "★" : "☆";
    return s;
  }

  /* ---------- Render a collection product grid ---------- */
  window.renderCollectionGrid = function (containerId, products) {
    var grid = document.getElementById(containerId);
    if (!grid || !products) return;

    grid.innerHTML = products
      .map(function (p) {
        var off = Math.round((1 - p.price / p.compareAt) * 100);
        var isHot = (p.badge || "").toLowerCase().indexOf("hot") !== -1;
        var badgeClass = isHot ? "product-card__badge--hot" : "product-card__badge--bestseller";
        var imgSrc = (p.img && typeof p.img === 'object')
          ? p.img.real
          : (p.img || "../assets/product1.png");
        var slug = p.handle || p.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

        return (
          '<a href="../products/' + slug + '.html" class="product-card">' +
          '<div class="product-card__media">' +
          '<img src="' + imgSrc + '" onerror="this.src=\'../assets/product1.png\'" alt="' + p.title + '">' +
          (p.badge ? '<span class="product-card__badge ' + badgeClass + '">' + p.badge + "</span>" : "") +
          '<span class="product-card__hover-cta">VIEW PRODUCT</span>' +
          "</div>" +
          '<div class="product-card__body">' +
          '<div class="product-card__top-row">' +
          '<span class="product-card__vendor">' + p.vendor + "</span>" +
          '<div class="product-card__rating">' +
          '<span class="product-card__stars">' + starsHtml(p.rating) + "</span>" +
          '<span class="product-card__review-count">(' + p.reviews + ")</span>" +
          "</div></div>" +
          '<h3 class="product-card__title"><span>' + p.title + "</span></h3>" +
          '<div class="product-card__price-row">' +
          '<span class="product-card__discount-pill">-' + off + "%</span>" +
          '<div class="product-card__price-stack">' +
          '<span class="product-card__compare-price">' + fmtINR(p.compareAt) + ".00</span>" +
          '<span class="product-card__sale-price">' + fmtINR(p.price) + ".00</span>" +
          "</div></div>" +
          '<div class="product-card__emi-row">' +
          '<span class="product-card__emi-text">or ₹' + (p.emi || Math.round(p.price / 4)) + "/Month</span>" +
          '<a href="../collections/" class="product-card__emi-btn">Buy on EMI →</a>' +
          "</div>" +
          '<div class="product-card__shipping-row">' +
          '<span class="product-card__ships-from">Ships from 🇮🇳</span>' +
          '<span class="product-card__delivery-date">🕒 20 Aug - 25 Aug</span>' +
          "</div></div></a>"
        );
      })
      .join("");
  };

  /* ---------- Render subcategory chips ---------- */
  window.renderSubcats = function (containerId, subcats) {
    var el = document.getElementById(containerId);
    if (!el || !subcats) return;
    el.innerHTML = subcats
      .map(function (c) {
        return '<a href="#">' + c.title + " (" + c.count + ")</a>";
      })
      .join("");
  };

  /* ---------- Coupon copy ---------- */
  function initCoupons() {
    document.querySelectorAll(".coupon-card__code").forEach(function (el) {
      el.addEventListener("click", function () {
        var code = el.getAttribute("data-code");
        if (navigator.clipboard) {
          navigator.clipboard.writeText(code).then(function () {
            el.classList.add("copied");
            var orig = el.innerHTML;
            el.innerHTML = "✓ Copied!";
            setTimeout(function () {
              el.innerHTML = orig;
              el.classList.remove("copied");
            }, 1200);
          });
        } else {
          var input = document.createElement("input");
          input.value = code;
          document.body.appendChild(input);
          input.select();
          document.execCommand("copy");
          document.body.removeChild(input);
          el.innerHTML = "✓ Copied!";
          setTimeout(function () {
            el.innerHTML = '<span class="coupon-card__copy">Click to copy</span>';
          }, 1200);
        }
      });
    });
  }

  /* ---------- FAQ accordion ---------- */
  function initFaqAccordion() {
    document.querySelectorAll(".faq-accordion__q").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var item = btn.closest(".faq-accordion__item");
        if (!item) return;
        var wasOpen = item.classList.contains("open");
        // close all siblings
        item.parentElement.querySelectorAll(".faq-accordion__item").forEach(function (i) {
          i.classList.remove("open");
        });
        if (!wasOpen) item.classList.add("open");
      });
    });
  }

  /* ---------- FAQ tabs ---------- */
  function initFaqTabs() {
    var tabs = document.querySelectorAll(".faq-tab");
    if (!tabs.length) return;
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        tabs.forEach(function (t) { t.classList.remove("active"); });
        tab.classList.add("active");
        var category = tab.getAttribute("data-category");
        document.querySelectorAll(".faq-accordion__item").forEach(function (item) {
          var show = category === "all" || item.getAttribute("data-category") === category;
          item.style.display = show ? "" : "none";
        });
      });
    });
  }

  /* ---------- Product gallery ---------- */
  function initProductGallery() {
    var main = document.querySelector(".pdp-gallery__main img");
    var thumbs = document.querySelectorAll(".pdp-gallery__thumb");
    if (!main || !thumbs.length) return;
    thumbs.forEach(function (t) {
      t.addEventListener("click", function () {
        thumbs.forEach(function (x) { x.classList.remove("active"); });
        t.classList.add("active");
        var src = t.querySelector("img").src;
        main.src = src;
      });
    });
  }

  /* ---------- Product tabs ---------- */
  function initProductTabs() {
    var btns = document.querySelectorAll(".pdp-tabs__nav button");
    var panels = document.querySelectorAll(".pdp-tabs__panel");
    if (!btns.length) return;
    btns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        btns.forEach(function (b) { b.classList.remove("active"); });
        panels.forEach(function (p) { p.classList.remove("active"); });
        btn.classList.add("active");
        var target = document.getElementById(btn.getAttribute("data-tab"));
        if (target) target.classList.add("active");
      });
    });
  }

  /* ---------- Quantity stepper ---------- */
  function initQtyStepper() {
    document.querySelectorAll(".pdp-qty").forEach(function (wrap) {
      var input = wrap.querySelector("input");
      var minus = wrap.querySelector("[data-action='minus']");
      var plus = wrap.querySelector("[data-action='plus']");
      if (!input) return;
      if (minus)
        minus.addEventListener("click", function () {
          var v = parseInt(input.value || "1", 10);
          if (v > 1) input.value = v - 1;
        });
      if (plus)
        plus.addEventListener("click", function () {
          var v = parseInt(input.value || "1", 10);
          input.value = v + 1;
        });
    });
  }

  /* ---------- Boot ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    initCoupons();
    initFaqAccordion();
    initFaqTabs();
    initProductGallery();
    initProductTabs();
    initQtyStepper();
  });
})();
