/**
 * IMbesharam - Collections Page JavaScript
 * Handles sidebar filter toggles, grid view switcher (2/3/4 cols),
 * price slider, sorting, and SEO accordion read more.
 */

(function () {
  'use strict';

  function initFilterToggles() {
    var headers = document.querySelectorAll('.filter-group__header');
    headers.forEach(function (header) {
      header.addEventListener('click', function () {
        var group = header.closest('.filter-group');
        var body = group ? group.querySelector('.filter-group__body') : null;
        var toggle = header.querySelector('.filter-group__toggle');
        if (!body) return;

        if (body.style.display === 'none') {
          body.style.display = 'flex';
          if (toggle) toggle.textContent = '—';
        } else {
          body.style.display = 'none';
          if (toggle) toggle.textContent = '+';
        }
      });
    });
  }

  function initGridViewSwitcher() {
    var grid = document.getElementById('collectionProductGrid');
    var switchers = document.querySelectorAll('.col-view-btn');
    if (!grid || !switchers.length) return;

    switchers.forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchers.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');

        var cols = btn.getAttribute('data-cols');
        grid.classList.remove('cols-2', 'cols-3');
        if (cols === '2') {
          grid.classList.add('cols-2');
        } else if (cols === '3') {
          grid.classList.add('cols-3');
        }
      });
    });
  }

  function initPriceSlider() {
    var slider = document.getElementById('priceRangeSlider');
    var label = document.getElementById('priceRangeLabel');
    if (!slider || !label) return;

    slider.addEventListener('input', function () {
      var val = parseInt(slider.value, 10).toLocaleString('en-IN');
      label.textContent = 'Price: ₹0 - ₹' + val;
    });
  }

  function initSeoAccordion() {
    var btn = document.getElementById('btnColReadMore');
    var hiddenContent = document.getElementById('colSeoHidden');
    if (!btn || !hiddenContent) return;

    btn.addEventListener('click', function () {
      if (hiddenContent.style.display === 'none' || !hiddenContent.style.display) {
        hiddenContent.style.display = 'block';
        btn.textContent = 'READ LESS';
      } else {
        hiddenContent.style.display = 'none';
        btn.textContent = 'READ MORE';
      }
    });
  }

  function initReviewsCarousel() {
    var track = document.getElementById('colReviewsTrack');
    var prevBtn = document.getElementById('colReviewsPrev');
    var nextBtn = document.getElementById('colReviewsNext');
    if (!track || !prevBtn || !nextBtn) return;

    var currentColumnIndex = 0;

    function updateCarousel() {
      var columns = track.querySelectorAll('.col-reviews-column');
      if (!columns.length) return;
      var totalColumns = columns.length;
      
      // Compute visible columns based on width
      var container = track.parentElement;
      var containerWidth = container ? container.offsetWidth : 900;
      var visibleCols = 3;
      if (containerWidth < 600) {
        visibleCols = 1;
      } else if (containerWidth < 900) {
        visibleCols = 2;
      }

      var maxIndex = Math.max(0, totalColumns - visibleCols);

      if (currentColumnIndex > maxIndex) currentColumnIndex = maxIndex;
      if (currentColumnIndex < 0) currentColumnIndex = 0;

      var colWidth = columns[0].offsetWidth;
      var gap = 16;
      var shift = currentColumnIndex * (colWidth + gap);
      track.style.transform = 'translateX(-' + shift + 'px)';

      prevBtn.style.opacity = currentColumnIndex === 0 ? '0.35' : '1';
      prevBtn.style.pointerEvents = currentColumnIndex === 0 ? 'none' : 'auto';
      nextBtn.style.opacity = currentColumnIndex === maxIndex ? '0.35' : '1';
      nextBtn.style.pointerEvents = currentColumnIndex === maxIndex ? 'none' : 'auto';
    }

    prevBtn.addEventListener('click', function () {
      if (currentColumnIndex > 0) {
        currentColumnIndex--;
        updateCarousel();
      }
    });

    nextBtn.addEventListener('click', function () {
      var columns = track.querySelectorAll('.col-reviews-column');
      var container = track.parentElement;
      var containerWidth = container ? container.offsetWidth : 900;
      var visibleCols = containerWidth < 600 ? 1 : (containerWidth < 900 ? 2 : 3);
      var maxIndex = Math.max(0, columns.length - visibleCols);

      if (currentColumnIndex < maxIndex) {
        currentColumnIndex++;
        updateCarousel();
      }
    });

    window.addEventListener('resize', updateCarousel);
    updateCarousel();
  }

  document.addEventListener('DOMContentLoaded', function () {
    initFilterToggles();
    initGridViewSwitcher();
    initPriceSlider();
    initSeoAccordion();
    initReviewsCarousel();
  });
})();
