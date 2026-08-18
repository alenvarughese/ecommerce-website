// ============================================================
// IMbesharam homepage clone — interactions
// ============================================================

(function () {
  "use strict";

  /* ---------- Images ----------
     Images with data-real are hotlinked from the original site's
     CDN (that's what makes the clone visually identical). If the
     CDN blocks hotlinking, each one falls back to an SVG gradient
     placeholder so the layout never breaks. */
  function svgPlaceholder(label, from, to) {
    const svg =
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
    var localFallbacks = ["assets/product1.png", "assets/product2.png", "assets/product3.png", "assets/product4.png"];
    var fallbackIdx = 0;
    (root || document).querySelectorAll("img[data-real]").forEach(function (img) {
      const real = img.getAttribute("data-real");
      const label = img.getAttribute("data-label") || img.alt || "Image";
      const from = img.getAttribute("data-from") || "#3a0d24";
      const to = img.getAttribute("data-to") || "#EA1969";
      img.addEventListener("error", function onErr() {
        img.removeEventListener("error", onErr);
        var fallback = localFallbacks[(fallbackIdx++) % localFallbacks.length];
        img.src = fallback;
      });
      img.src = real;
      img.removeAttribute("data-real");
    });
  }

  /* ---------- Age gate ---------- */
  function initAgeGate() {
    const gate = document.getElementById("ageGate");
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

  /* ---------- Sticky header shadow ---------- */
  function initHeader() {
    const header = document.getElementById("header");
    if (!header) return;
    const onScroll = function () {
      header.style.boxShadow = window.scrollY > 8 ? "0 6px 20px rgba(0,0,0,0.35)" : "none";
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Mobile menu ---------- */
  function initMobileMenu() {
    const burger = document.getElementById("burgerBtn");
    const menu = document.getElementById("mobileMenu");
    const overlay = document.getElementById("mobileOverlay");
    const close = document.getElementById("mobileClose");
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

  /* ---------- Generic horizontal sliders ---------- */
  function initSliders() {
    document.querySelectorAll("[data-slider]").forEach(function (wrap) {
      const scrollEl = wrap.querySelector(".slider__viewport") || wrap.querySelector("[data-slider-track]");
      const track = wrap.querySelector("[data-slider-track]");
      const prev = wrap.querySelector("[data-slider-prev]");
      const next = wrap.querySelector("[data-slider-next]");
      if (!scrollEl || !track) return;

      function cardWidth() {
        const first = track.firstElementChild;
        if (!first) return 280;
        const gap = parseFloat(getComputedStyle(track).gap) || 18;
        return first.getBoundingClientRect().width + gap;
      }

      function maxScroll() {
        return Math.max(0, scrollEl.scrollWidth - scrollEl.clientWidth);
      }

      function updateArrows() {
        const max = maxScroll();
        const left = scrollEl.scrollLeft;
        if (prev) {
          prev.style.opacity = left <= 5 ? "0.35" : "1";
          prev.style.cursor = left <= 5 ? "default" : "pointer";
        }
        if (next) {
          next.style.opacity = left >= max - 5 ? "0.35" : "1";
          next.style.cursor = left >= max - 5 ? "default" : "pointer";
        }
      }

      function scrollByDir(dir) {
        const step = cardWidth() * 1.5;
        scrollEl.scrollBy({ left: step * dir, behavior: "smooth" });
      }

      if (prev) {
        prev.onclick = function (e) {
          e.preventDefault();
          scrollByDir(-1);
        };
      }
      if (next) {
        next.onclick = function (e) {
          e.preventDefault();
          scrollByDir(1);
        };
      }

      scrollEl.addEventListener("scroll", updateArrows, { passive: true });
      window.addEventListener("resize", updateArrows);
      setTimeout(updateArrows, 150);
    });
  }

  /* ---------- Story "Read more" toggle ---------- */
  function initStoryToggle() {
    document.querySelectorAll(".js-story-toggle").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const target = document.getElementById(btn.dataset.target);
        if (!target) return;
        const hidden = target.hidden;
        target.hidden = !hidden;
        btn.textContent = hidden ? "Read less" : "Read more";
      });
    });
  }

  /* ---------- Render Best Sellers ---------- */
  function renderProducts() {
    const grid = document.getElementById("bestSellers");
    if (!grid || typeof BEST_SELLERS === "undefined") return;

    grid.innerHTML = BEST_SELLERS.slice(0, 12).map(function (p) {
      const off = p.discount || Math.round((1 - p.price / p.compareAt) * 100);
      const isHot = (p.badge || "").toLowerCase().indexOf("hot") !== -1;
      const badgeClass = isHot
        ? "product-card__badge--hot"
        : "product-card__badge--bestseller";      var slug = p.handle || p.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

      return (
        '<div class="product-card" data-handle="' + slug + '">' +
          '<div class="product-card__media">' +
            '<img data-real="' + p.img.real + '" data-label="' + p.img.label + '" data-from="' + p.img.from + '" data-to="' + p.img.to + '" alt="' + p.title + '">' +
            (p.badge ? '<span class="product-card__badge ' + badgeClass + '">' + p.badge + '</span>' : '') +
            '<a href="products/' + slug + '.html" class="product-card__hover-cta">VIEW PRODUCT</a>' +
          '</div>' +
          '<div class="product-card__body">' +
            '<div class="product-card__top-row">' +
              '<span class="product-card__vendor">' + p.vendor + '</span>' +
              '<div class="product-card__rating">' +
                '<span class="product-card__stars">★★★★★</span>' +
                '<span class="product-card__review-count">' + p.reviews + '</span>' +
              '</div>' +
            '</div>' +
            '<h3 class="product-card__title"><a href="products/' + slug + '.html">' + p.title + '</a></h3>' +
            '<div class="product-card__price-row">' +
              '<span class="product-card__discount-pill">-' + off + '%</span>' +
              '<div class="product-card__price-stack">' +
                '<span class="product-card__compare-price">₹' + Number(p.compareAt).toLocaleString('en-IN') + '.00</span>' +
                '<span class="product-card__sale-price">₹' + Number(p.price).toLocaleString('en-IN') + '.00</span>' +
              '</div>' +
            '</div>' +
            '<div class="product-card__emi-row">' +
              '<span class="product-card__emi-text">or ₹' + (p.emi || "750") + '/Month</span>' +
              '<a href="collections/" class="product-card__emi-btn">Buy on EMI →</a>' +
            '</div>' +
            '<div class="product-card__shipping-row">' +
              '<span class="product-card__ships-from">Ships from 🇮🇳</span>' +
              '<span class="product-card__delivery-date">🕒 ' + (p.delivery || "20 Aug - 25 Aug") + '</span>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join("");

    initImages(grid);

    /* Make entire product card clickable */
    grid.querySelectorAll(".product-card").forEach(function (card) {
      card.style.cursor = "pointer";
      card.addEventListener("click", function (e) {
        /* Don't navigate if user clicked the EMI button */
        if (e.target.closest(".product-card__emi-btn")) return;
        var handle = card.getAttribute("data-handle");
        if (handle) window.location.href = "products/" + handle + ".html";
      });
    });
  }

  /* ---------- Render Reviews ---------- */
  function renderReviews() {
    var track = document.getElementById("reviewsTrack");
    if (!track || typeof REVIEWS === "undefined") return;

    track.innerHTML = REVIEWS.map(function (r) {
      return (
        '<div class="review-card">' +
        '  <p class="review-card__text">"' + r.text + '"</p>' +
        '  <div class="review-card__bottom">' +
        '    <div class="review-card__stars">' +
        '      <span class="review-star">★</span>' +
        '      <span class="review-star">★</span>' +
        '      <span class="review-star">★</span>' +
        '      <span class="review-star">★</span>' +
        '      <span class="review-star">★</span>' +
        '    </div>' +
        '    <div class="review-card__author">by ' + r.author + '</div>' +
        '  </div>' +
        '  <div class="review-card__rated">Rated 4.7 / 5 | 702 reviews</div>' +
        '</div>'
      );
    }).join("");
  }

  /* ---------- Hand scrollable Reviews Carousel ---------- */
  function initReviewsCarousel() {
    var slider = document.querySelector("[data-reviews-slider]");
    if (!slider) return;
    var track = slider.querySelector(".reviews-carousel__track");
    if (!track) return;

    // Arrow buttons
    var prevBtn = slider.querySelector("[data-reviews-prev]");
    var nextBtn = slider.querySelector("[data-reviews-next]");

    function getScrollStep() {
      var firstCard = track.querySelector(".review-card");
      return firstCard ? firstCard.offsetWidth + 20 : 360;
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        track.scrollBy({ left: -getScrollStep(), behavior: "smooth" });
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        track.scrollBy({ left: getScrollStep(), behavior: "smooth" });
      });
    }

    // Hand drag scrolling (Mouse & Touch)
    var isDown = false;
    var startX = 0;
    var scrollLeft = 0;

    track.addEventListener("mousedown", function (e) {
      isDown = true;
      startX = e.pageX - track.offsetLeft;
      scrollLeft = track.scrollLeft;
      track.classList.add("is-dragging");
    });

    window.addEventListener("mouseup", function () {
      if (isDown) {
        isDown = false;
        track.classList.remove("is-dragging");
      }
    });

    track.addEventListener("mouseleave", function () {
      if (isDown) {
        isDown = false;
        track.classList.remove("is-dragging");
      }
    });

    track.addEventListener("mousemove", function (e) {
      if (!isDown) return;
      e.preventDefault();
      var x = e.pageX - track.offsetLeft;
      var walk = (x - startX) * 1.6;
      track.scrollLeft = scrollLeft - walk;
    });

    // Touch support
    track.addEventListener("touchstart", function (e) {
      startX = e.touches[0].pageX - track.offsetLeft;
      scrollLeft = track.scrollLeft;
    }, { passive: true });

    track.addEventListener("touchmove", function (e) {
      var x = e.touches[0].pageX - track.offsetLeft;
      var walk = (x - startX) * 1.6;
      track.scrollLeft = scrollLeft - walk;
    }, { passive: true });
  }

  /* ---------- Hand scrollable Reels Carousel ---------- */
  function initReelsCarousel() {
    const slider = document.querySelector("[data-reels-slider]");
    if (!slider) return;

    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;
    let isDragging = false;

    slider.addEventListener("mousedown", function (e) {
      isDown = true;
      isDragging = false;
      slider.classList.add("is-dragging");
      startX = e.pageX - slider.offsetLeft;
      scrollLeft = slider.scrollLeft;
    });

    slider.addEventListener("mouseleave", function () {
      isDown = false;
      slider.classList.remove("is-dragging");
    });

    slider.addEventListener("mouseup", function () {
      isDown = false;
      slider.classList.remove("is-dragging");
    });

    slider.addEventListener("mousemove", function (e) {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - slider.offsetLeft;
      const walk = (x - startX) * 1.5;
      if (Math.abs(walk) > 4) {
        isDragging = true;
      }
      slider.scrollLeft = scrollLeft - walk;
    });

    // Prevent accidental clicks on products while dragging
    slider.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function (e) {
        if (isDragging) {
          e.preventDefault();
          e.stopPropagation();
        }
      });
    });

    // Play all videos muted
    slider.querySelectorAll("video").forEach(function (vid) {
      vid.muted = true;
      const playPromise = vid.play();
      if (playPromise !== undefined) {
        playPromise.catch(function () {
          // Autoplay handled
        });
      }
    });
  }

  /* ---------- Lead Capture Form & Validation Tooltip ---------- */
  function initLeadForm() {
    const form = document.getElementById("leadCaptureForm");
    if (!form) return;

    const inputs = form.querySelectorAll(".lead-input");

    inputs.forEach(function (input) {
      input.addEventListener("input", function () {
        const group = input.closest(".form-group");
        if (group && input.value.trim()) {
          group.classList.remove("has-error");
        }
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      let hasError = false;

      inputs.forEach(function (input) {
        const group = input.closest(".form-group");
        if (!group) return;
        if (!input.value.trim()) {
          group.classList.add("has-error");
          hasError = true;
        } else {
          group.classList.remove("has-error");
        }
      });

      if (!hasError) {
        const btn = form.querySelector(".lead-submit-btn");
        const success = form.querySelector(".lead-form-success");
        if (btn) btn.style.display = "none";
        if (success) success.style.display = "block";
      }
    });
  }

  /* ---------- Cart count demo ---------- */
  function initCart() {
    const cart = document.querySelector(".header__icon--cart");
    if (!cart) return;
    cart.addEventListener("click", function (e) {
      e.preventDefault();
      const count = cart.querySelector(".header__cart-count");
      count.textContent = parseInt(count.textContent || "0", 10) + 1;
    });
  }

  /* ---------- Render News ---------- */
  function renderNews() {
    var track = document.getElementById("newsTrack");
    if (!track || typeof NEWS_ITEMS === "undefined") return;

    track.innerHTML = NEWS_ITEMS.map(function (n) {
      return (
        '<div class="news-card">' +
        '  <div class="news-quote-svg">' +
        '    <svg width="40" height="30" viewBox="0 0 36 28" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '      <path d="M10.5 0C4.7 0 0 4.7 0 10.5C0 16.3 4.2 21.1 9.9 21.6C8.8 24.2 6.4 26 3.4 26.9L4.8 28C10.6 28 15.3 23.3 15.3 17.5V10.5C15.3 4.7 10.6 0 4.8 0H10.5ZM26.2 0C20.4 0 15.7 4.7 15.7 10.5C15.7 16.3 19.9 21.1 25.6 21.6C24.5 24.2 22.1 26 19.1 26.9L20.5 28C26.3 28 31 23.3 31 17.5V10.5C31 4.7 26.3 0 20.5 0H26.2Z" fill="url(#newsQuoteGrad)"/>' +
        '      <defs>' +
        '        <linearGradient id="newsQuoteGrad" x1="0" y1="0" x2="36" y2="28" gradientUnits="userSpaceOnUse">' +
        '          <stop stop-color="#b070db"/>' +
        '          <stop offset="1" stop-color="#f088a8"/>' +
        '        </linearGradient>' +
        '      </defs>' +
        '    </svg>' +
        '  </div>' +
        '  <h3 class="news-card__title">' + n.title + '</h3>' +
        '  <div class="news-card__brand">' + n.brandHtml + '</div>' +
        '  <div class="news-card__date">' + n.date + '</div>' +
        '</div>'
      );
    }).join("");
  }

  /* ---------- Hand scrollable News Carousel ---------- */
  function initNewsCarousel() {
    var slider = document.querySelector("[data-news-slider]");
    if (!slider) return;
    var track = slider.querySelector(".news-carousel__track");
    var dots = slider.querySelectorAll(".news-dot");
    if (!track) return;

    // Hand drag scrolling (Mouse & Touch)
    var isDown = false;
    var startX = 0;
    var scrollLeft = 0;

    track.addEventListener("mousedown", function (e) {
      isDown = true;
      startX = e.pageX - track.offsetLeft;
      scrollLeft = track.scrollLeft;
      track.classList.add("is-dragging");
    });

    window.addEventListener("mouseup", function () {
      if (isDown) {
        isDown = false;
        track.classList.remove("is-dragging");
      }
    });

    track.addEventListener("mouseleave", function () {
      if (isDown) {
        isDown = false;
        track.classList.remove("is-dragging");
      }
    });

    track.addEventListener("mousemove", function (e) {
      if (!isDown) return;
      e.preventDefault();
      var x = e.pageX - track.offsetLeft;
      var walk = (x - startX) * 1.6;
      track.scrollLeft = scrollLeft - walk;
    });

    // Touch support
    track.addEventListener("touchstart", function (e) {
      startX = e.touches[0].pageX - track.offsetLeft;
      scrollLeft = track.scrollLeft;
    }, { passive: true });

    track.addEventListener("touchmove", function (e) {
      var x = e.touches[0].pageX - track.offsetLeft;
      var walk = (x - startX) * 1.4;
      track.scrollLeft = scrollLeft - walk;
    }, { passive: true });

    // Update dots on scroll
    if (dots.length) {
      track.addEventListener("scroll", function () {
        var maxScroll = track.scrollWidth - track.clientWidth;
        if (maxScroll <= 0) return;
        var progress = track.scrollLeft / maxScroll;
        var activeIndex = Math.min(dots.length - 1, Math.round(progress * (dots.length - 1)));
        dots.forEach(function (d, idx) {
          d.classList.toggle("is-active", idx === activeIndex);
        });
      }, { passive: true });

      dots.forEach(function (d, idx) {
        d.addEventListener("click", function () {
          var maxScroll = track.scrollWidth - track.clientWidth;
          track.scrollTo({
            left: (maxScroll / (dots.length - 1)) * idx,
            behavior: "smooth"
          });
        });
      });
    }
  }

  /* ---------- Boot ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    initImages();
    initAgeGate();
    initHeader();
    initMobileMenu();
    renderProducts();
    renderReviews();
    initReviewsCarousel();
    renderNews();
    initNewsCarousel();
    initSliders();
    initReelsCarousel();
    initLeadForm();
    initStoryToggle();
    initCart();
  });
})();
