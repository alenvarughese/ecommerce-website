/* ============================================================
   IMbesharam — PDP Interactive Functionality
   ============================================================ */

(function () {
  "use strict";

  function initPdpGallery() {
    var thumbs = document.querySelectorAll(".pdp-thumb");
    var mainImages = document.querySelectorAll(".pdp-main-img-box");
    var thumbsContainer = document.querySelector(".pdp-thumbs");
    var mainContainer = document.querySelector(".pdp-main-images");

    if (!thumbs.length || !mainImages.length || !mainContainer) return;

    var isClickScrolling = false;
    var clickTimeout;

    thumbs.forEach(function (thumb, idx) {
      thumb.addEventListener("click", function () {
        isClickScrolling = true;
        clearTimeout(clickTimeout);

        thumbs.forEach(function (t) { t.classList.remove("active"); });
        thumb.classList.add("active");

        if (mainImages[idx]) {
          mainContainer.scrollTo({
            top: mainImages[idx].offsetTop,
            behavior: "smooth"
          });
        }

        clickTimeout = setTimeout(function () {
          isClickScrolling = false;
        }, 800);
      });
    });

    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(function (entries) {
        if (isClickScrolling) return;

        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var idx = Array.prototype.indexOf.call(mainImages, entry.target);
            if (idx !== -1 && thumbs[idx]) {
              thumbs.forEach(function (t) { t.classList.remove("active"); });
              thumbs[idx].classList.add("active");
              if (thumbsContainer) {
                var thumbTop = thumbs[idx].offsetTop;
                var thumbHeight = thumbs[idx].offsetHeight;
                var containerScroll = thumbsContainer.scrollTop;
                var containerHeight = thumbsContainer.offsetHeight;

                if (thumbTop < containerScroll) {
                  thumbsContainer.scrollTo({ top: thumbTop - 10, behavior: "smooth" });
                } else if (thumbTop + thumbHeight > containerScroll + containerHeight) {
                  thumbsContainer.scrollTo({ top: thumbTop + thumbHeight - containerHeight + 10, behavior: "smooth" });
                }
              }
            }
          }
        });
      }, {
        root: mainContainer,
        threshold: 0.4
      });

      mainImages.forEach(function (imgBox) {
        observer.observe(imgBox);
      });
    }
  }

  function initPriceCalculator() {
    var basePriceEl = document.querySelector("[data-base-price]");
    var comparePriceEl = document.querySelector("[data-compare-price]");
    var liveSaleEl = document.getElementById("liveSalePrice");
    var liveCompareEl = document.getElementById("liveComparePrice");
    var qtyInput = document.getElementById("pdpQtyInput");
    var minusBtn = document.getElementById("pdpQtyMinus");
    var plusBtn = document.getElementById("pdpQtyPlus");
    var addonCheckboxes = document.querySelectorAll(".pdp-addon-checkbox");

    if (!basePriceEl) return;

    var basePrice = parseFloat(basePriceEl.getAttribute("data-base-price") || "2999");
    var comparePrice = parseFloat(comparePriceEl ? comparePriceEl.getAttribute("data-compare-price") || "7499" : "7499");

    function updateTotals() {
      var qty = parseInt(qtyInput ? qtyInput.value || "1" : "1", 10);
      if (qty < 1) qty = 1;

      var addonsTotal = 0;
      var addonsCompareTotal = 0;

      addonCheckboxes.forEach(function (cb) {
        if (cb.checked) {
          addonsTotal += parseFloat(cb.getAttribute("data-price") || "0");
          addonsCompareTotal += parseFloat(cb.getAttribute("data-compare") || "0");
          cb.closest(".pdp-addon-item").classList.add("selected");
        } else {
          cb.closest(".pdp-addon-item").classList.remove("selected");
        }
      });

      var totalSale = (basePrice * qty) + addonsTotal;
      var totalCompare = (comparePrice * qty) + addonsCompareTotal;

      if (liveSaleEl) liveSaleEl.textContent = "₹" + totalSale.toLocaleString("en-IN") + ".00";
      if (liveCompareEl) liveCompareEl.textContent = "₹" + totalCompare.toLocaleString("en-IN") + ".00";
    }

    if (minusBtn && qtyInput) {
      minusBtn.addEventListener("click", function () {
        var v = parseInt(qtyInput.value || "1", 10);
        if (v > 1) {
          qtyInput.value = v - 1;
          updateTotals();
        }
      });
    }

    if (plusBtn && qtyInput) {
      plusBtn.addEventListener("click", function () {
        var v = parseInt(qtyInput.value || "1", 10);
        qtyInput.value = v + 1;
        updateTotals();
      });
    }

    addonCheckboxes.forEach(function (cb) {
      cb.addEventListener("change", updateTotals);
      var row = cb.closest(".pdp-addon-item");
      if (row) {
        row.addEventListener("click", function (e) {
          if (e.target !== cb && !e.target.closest("a")) {
            cb.checked = !cb.checked;
            updateTotals();
          }
        });
      }
    });

    updateTotals();
  }

  function initWishlistToggle() {
    var btn = document.querySelector(".pdp-wishlist-btn");
    if (!btn) return;
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      btn.classList.toggle("active");
      if (btn.classList.contains("active")) {
        btn.innerHTML = "♥";
        btn.style.color = "#ea1969";
      } else {
        btn.innerHTML = "♡";
        btn.style.color = "#ea1969";
      }
    });
  }

  function initDescriptionToggle() {
    var readMore = document.querySelector(".pdp-read-more");
    var moreContent = document.querySelector(".pdp-more-desc");
    if (!readMore || !moreContent) return;

    readMore.addEventListener("click", function () {
      if (moreContent.style.display === "none" || !moreContent.style.display) {
        moreContent.style.display = "block";
        readMore.textContent = "READ LESS";
      } else {
        moreContent.style.display = "none";
        readMore.textContent = "READ MORE";
      }
    });
  }

  function initReviewsTabs() {
    var tabs = document.querySelectorAll(".pdp-reviews-tab");
    var reviewsGrid = document.getElementById("pdpReviewsGrid");
    var showMoreWrap = document.getElementById("pdpShowMoreWrap");
    var questionsList = document.getElementById("pdpQuestionsList");

    if (!tabs.length) return;
    tabs.forEach(function (tab, idx) {
      tab.addEventListener("click", function () {
        tabs.forEach(function (t) { t.classList.remove("active"); });
        tab.classList.add("active");

        if (idx === 0) {
          if (reviewsGrid) reviewsGrid.style.display = "grid";
          if (showMoreWrap) showMoreWrap.style.display = "block";
          if (questionsList) questionsList.style.display = "none";
        } else {
          if (reviewsGrid) reviewsGrid.style.display = "none";
          if (showMoreWrap) showMoreWrap.style.display = "none";
          if (questionsList) questionsList.style.display = "flex";
        }
      });
    });
  }

  function initShowMoreReviews() {
    var btn = document.getElementById("btnShowMoreReviews");
    var reviewsGrid = document.getElementById("pdpReviewsGrid");
    if (!btn || !reviewsGrid) return;

    btn.addEventListener("click", function () {
      var hiddenCards = reviewsGrid.querySelectorAll(".pdp-review-card.is-hidden");
      if (hiddenCards.length > 0) {
        // Reveal next 3 or all
        var countToReveal = Math.min(3, hiddenCards.length);
        for (var i = 0; i < countToReveal; i++) {
          hiddenCards[i].classList.remove("is-hidden");
        }
        if (hiddenCards.length <= countToReveal) {
          btn.textContent = "SHOW LESS ∧";
        }
      } else {
        // Collapse back to first 3
        var allCards = reviewsGrid.querySelectorAll(".pdp-review-card");
        allCards.forEach(function (card, i) {
          if (i >= 3) card.classList.add("is-hidden");
        });
        btn.textContent = "SHOW MORE ∨";
        reviewsGrid.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }

  function initReviewModals() {
    var reviewModal = document.getElementById("reviewModalOverlay");
    var questionModal = document.getElementById("questionModalOverlay");
    var btnWriteReview = document.getElementById("btnWriteReview");
    var btnAskQuestion = document.getElementById("btnAskQuestion");
    var closeReviewModal = document.getElementById("closeReviewModal");
    var closeQuestionModal = document.getElementById("closeQuestionModal");

    function openModal(modal) {
      if (!modal) return;
      modal.classList.add("is-active");
      document.body.style.overflow = "hidden";
      // Reset review modal to step 1
      var stepRating = document.getElementById("reviewStepRating");
      var reviewForm = document.getElementById("pdpReviewForm");
      if (stepRating && reviewForm) {
        stepRating.style.display = "block";
        reviewForm.style.display = "none";
      }
    }
    function closeModal(modal) {
      if (!modal) return;
      modal.classList.remove("is-active");
      document.body.style.overflow = "";
    }

    if (btnWriteReview) {
      btnWriteReview.addEventListener("click", function () { openModal(reviewModal); });
    }
    if (btnAskQuestion) {
      btnAskQuestion.addEventListener("click", function () { openModal(questionModal); });
    }
    if (closeReviewModal) {
      closeReviewModal.addEventListener("click", function () { closeModal(reviewModal); });
    }
    if (closeQuestionModal) {
      closeQuestionModal.addEventListener("click", function () { closeModal(questionModal); });
    }

    [reviewModal, questionModal].forEach(function (modal) {
      if (!modal) return;
      modal.addEventListener("click", function (e) {
        if (e.target === modal) closeModal(modal);
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeModal(reviewModal);
        closeModal(questionModal);
      }
    });

    // Star Picker in Review Modal (Matching 2nd Screenshot)
    var stars = document.querySelectorAll(".pdp-star-pick");
    var ratingInput = document.getElementById("reviewRatingInput");
    var stepRating = document.getElementById("reviewStepRating");
    var reviewForm = document.getElementById("pdpReviewForm");

    if (stars.length) {
      function renderStars(hoverVal) {
        stars.forEach(function (star) {
          var sVal = parseInt(star.getAttribute("data-val") || "0", 10);
          if (hoverVal && sVal <= hoverVal) {
            star.textContent = "★";
          } else {
            star.textContent = "☆";
          }
        });
      }

      stars.forEach(function (star) {
        star.addEventListener("mouseenter", function () {
          var sVal = parseInt(star.getAttribute("data-val") || "0", 10);
          renderStars(sVal);
        });

        star.addEventListener("mouseleave", function () {
          renderStars(0);
        });

        star.addEventListener("click", function () {
          var val = parseInt(star.getAttribute("data-val") || "5", 10);
          if (ratingInput) ratingInput.value = val;
          if (stepRating && reviewForm) {
            stepRating.style.display = "none";
            reviewForm.style.display = "block";
          }
        });
      });
    }

    // Review Form Submit
    if (reviewForm) {
      reviewForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var title = document.getElementById("reviewTitle").value.trim();
        var body = document.getElementById("reviewBody").value.trim();
        var name = document.getElementById("reviewerName").value.trim() || "Anonymous";
        var rating = parseInt(ratingInput ? ratingInput.value : "5", 10);

        var starStr = "";
        for (var i = 0; i < rating; i++) starStr += "★";

        var newCard = document.createElement("div");
        newCard.className = "pdp-review-card";
        newCard.innerHTML =
          '<div class="pdp-review-header">' +
            '<div><div class="pdp-reviewer-name">' + name + '</div><div class="pdp-review-date">Just now</div></div>' +
            '<div class="pdp-review-stars">' + starStr + '</div>' +
          '</div>' +
          '<h4 class="pdp-review-title">' + title + '</h4>' +
          '<p class="pdp-review-body">' + body + '</p>';

        var grid = document.getElementById("pdpReviewsGrid");
        if (grid) {
          grid.insertBefore(newCard, grid.firstChild);
        }

        reviewForm.innerHTML = '<div class="pdp-success-toast">✓ Thank you! Your review has been submitted.</div>';
        setTimeout(function () {
          closeModal(reviewModal);
        }, 1500);
      });
    }

    // Question Form Submit
    var questionForm = document.getElementById("pdpQuestionForm");
    if (questionForm) {
      questionForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var qText = document.getElementById("questionText").value.trim();
        var qName = document.getElementById("questionName").value.trim() || "Customer";

        var questionsList = document.getElementById("pdpQuestionsList");
        if (questionsList) {
          var newQ = document.createElement("div");
          newQ.className = "pdp-question-item";
          newQ.innerHTML =
            '<div class="pdp-question-q">' +
              '<span class="pdp-question-badge">Q</span>' +
              '<span>' + qText + ' <small style="color:rgba(255,255,255,0.4);font-size:11px;">(' + qName + ' - Just now)</small></span>' +
            '</div>' +
            '<div class="pdp-question-a">' +
              '<span class="pdp-question-badge" style="background:#b070db;">A</span>' +
              '<span>Thank you for asking! Our support team will answer this question shortly.</span>' +
            '</div>';
          questionsList.insertBefore(newQ, questionsList.firstChild);
        }

        // Switch to questions tab to show it
        var qTab = document.querySelectorAll(".pdp-reviews-tab")[1];
        if (qTab) qTab.click();

        questionForm.innerHTML = '<div class="pdp-success-toast">✓ Thank you! Your question has been submitted.</div>';
        setTimeout(function () {
          closeModal(questionModal);
        }, 1500);
      });
    }
  }

  function initStickyBar() {
    var bar = document.getElementById("pdpStickyBar");
    var buyBtn = document.getElementById("btnAddToCart");
    var stickyAddToCart = document.getElementById("stickyAddToCart");
    var footer = document.querySelector("footer") || document.querySelector(".footer-besharam") || document.querySelector(".site-footer");
    if (!bar || !buyBtn) return;

    if (stickyAddToCart) {
      stickyAddToCart.addEventListener("click", function () {
        buyBtn.click();
      });
    }

    function checkStickyVisibility() {
      var buyRect = buyBtn.getBoundingClientRect();
      var isPastBuyBtn = buyRect.bottom < 0;

      var isNearFooter = false;
      if (footer) {
        var footerRect = footer.getBoundingClientRect();
        if (footerRect.top <= window.innerHeight) {
          isNearFooter = true;
        }
      }

      if (isPastBuyBtn && !isNearFooter) {
        bar.classList.add("is-visible");
      } else {
        bar.classList.remove("is-visible");
      }
    }

    window.addEventListener("scroll", checkStickyVisibility, { passive: true });
    window.addEventListener("resize", checkStickyVisibility, { passive: true });
    checkStickyVisibility();
  }

  document.addEventListener("DOMContentLoaded", function () {
    initPdpGallery();
    initPriceCalculator();
    initWishlistToggle();
    initDescriptionToggle();
    initReviewsTabs();
    initShowMoreReviews();
    initReviewModals();
    initStickyBar();
  });
})();
