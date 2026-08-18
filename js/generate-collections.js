const fs = require('fs');
const path = require('path');

const COLLECTIONS_CONFIG = [
  {
    handle: "anniversary-sale",
    title: "Anniversary Sale",
    metaTitle: "Anniversary Sale — Up to 60% Off | IMbesharam.com India",
    metaDesc: "Shop IMbesharam's 13th Anniversary Sale with up to 60% off across India's largest luxury intimate collection. 100% discreet packaging & same day metro dispatch.",
    count: 330,
    bannerArt: "../assets/anniversary_banner.jpg"
  },
  {
    handle: "sale",
    title: "Anniversary Sale",
    metaTitle: "Anniversary Sale — Up to 60% Off | IMbesharam.com India",
    metaDesc: "Shop IMbesharam's 13th Anniversary Sale with up to 60% off across India's largest luxury intimate collection. 100% discreet packaging & same day metro dispatch.",
    count: 330,
    bannerArt: "../assets/anniversary_banner.jpg"
  },
  {
    handle: "vibrators",
    title: "Vibrators",
    metaTitle: "Buy Vibrators for Women in India | IMbesharam.com",
    metaDesc: "Shop best selling vibrators for women in India including Rabbit, G-Spot, Clitoral, and App-Controlled vibrators from world-class brands with discreet delivery.",
    count: 176,
    bannerArt: "../assets/anniversary_banner.jpg"
  },
  {
    handle: "masturbators",
    title: "Masturbators",
    metaTitle: "Buy Male Masturbators & Strokers in India | IMbesharam.com",
    metaDesc: "Explore realistic male masturbators, automatic strokers, rotating sleeves, and suction cups for men with discreet shipping.",
    count: 142,
    bannerArt: "../assets/anniversary_banner.jpg"
  },
  {
    handle: "anal-toys",
    title: "Anal Toys",
    metaTitle: "Buy Anal Toys, Butt Plugs & Probes in India | IMbesharam.com",
    metaDesc: "Shop beginner-friendly silicone butt plugs, vibrating prostate massagers, glass toys and anal beads with 100% discretion.",
    count: 89,
    bannerArt: "../assets/anniversary_banner.jpg"
  },
  {
    handle: "dildos",
    title: "Dildos",
    metaTitle: "Buy Realistic & Glass Dildos Online in India | IMbesharam.com",
    metaDesc: "Shop realistic suction base silicone dildos, glass crystal wands, and strap-on compatible dildos with discreet delivery.",
    count: 95,
    bannerArt: "../assets/anniversary_banner.jpg"
  },
  {
    handle: "fleshlights",
    title: "Fleshlight Collection",
    metaTitle: "Official Fleshlight Products in India | IMbesharam.com",
    metaDesc: "Shop original Fleshlight Quickshot, SuperSkin strokers, and stamina trainers from the official India distributor.",
    count: 48,
    bannerArt: "../assets/anniversary_banner.jpg"
  },
  {
    handle: "lovense",
    title: "Lovense Smart Sex Toys",
    metaTitle: "Buy Lovense Bluetooth Sex Toys in India | IMbesharam.com",
    metaDesc: "Shop Lovense Lush 2, Lush 3, Max 2, Nora, and Hush with long-distance app control from the official partner in India.",
    count: 25,
    bannerArt: "../assets/anniversary_banner.jpg"
  },
  {
    handle: "massagers",
    title: "Wand Massagers",
    metaTitle: "Buy Powerful Wand Massagers in India | IMbesharam.com",
    metaDesc: "Explore cordless wand massagers, clitoral flicking toys, and deep tissue intimate massagers with whisper-quiet motors.",
    count: 62,
    bannerArt: "../assets/anniversary_banner.jpg"
  },
  {
    handle: "pumps",
    title: "Penis Pumps & Enhancers",
    metaTitle: "Buy Bathmate & Vacuum Penis Pumps in India | IMbesharam.com",
    metaDesc: "Shop Bathmate Hydromax hydro pumps, vacuum cylinders, and erectile stamina enhancers with discreet delivery.",
    count: 34,
    bannerArt: "../assets/anniversary_banner.jpg"
  },
  {
    handle: "butt-plugs",
    title: "Butt Plugs",
    metaTitle: "Buy Silicone & Crystal Butt Plugs in India | IMbesharam.com",
    metaDesc: "Shop luxury gem base butt plugs, vibrating plugs, and beginner anchor plugs with body-safe materials.",
    count: 73,
    bannerArt: "../assets/anniversary_banner.jpg"
  },
  {
    handle: "cock-rings",
    title: "Cock Rings",
    metaTitle: "Buy Vibrating & Silicone Cock Rings in India | IMbesharam.com",
    metaDesc: "Shop stretchy silicone erection rings, vibrating couple rings, and dual constriction bands for longer endurance.",
    count: 42,
    bannerArt: "../assets/anniversary_banner.jpg"
  },
  {
    handle: "bondage-kits",
    title: "BDSM & Bondage Gear",
    metaTitle: "Buy Luxury BDSM Kits, Restraints & Blindfolds | IMbesharam.com",
    metaDesc: "Shop beginner bondage kits, faux-leather cuffs, satin blindfolds, paddles, and feather ticklers with discreet packaging.",
    count: 51,
    bannerArt: "../assets/anniversary_banner.jpg"
  },
  {
    handle: "strap-ons",
    title: "Strap-On Harnesses",
    metaTitle: "Buy Strap-On Harnesses & Kits in India | IMbesharam.com",
    metaDesc: "Shop adjustable leather strap-on harnesses, strapless couple dildos, and hollow extender probes with total comfort.",
    count: 28,
    bannerArt: "../assets/anniversary_banner.jpg"
  }
];

const PRODUCTS_CATALOG = [
  {
    title: "B Swish Bnaughty Classic Egg Vibrator",
    vendor: "B SWISH",
    rating: 5,
    reviews: 7,
    compareAt: 5999,
    price: 3199,
    discount: 47,
    emi: 800,
    badge: "HOT DEAL 🔥",
    handle: "b-swish-bwild-rechargeable-bunny-vibrator",
    img: "../assets/product1.png"
  },
  {
    title: "B Swish Bcute Classic Pearl Vibrator",
    vendor: "B SWISH",
    rating: 5,
    reviews: 5,
    compareAt: 3999,
    price: 1999,
    discount: 50,
    emi: 500,
    badge: "BEST SELLER",
    handle: "b-swish-bwild-rechargeable-bunny-vibrator",
    img: "../assets/product2.png"
  },
  {
    title: "SCKS Premium Suction Massager",
    vendor: "BESHARAM",
    rating: 5,
    reviews: 21,
    compareAt: 7499,
    price: 2999,
    discount: 60,
    emi: 750,
    badge: "HOT DEAL 🔥",
    handle: "scks-premium-suction-massager",
    img: "../assets/product3.png"
  },
  {
    title: "Rocks Off Glo-Girl Wand Massager",
    vendor: "ROCKS OFF",
    rating: 5,
    reviews: 7,
    compareAt: 5299,
    price: 3699,
    discount: 30,
    emi: 925,
    badge: "HOT DEAL 🔥",
    handle: "dixie-gen-z-flicking-massager",
    img: "../assets/product4.png"
  },
  {
    title: "Rocks Off Echo Vibrating Masturbator",
    vendor: "ROCKS OFF",
    rating: 5,
    reviews: 14,
    compareAt: 6499,
    price: 4199,
    discount: 35,
    emi: 1050,
    badge: "HOT DEAL 🔥",
    handle: "sauce-cup-masturbator",
    img: "../assets/product1.png"
  },
  {
    title: "Rocks Off Naughty Boy Prostate Massager",
    vendor: "ROCKS OFF",
    rating: 5,
    reviews: 9,
    compareAt: 5999,
    price: 3899,
    discount: 35,
    emi: 975,
    badge: "BEST SELLER",
    handle: "love-to-love-rose-butt-plug",
    img: "../assets/product2.png"
  },
  {
    title: "SugarBoo Coral Kiss Clitoral Massager",
    vendor: "ROCKS OFF",
    rating: 5,
    reviews: 12,
    compareAt: 4999,
    price: 2799,
    discount: 44,
    emi: 700,
    badge: "HOT DEAL 🔥",
    handle: "dixie-gen-z-flicking-massager",
    img: "../assets/product3.png"
  },
  {
    title: "SugarBoo Bunnie Boo Bullet Vibrator",
    vendor: "ROCKS OFF",
    rating: 5,
    reviews: 11,
    compareAt: 3999,
    price: 2199,
    discount: 45,
    emi: 550,
    badge: "HOT DEAL 🔥",
    handle: "b-swish-bwild-rechargeable-bunny-vibrator",
    img: "../assets/product4.png"
  },
  {
    title: "Sauce Cup Masturbator",
    vendor: "SAUCE",
    rating: 5,
    reviews: 54,
    compareAt: 4999,
    price: 2999,
    discount: 40,
    emi: 750,
    badge: "BEST SELLER",
    handle: "sauce-cup-masturbator",
    img: "../assets/product1.png"
  },
  {
    title: "Lovense LUSH 2 Wireless Smart Vibrator",
    vendor: "LOVENSE",
    rating: 5,
    reviews: 33,
    compareAt: 34999,
    price: 24999,
    discount: 29,
    emi: 6250,
    badge: "HOT DEAL 🔥",
    handle: "lovense-lush-2",
    img: "../assets/product2.png"
  },
  {
    title: "Joi Thrust 2 Dual Stimulation Vibrator",
    vendor: "HONEY PLAY BOX",
    rating: 5,
    reviews: 7,
    compareAt: 15399,
    price: 11899,
    discount: 23,
    emi: 2975,
    badge: "HOT DEAL 🔥",
    handle: "joi-thrust-2",
    img: "../assets/product3.png"
  },
  {
    title: "'Lipstick' Vibe 2.0 Discreet Massager",
    vendor: "GOOD VIBES",
    rating: 5,
    reviews: 12,
    compareAt: 3999,
    price: 1999,
    discount: 50,
    emi: 500,
    badge: "BEST SELLER",
    handle: "lipstick-vibe-2",
    img: "../assets/product4.png"
  },
  {
    title: "Fleshlight® Quickshot Stamina Training Unit",
    vendor: "FLESHLIGHT",
    rating: 5,
    reviews: 20,
    compareAt: 9999,
    price: 4999,
    discount: 50,
    emi: 1250,
    badge: "BEST SELLER",
    handle: "fleshlight-quickshot-stamina-training-unit",
    img: "../assets/product1.png"
  },
  {
    title: "Satisfyer Pro 2 Air-Pulse Clitoral Stimulator",
    vendor: "SATISFYER",
    rating: 5,
    reviews: 65,
    compareAt: 7999,
    price: 4999,
    discount: 38,
    emi: 1250,
    badge: "BEST SELLER",
    handle: "satisfyer-pro-2-kiss-lipstick-vibrator",
    img: "../assets/product2.png"
  },
  {
    title: "Fifty Shades Greedy Girl Rabbit Vibrator",
    vendor: "FIFTY SHADES",
    rating: 5,
    reviews: 18,
    compareAt: 12999,
    price: 8499,
    discount: 35,
    emi: 2125,
    badge: "BEST SELLER",
    handle: "fifty-shades-g-spot-rabbit-vibrator",
    img: "../assets/product3.png"
  },
  {
    title: "CRUIZR Rotating Masturbator",
    vendor: "CRUIZR",
    rating: 5,
    reviews: 7,
    compareAt: 17599,
    price: 15399,
    discount: 13,
    emi: 3850,
    badge: "HOT DEAL 🔥",
    handle: "cruizr-rotating-masturbator",
    img: "../assets/product4.png"
  }
];

function generateCollectionHtml(col) {
  const productsHtml = PRODUCTS_CATALOG.map((p, idx) => `
          <!-- Product Card ${idx + 1} -->
          <div class="product-card" data-handle="${p.handle}">
            <div class="product-card__media">
              <span class="product-card__badge ${p.badge && p.badge.includes('HOT') ? 'product-card__badge--hot' : 'product-card__badge--bestseller'}">${p.badge || 'BEST SELLER'}</span>
              <img src="${p.img}" onerror="this.src='../assets/product${(idx % 4) + 1}.png'" alt="${p.title}">
              <a href="../products/${p.handle}.html" class="product-card__hover-cta">VIEW PRODUCT</a>
            </div>
            <div class="product-card__body">
              <div class="product-card__top-row">
                <span class="product-card__vendor">${p.vendor}</span>
                <div class="product-card__rating">
                  <span class="product-card__stars">★★★★★</span>
                  <span class="product-card__review-count">${p.reviews}</span>
                </div>
              </div>
              <h3 class="product-card__title">
                <a href="../products/${p.handle}.html">${p.title}</a>
              </h3>
              <div class="product-card__price-row">
                <span class="product-card__discount-pill">-${p.discount}%</span>
                <div class="product-card__price-stack">
                  <span class="product-card__compare-price">₹${p.compareAt.toLocaleString('en-IN')}.00</span>
                  <span class="product-card__sale-price">₹${p.price.toLocaleString('en-IN')}.00</span>
                </div>
              </div>
            </div>
          </div>`).join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${col.metaTitle}</title>
  <meta name="description" content="${col.metaDesc}">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%23EA1969'/%3E%3Ctext x='32' y='42' font-size='28' text-anchor='middle' fill='white' font-family='Arial' font-weight='bold'%3EB%3C/text%3E%3C/svg%3E">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Caveat:wght@400;700&family=Montserrat:wght@800;900&family=Oswald:wght@700;800&family=Outfit:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@1,400;1,700;1,900&family=Quicksand:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../css/styles.css">
  <link rel="stylesheet" href="../css/pages.css">
  <link rel="stylesheet" href="../css/pdp.css">
</head>
<body data-partial-depth="1">
  <div id="site-header"></div>

  <main class="page-width">
    <!-- Breadcrumb -->
    <nav class="breadcrumb">
      <a href="../index.html">Home</a>
      <span class="sep">›</span>
      <span class="current">${col.title}</span>
    </nav>

    <!-- SECTION 1: Collection Hero Banner -->
    <section class="collection-hero-banner">
      <div class="collection-hero-wrap">
        <h1 class="collection-hero-title">${col.title}</h1>
        <div class="collection-hero-art">
          <img src="${col.bannerArt}" onerror="this.src='../assets/product1.png'" alt="${col.title}">
        </div>
      </div>
    </section>

    <!-- SECTION 2: 8 Sub-collection Navigation Cards (2x4 Grid) -->
    <div class="collection-pills-grid">
      <a href="vibrators.html" class="collection-pill-card">
        <img src="../assets/product1.png" alt="Vibrators" class="collection-pill-thumb">
        <span class="collection-pill-name">Vibrators</span>
      </a>
      <a href="masturbators.html" class="collection-pill-card">
        <img src="../assets/product2.png" alt="Masturbators" class="collection-pill-thumb">
        <span class="collection-pill-name">Masturbators</span>
      </a>
      <a href="anal-toys.html" class="collection-pill-card">
        <img src="../assets/product3.png" alt="Anal Toys" class="collection-pill-thumb">
        <span class="collection-pill-name">Anal Toys</span>
      </a>
      <a href="vibrators.html" class="collection-pill-card">
        <img src="../assets/product4.png" alt="For Couples" class="collection-pill-thumb">
        <span class="collection-pill-name">For Couples</span>
      </a>
      <a href="bondage-kits.html" class="collection-pill-card">
        <img src="../assets/product1.png" alt="BDSM" class="collection-pill-thumb">
        <span class="collection-pill-name">BDSM</span>
      </a>
      <a href="vibrators.html" class="collection-pill-card">
        <img src="../assets/product2.png" alt="Lingerie" class="collection-pill-thumb">
        <span class="collection-pill-name">Lingerie</span>
      </a>
      <a href="sale.html" class="collection-pill-card">
        <img src="../assets/product3.png" alt="Essentials" class="collection-pill-thumb">
        <span class="collection-pill-name">Essentials</span>
      </a>
      <a href="sale.html" class="collection-pill-card">
        <img src="../assets/product4.png" alt="Games" class="collection-pill-thumb">
        <span class="collection-pill-name">Games</span>
      </a>
    </div>

    <!-- SECTION 3: Main Collection Layout (Sidebar + Products Grid) -->
    <div class="collection-layout-wrap">
      
      <!-- Left Sidebar Filters -->
      <aside class="collection-sidebar">
        
        <!-- Filter 1: Gender -->
        <div class="filter-group">
          <div class="filter-group__header">
            <span>GENDER</span>
            <span class="filter-group__toggle">—</span>
          </div>
          <div class="filter-group__body">
            <label class="filter-checkbox-item">
              <span class="filter-checkbox-label"><input type="checkbox"> For Him</span>
              <span class="filter-checkbox-count">74</span>
            </label>
            <label class="filter-checkbox-item">
              <span class="filter-checkbox-label"><input type="checkbox"> For Her</span>
              <span class="filter-checkbox-count">179</span>
            </label>
            <label class="filter-checkbox-item">
              <span class="filter-checkbox-label"><input type="checkbox"> For Couples</span>
              <span class="filter-checkbox-count">45</span>
            </label>
            <label class="filter-checkbox-item">
              <span class="filter-checkbox-label"><input type="checkbox"> Unisex</span>
              <span class="filter-checkbox-count">68</span>
            </label>
          </div>
        </div>

        <!-- Filter 2: Availability -->
        <div class="filter-group">
          <div class="filter-group__header">
            <span>AVAILABILITY</span>
            <span class="filter-group__toggle">—</span>
          </div>
          <div class="filter-group__body">
            <label class="filter-checkbox-item">
              <span class="filter-checkbox-label"><input type="checkbox" checked> In stock</span>
              <span class="filter-checkbox-count">330</span>
            </label>
            <label class="filter-checkbox-item">
              <span class="filter-checkbox-label"><input type="checkbox"> Out of stock</span>
              <span class="filter-checkbox-count">61</span>
            </label>
          </div>
        </div>

        <!-- Filter 3: Price -->
        <div class="filter-group">
          <div class="filter-group__header">
            <span>PRICE</span>
            <span class="filter-group__toggle">—</span>
          </div>
          <div class="filter-group__body">
            <input type="range" min="0" max="129999" value="129999" class="price-slider-track" id="priceRangeSlider">
            <div class="price-slider-info" id="priceRangeLabel">Price: ₹0 - ₹129,999</div>
          </div>
        </div>

        <!-- Filter 4: Product Type -->
        <div class="filter-group">
          <div class="filter-group__header">
            <span>PRODUCT TYPE</span>
            <span class="filter-group__toggle">—</span>
          </div>
          <div class="filter-group__body">
            <label class="filter-checkbox-item">
              <span class="filter-checkbox-label"><input type="checkbox"> Anal Lubes</span>
              <span class="filter-checkbox-count">1</span>
            </label>
            <label class="filter-checkbox-item">
              <span class="filter-checkbox-label"><input type="checkbox"> Anal Toys - M</span>
              <span class="filter-checkbox-count">13</span>
            </label>
            <label class="filter-checkbox-item">
              <span class="filter-checkbox-label"><input type="checkbox"> Anal Toys - W</span>
              <span class="filter-checkbox-count">3</span>
            </label>
            <label class="filter-checkbox-item">
              <span class="filter-checkbox-label"><input type="checkbox"> Bedroom Collection</span>
              <span class="filter-checkbox-count">6</span>
            </label>
            <label class="filter-checkbox-item">
              <span class="filter-checkbox-label"><input type="checkbox"> Bedroom Games</span>
              <span class="filter-checkbox-count">2</span>
            </label>
          </div>
        </div>

        <!-- Filter 5: Features -->
        <div class="filter-group">
          <div class="filter-group__header">
            <span>FEATURES</span>
            <span class="filter-group__toggle">—</span>
          </div>
          <div class="filter-group__body">
            <label class="filter-checkbox-item">
              <span class="filter-checkbox-label"><input type="checkbox"> App Controlled</span>
              <span class="filter-checkbox-count">41</span>
            </label>
            <label class="filter-checkbox-item">
              <span class="filter-checkbox-label"><input type="checkbox"> Rechargeable</span>
              <span class="filter-checkbox-count">185</span>
            </label>
            <label class="filter-checkbox-item">
              <span class="filter-checkbox-label"><input type="checkbox"> Waterproof IPX7</span>
              <span class="filter-checkbox-count">210</span>
            </label>
            <label class="filter-checkbox-item">
              <span class="filter-checkbox-label"><input type="checkbox"> Thrusting Action</span>
              <span class="filter-checkbox-count">18</span>
            </label>
          </div>
        </div>

      </aside>

      <!-- Right Main Content -->
      <section class="collection-main-content">
        
        <!-- Toolbar Row -->
        <div class="collection-toolbar">
          <span class="col-count">${col.count} products</span>
          
          <div class="col-view-switchers">
            <button class="col-view-btn" data-cols="2" aria-label="2 Columns">#2</button>
            <button class="col-view-btn" data-cols="3" aria-label="3 Columns">#3</button>
            <button class="col-view-btn active" data-cols="4" aria-label="4 Columns">#4</button>
          </div>

          <div class="col-sort-wrap">
            <select class="col-sort-select" aria-label="Sort products">
              <option value="featured" selected>Sort by: Featured ⌄</option>
              <option value="best-selling">Best selling</option>
              <option value="price-asc">Price, low to high</option>
              <option value="price-desc">Price, high to low</option>
              <option value="top-rated">Top rated</option>
              <option value="newest">Newest</option>
            </select>
          </div>
        </div>

        <!-- Products 4-Column Grid -->
        <div class="collection-product-grid" id="collectionProductGrid">
${productsHtml}
        </div>

        <!-- Pagination -->
        <nav class="collection-pagination" aria-label="Pagination">
          <span class="page-num active">1</span>
          <a href="#" class="page-num">2</a>
          <a href="#" class="page-num">3</a>
          <span class="page-dots">…</span>
          <a href="#" class="page-num">10</a>
          <a href="#" class="page-next" aria-label="Next Page">›</a>
        </nav>

      </section>

    </div>

    <!-- SECTION 4: Customer Reviews (Carousel with Left/Right Navigators) -->
    <section class="collection-reviews-section">
      <div class="col-reviews-carousel-wrap">
        <button class="col-reviews-nav col-reviews-nav--prev" id="colReviewsPrev" aria-label="Previous Reviews">‹</button>
        
        <div class="col-reviews-track-container" id="colReviewsContainer">
          <div class="col-reviews-track" id="colReviewsTrack">
            
            <!-- Column 1 -->
            <div class="col-reviews-column">
              <div class="col-review-card">
                <p class="col-review-quote">"Sauce Cup Masturbator from IMbesharam blew me away—lifelike texture, realistic suction sounds, perfect grip. Easily the best Men Masturbator &amp; Adult Toy I've tried. Must-buy Sex Toy!"</p>
                <div class="col-review-stars-wrap"><span class="star-badge">★</span><span class="star-badge">★</span><span class="star-badge">★</span><span class="star-badge">★</span><span class="star-badge">★</span></div>
                <div class="col-review-author">by Akshay G</div>
                <div class="col-review-rating-sub">Rated 4.7 / 5 | 705 reviews</div>
              </div>
              <div class="col-review-card">
                <p class="col-review-quote">"Bought Sauce Men Masturbator—perfect first adult toy with mind-boggling texture. Free EMI lets everyone afford premium sex toys without paying full amount upfront."</p>
                <div class="col-review-stars-wrap"><span class="star-badge">★</span><span class="star-badge">★</span><span class="star-badge">★</span><span class="star-badge">★</span><span class="star-badge">★</span></div>
                <div class="col-review-author">by Mukesh M</div>
                <div class="col-review-rating-sub">Rated 4.7 / 5 | 705 reviews</div>
              </div>
            </div>

            <!-- Column 2 -->
            <div class="col-reviews-column">
              <div class="col-review-card">
                <p class="col-review-quote">"Honestly, there is no other toy store like Imbesharam. Website has variety of collections which all gender friendly products."</p>
                <div class="col-review-stars-wrap"><span class="star-badge">★</span><span class="star-badge">★</span><span class="star-badge">★</span><span class="star-badge">★</span><span class="star-badge">★</span></div>
                <div class="col-review-author">by Prajwal P</div>
                <div class="col-review-rating-sub">Rated 4.7 / 5 | 705 reviews</div>
              </div>
              <div class="col-review-card">
                <p class="col-review-quote">"Besharam delivered a genuine product on time and discreetly. The product seriously outperformed my expectations."</p>
                <div class="col-review-stars-wrap"><span class="star-badge">★</span><span class="star-badge">★</span><span class="star-badge">★</span><span class="star-badge">★</span><span class="star-badge">★</span></div>
                <div class="col-review-author">by Rahul G</div>
                <div class="col-review-rating-sub">Rated 4.7 / 5 | 705 reviews</div>
              </div>
            </div>

            <!-- Column 3 -->
            <div class="col-reviews-column">
              <div class="col-review-card">
                <p class="col-review-quote">"My sincere appreciation for the excellent customer service. They were patient, and ensured that I was clearly explained every step."</p>
                <div class="col-review-stars-wrap"><span class="star-badge">★</span><span class="star-badge">★</span><span class="star-badge">★</span><span class="star-badge">★</span><span class="star-badge">★</span></div>
                <div class="col-review-author">by Rohit C</div>
                <div class="col-review-rating-sub">Rated 4.7 / 5 | 705 reviews</div>
              </div>
              <div class="col-review-card">
                <p class="col-review-quote">"The service provided was really good. I like the promptness of the response. The website is easy to use and the delivery was very quick."</p>
                <div class="col-review-stars-wrap"><span class="star-badge">★</span><span class="star-badge">★</span><span class="star-badge">★</span><span class="star-badge">★</span><span class="star-badge">★</span></div>
                <div class="col-review-author">by Reena S</div>
                <div class="col-review-rating-sub">Rated 4.7 / 5 | 705 reviews</div>
              </div>
            </div>

            <!-- Column 4 -->
            <div class="col-reviews-column">
              <div class="col-review-card">
                <p class="col-review-quote">"IMbesharam.com is an absolute heaven for pleasure seekers! With an impressive array of adult products, this shop offers a delightful shopping experience!"</p>
            <!-- Column 1 (2 Cards Stacked) -->
            <div class="col-reviews-column">
              <div class="col-review-card">
                <blockquote class="col-review-quote">"Ordered Lovense Lush 3 and received within 3 days. Super discreet packaging with 0 branding outside. Very satisfied!"</blockquote>
                <div class="col-review-stars-wrap"><span class="star-badge">★</span><span class="star-badge">★</span><span class="star-badge">★</span><span class="star-badge">★</span><span class="star-badge">★</span></div>
                <div class="col-review-author">by Rohit M</div>
                <div class="col-review-rating-sub">Rated 4.7 / 5 | 705 reviews</div>
              </div>
              <div class="col-review-card">
                <blockquote class="col-review-quote">"Best adult store in India hands down. Authentic products with genuine brand warranty. Have recommended to 3 friends already."</blockquote>
                <div class="col-review-stars-wrap"><span class="star-badge">★</span><span class="star-badge">★</span><span class="star-badge">★</span><span class="star-badge">★</span><span class="star-badge">★</span></div>
                <div class="col-review-author">by Priya S</div>
                <div class="col-review-rating-sub">Rated 4.7 / 5 | 705 reviews</div>
              </div>
            </div>

            <!-- Column 2 (2 Cards Stacked) -->
            <div class="col-reviews-column">
              <div class="col-review-card">
                <blockquote class="col-review-quote">"Satisfyer Pro 2 has changed our intimacy completely. Super silent motor and amazing battery life. 10/10 recommend!"</blockquote>
                <div class="col-review-stars-wrap"><span class="star-badge">★</span><span class="star-badge">★</span><span class="star-badge">★</span><span class="star-badge">★</span><span class="star-badge">★</span></div>
                <div class="col-review-author">by Ananya K</div>
                <div class="col-review-rating-sub">Rated 4.7 / 5 | 705 reviews</div>
              </div>
              <div class="col-review-card">
                <blockquote class="col-review-quote">"Prompt support on WhatsApp for choosing the right size and type. Very professional and polite executives."</blockquote>
                <div class="col-review-stars-wrap"><span class="star-badge">★</span><span class="star-badge">★</span><span class="star-badge">★</span><span class="star-badge">★</span><span class="star-badge">★</span></div>
                <div class="col-review-author">by Karan V</div>
                <div class="col-review-rating-sub">Rated 4.7 / 5 | 705 reviews</div>
              </div>
            </div>

            <!-- Column 3 (2 Cards Stacked) -->
            <div class="col-reviews-column">
              <div class="col-review-card">
                <blockquote class="col-review-quote">"Fleshlight arrived securely packed in a plain carton box. Feels premium and material quality is top notch."</blockquote>
                <div class="col-review-stars-wrap"><span class="star-badge">★</span><span class="star-badge">★</span><span class="star-badge">★</span><span class="star-badge">★</span><span class="star-badge">★</span></div>
                <div class="col-review-author">by Dev P</div>
                <div class="col-review-rating-sub">Rated 4.7 / 5 | 705 reviews</div>
              </div>
              <div class="col-review-card">
                <blockquote class="col-review-quote">"Loved the discreet billing name and seamless prepaid payment options via UPI. Will definitely buy again."</blockquote>
                <div class="col-review-stars-wrap"><span class="star-badge">★</span><span class="star-badge">★</span><span class="star-badge">★</span><span class="star-badge">★</span><span class="star-badge">★</span></div>
                <div class="col-review-author">by Simran R</div>
                <div class="col-review-rating-sub">Rated 4.7 / 5 | 705 reviews</div>
              </div>
            </div>

            <!-- Column 4 (2 Cards Stacked) -->
            <div class="col-reviews-column">
              <div class="col-review-card">
                <blockquote class="col-review-quote">"Great discounts on Anniversary sale! Saved almost ₹3,000 on my bundle order. Thank you Besharam team."</blockquote>
                <div class="col-review-stars-wrap"><span class="star-badge">★</span><span class="star-badge">★</span><span class="star-badge">★</span><span class="star-badge">★</span><span class="star-badge">★</span></div>
                <div class="col-review-author">by Neha G</div>
                <div class="col-review-rating-sub">Rated 4.7 / 5 | 705 reviews</div>
              </div>
              <div class="col-review-card">
                <blockquote class="col-review-quote">"Quick delivery to Bangalore in under 48 hours. Excellent customer centric service and original seal."</blockquote>
                <div class="col-review-stars-wrap"><span class="star-badge">★</span><span class="star-badge">★</span><span class="star-badge">★</span><span class="star-badge">★</span><span class="star-badge">★</span></div>
                <div class="col-review-author">by Vikram T</div>
                <div class="col-review-rating-sub">Rated 4.7 / 5 | 705 reviews</div>
              </div>
            </div>

            <!-- Column 5 (2 Cards Stacked) -->
            <div class="col-reviews-column">
              <div class="col-review-card">
                <blockquote class="col-review-quote">"High-end adult luxury at realistic prices. The customer support answered all my beginner questions without judgment."</blockquote>
                <div class="col-review-stars-wrap"><span class="star-badge">★</span><span class="star-badge">★</span><span class="star-badge">★</span><span class="star-badge">★</span><span class="star-badge">★</span></div>
                <div class="col-review-author">by Swati D</div>
                <div class="col-review-rating-sub">Rated 4.7 / 5 | 705 reviews</div>
              </div>
              <div class="col-review-card">
                <blockquote class="col-review-quote">"100% genuine Dorcel and Satisfyer models. Packaging arrived completely unmarked with plain tape."</blockquote>
                <div class="col-review-stars-wrap"><span class="star-badge">★</span><span class="star-badge">★</span><span class="star-badge">★</span><span class="star-badge">★</span><span class="star-badge">★</span></div>
                <div class="col-review-author">by Johnny B</div>
                <div class="col-review-rating-sub">Rated 4.7 / 5 | 705 reviews</div>
              </div>
            </div>
          </div>
        </div>

        <button class="col-reviews-nav col-reviews-nav--next" id="colReviewsNext" aria-label="Next Reviews">›</button>
      </div>

      <div class="col-reviews-btn-wrap">
        <button class="btn-write-online-review" type="button">WRITE ONLINE REVIEW</button>
      </div>
    </section>

    <!-- SECTION 5: SEO Content Accordion -->
    <section class="collection-seo-accordion">
      <h2 class="col-seo-title">${col.name}</h2>
      <h3 class="col-seo-subtitle">Besharam Turns 13. And This Year, We Celebrate by Giving.</h3>
      <h4 class="col-seo-heading">Giving you choice.</h4>
      <p>From bestselling <a href="vibrators.html">vibrator</a> picks and realistic <a href="masturbators.html">male masturbator</a> options to beginner-friendly and advanced <a href="anal-toys.html">anal toys</a>, premium <a href="bondage-kits.html">BDSM gear</a>, intimate essentials like <a href="sale.html">lubes and orgasm gels</a>, seductive <a href="sale.html">lingerie</a>, exciting <a href="sale.html">products for couples</a>, and playful <a href="sale.html">adult games</a>, we have curated one of the largest collections of <a href="sale.html">sex toys in India</a> so everyone can discover what feels right.</p>
      <p>Explore pleasure your way, whether you are shopping for <a href="sale.html">sex toys for men</a>, <a href="sale.html">sex toys for women</a>, or something made <a href="sale.html">for couples</a> to enjoy together.</p>
      
      <div class="col-seo-hidden-content" id="colSeoHidden" style="display: none;">
        <h4 class="col-seo-heading">Giving you more ways to explore</h4>
        <ul class="col-seo-list">
          <li>Choose a body-safe <a href="dildos.html">dildo</a>, <a href="butt-plugs.html">butt plug</a> or beginner-friendly toys designed for safe, confident, and enjoyable exploration.</li>
          <li>For partner exploration, try a comfortable <a href="strap-ons.html">strap on</a> or <a href="strap-ons.html">strap on dildo</a> designed for confidence, control, and comfort.</li>
          <li>For male pleasure and performance, the anniversary collection also includes <a href="cock-rings.html">cock ring</a>, <a href="pumps.html">penis pump</a> options, and <a href="sale.html">penis sleeve</a> picks.</li>
          <li>For pleasure that goes beyond the bedroom, explore <a href="lovense.html">smart sex toys</a> like a <a href="vibrators.html">smart vibrator</a>, app-controlled <a href="masturbators.html">interactive masturbator</a> that can be controlled from a mobile app for solo play, long-distance fun, or playful role play.</li>
        </ul>

        <h4 class="col-seo-heading">Giving you real, personal service</h4>
        <p>When you reach out, you are not talking to bots or scripted agents. You are speaking with experienced industry experts who genuinely listen, answer your questions, and help you choose with confidence, empathy, discretion, and a smile.</p>

        <h4 class="col-seo-heading">Giving our community a voice</h4>
        <p>For over a decade, we have proudly supported creators, educators, healthcare professionals, and LGBTQIA+ initiatives, helping normalize conversations around intimacy. For countless first-time shoppers, we have been a trusted first step toward confidence, curiosity, and self-discovery.</p>

        <h4 class="col-seo-heading">Giving you a safe place to explore</h4>
        <p>A place to shop without judgment. To surprise your partner. To discover yourself. To ask questions. To grow. To experience intimacy on your own terms.</p>

        <h4 class="col-seo-heading">This anniversary is about you</h4>
        <p>This anniversary is not about us.<br>It is about YOU.<br>Your freedom.<br>Freedom to explore.<br>Freedom to communicate.<br>Freedom to discover.<br>Freedom to choose pleasure without shame.<br>Thank you for being part of our journey.<br><strong>Play More. Shame Less.</strong></p>
      </div>

      <div class="col-seo-btn-wrap">
        <button class="btn-col-read-more" id="btnColReadMore" type="button">READ MORE</button>
      </div>
    </section>

    <!-- SECTION 6: Recently Viewed -->
    <section class="collection-recently-viewed">
      <h2 class="ghost-title">RECENTLY VIEWED</h2>
      <div class="recently-viewed-grid">
        
        <!-- Card 1 -->
        <div class="product-card" data-handle="b-swish-bwild-rechargeable-bunny-vibrator">
          <div class="product-card__media">
            <span class="product-card__badge product-card__badge--hot">HOT DEAL 🔥</span>
            <img src="../assets/product1.png" alt="B Swish Bnaughty Classic Egg Vibrator">
            <a href="../products/b-swish-bwild-rechargeable-bunny-vibrator.html" class="product-card__hover-cta">VIEW PRODUCT</a>
          </div>
          <div class="product-card__body">
            <div class="product-card__top-row">
              <span class="product-card__vendor">B SWISH</span>
              <div class="product-card__rating">
                <span class="product-card__stars">★★★★★</span>
                <span class="product-card__review-count">9</span>
              </div>
            </div>
            <h3 class="product-card__title">
              <a href="../products/b-swish-bwild-rechargeable-bunny-vibrator.html">B Swish Bnaughty Classic Egg Vibrator</a>
            </h3>
            <div class="product-card__price-row">
              <span class="product-card__discount-pill">-47%</span>
              <div class="product-card__price-stack">
                <span class="product-card__compare-price">₹5,999.00</span>
                <span class="product-card__sale-price">₹3,199.00</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Card 2 -->
        <div class="product-card" data-handle="dixie-gen-z-flicking-massager">
          <div class="product-card__media">
            <span class="product-card__badge product-card__badge--bestseller">BEST SELLER</span>
            <img src="../assets/product2.png" alt="Dixie Gen Z Flicking Massager">
            <a href="../products/dixie-gen-z-flicking-massager.html" class="product-card__hover-cta">VIEW PRODUCT</a>
          </div>
          <div class="product-card__body">
            <div class="product-card__top-row">
              <span class="product-card__vendor">GOOD VIBES</span>
              <div class="product-card__rating">
                <span class="product-card__stars">★★★★★</span>
                <span class="product-card__review-count">12</span>
              </div>
            </div>
            <h3 class="product-card__title">
              <a href="../products/dixie-gen-z-flicking-massager.html">Dixie Gen Z Flicking Massager</a>
            </h3>
            <div class="product-card__price-row">
              <span class="product-card__discount-pill">-50%</span>
              <div class="product-card__price-stack">
                <span class="product-card__compare-price">₹3,999.00</span>
                <span class="product-card__sale-price">₹1,999.00</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Card 3 -->
        <div class="product-card" data-handle="scks-premium-suction-massager">
          <div class="product-card__media">
            <span class="product-card__badge product-card__badge--hot">HOT DEAL 🔥</span>
            <img src="../assets/product3.png" alt="SCKS Premium Suction Massager">
            <a href="../products/scks-premium-suction-massager.html" class="product-card__hover-cta">VIEW PRODUCT</a>
          </div>
          <div class="product-card__body">
            <div class="product-card__top-row">
              <span class="product-card__vendor">BESHARAM</span>
              <div class="product-card__rating">
                <span class="product-card__stars">★★★★★</span>
                <span class="product-card__review-count">21</span>
              </div>
            </div>
            <h3 class="product-card__title">
              <a href="../products/scks-premium-suction-massager.html">SCKS Premium Suction Massager</a>
            </h3>
            <div class="product-card__price-row">
              <span class="product-card__discount-pill">-60%</span>
              <div class="product-card__price-stack">
                <span class="product-card__compare-price">₹7,499.00</span>
                <span class="product-card__sale-price">₹2,999.00</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Card 4 -->
        <div class="product-card" data-handle="dorcel-cup-masturbator">
          <div class="product-card__media">
            <span class="product-card__badge product-card__badge--bestseller">BEST SELLER</span>
            <img src="../assets/product4.png" alt="Dorcel Cup Masturbator">
            <a href="../products/dorcel-cup-masturbator.html" class="product-card__hover-cta">VIEW PRODUCT</a>
          </div>
          <div class="product-card__body">
            <div class="product-card__top-row">
              <span class="product-card__vendor">DORCEL</span>
              <div class="product-card__rating">
                <span class="product-card__stars">★★★★★</span>
                <span class="product-card__review-count">10</span>
              </div>
            </div>
            <h3 class="product-card__title">
              <a href="../products/dorcel-cup-masturbator.html">Dorcel Cup Masturbator</a>
            </h3>
            <div class="product-card__price-row">
              <span class="product-card__discount-pill">-24%</span>
              <div class="product-card__price-stack">
                <span class="product-card__compare-price">₹3,299.00</span>
                <span class="product-card__sale-price">₹2,499.00</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>

  </main>

  <!-- ============ FOOTER ============ -->
  <footer class="footer">
    <div class="page-width footer__content-wrap">
      <div class="footer-layout">

        <!-- Left Side: Banner on Top + Info & Tagline on Bottom -->
        <div class="footer-left-area">
          <!-- Girls Banner -->
          <div class="footer-banner">
            <img src="../assets/footer.png" alt="Have You Seen My Sharam?" class="footer-banner__img">
          </div>

          <!-- Info & Tagline Row -->
          <div class="footer-left-row">
            <!-- Information -->
            <div class="footer-info">
              <h4 class="footer-info__title">♥ INFORMATION ♥</h4>
              <div class="footer-info__columns">
                <div class="footer-info__col">
                  <a href="../pages/about-us.html">About Us</a>
                  <a href="../pages/about-us.html">Our Story</a>
                  <a href="../pages/about-us.html">Our Promise</a>
                  <a href="../pages/in-the-news.html">Media/Press</a>
                  <a href="#">Affiliates/Wholesale</a>
                  <a href="#">Join our Team</a>
                </div>
                <div class="footer-info__col">
                  <a href="../pages/customer-services.html">Customer Service</a>
                  <a href="../pages/coupons.html">Discounts &amp; Deals</a>
                  <a href="../pages/customer-reviews.html">Reviews &amp; Testimonials</a>
                  <a href="../pages/customer-services.html">FAQ's (start here)</a>
                  <a href="#">Blog (IMB Sex Guide)</a>
                  <a href="../pages/in-the-news.html">In The News</a>
                </div>
              </div>
            </div>

            <!-- Tagline -->
            <div class="footer-tagline">
              <div class="footer-tagline__text">
                <span class="footer-tagline__hash">#</span>play<br>more<br><em>Shame</em><br>Less
              </div>
              <div class="footer-tagline__badge">
                <span class="brand-text brand-text--small">besharam<em>™</em></span>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Side: Logo + Social + Customer Center -->
        <div class="footer-right">
          <!-- Logo Badge -->
          <div class="footer-brand-badge">
            <span class="brand-text">besharam<em>™</em></span>
            <span class="footer-brand-badge__tagline">PLAY MORE SHAME LESS</span>
          </div>

          <!-- Social Icons -->
          <div class="footer-social">
            <a href="#" class="footer-social__icon" aria-label="Instagram">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
            </a>
            <a href="#" class="footer-social__icon" aria-label="Facebook">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            </a>
            <a href="#" class="footer-social__icon" aria-label="X">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
            <a href="#" class="footer-social__icon" aria-label="LinkedIn">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            </a>
            <a href="#" class="footer-social__icon" aria-label="YouTube">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
            </a>
            <a href="#" class="footer-social__icon" aria-label="Reddit">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 01-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 01.042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 014.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 01.14-.197.35.35 0 01.238-.042l2.906.617a1.214 1.214 0 011.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 00-.231.094.33.33 0 000 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 000-.462.342.342 0 00-.461 0c-.545.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 00-.206-.095z"/></svg>
            </a>
          </div>

          <!-- Customer Center -->
          <h4 class="footer-customer__title">★CUSTOMER CENTER★</h4>
          <div class="footer-customer__pills">
            <div class="footer-pills-row">
              <a href="../pages/customer-services.html" class="footer-pill">FAQ'S</a>
              <a href="../cart.html" class="footer-pill">TRACK ORDER</a>
              <a href="#" class="footer-pill">SCHEDULE CALL BACK</a>
              <a href="tel:+912248931870" class="footer-pill">CALL US</a>
            </div>
            <div class="footer-pills-row">
              <a href="mailto:hello@imbesharam.com" class="footer-pill">EMAIL US</a>
              <a href="#" class="footer-pill">VIP SUPPORT</a>
              <a href="#" class="footer-pill">LIVE CHAT</a>
              <a href="../pages/customer-services.html" class="footer-pill">RETURNS &amp; EXCHANGE</a>
            </div>
            <div class="footer-pills-row">
              <a href="../pages/customer-services.html" class="footer-pill">CANCEL MY ORDER</a>
            </div>
          </div>

          <!-- Contact Icons Row -->
          <div class="footer-contact-row">
            <a href="mailto:hi@imbesharam.com" class="footer-contact-item">
              <span class="footer-contact-item__icon">✉</span>
              <span>EMAIL</span>
            </a>
            <a href="tel:+912248931870" class="footer-contact-item">
              <span class="footer-contact-item__icon">📞</span>
              <span>CALL US</span>
            </a>
            <a href="#" class="footer-contact-item">
              <span class="footer-contact-item__icon">📲</span>
              <span>CALL BACK</span>
            </a>
            <a href="#" class="footer-contact-item">
              <span class="footer-contact-item__icon">💬</span>
              <span>LIVE CHAT</span>
            </a>
            <a href="#" class="footer-contact-item">
              <span class="footer-contact-item__icon">🟢</span>
              <span>WHATSAPP</span>
            </a>
          </div>

        </div>

      </div>
    </div>

    <!-- Trustpilot Bar -->
    <div class="footer-trustpilot">
      <div class="page-width footer-trustpilot__inner">
        <span class="footer-trustpilot__label">★ Trustpilot</span>
        <span class="footer-trustpilot__stars">
          <span class="tp-star">★</span>
          <span class="tp-star">★</span>
          <span class="tp-star">★</span>
          <span class="tp-star">★</span>
          <span class="tp-star">★</span>
        </span>
        <span class="footer-trustpilot__score">TrustScore 4.7 | 705 reviews</span>
      </div>
    </div>

    <!-- Shipping & Payments Bar -->
    <div class="footer-shipping">
      <div class="page-width footer-shipping__inner">
        <div class="footer-shipping__partners">
          <span class="footer-shipping__badge">BLUEDART</span>
          <span class="footer-shipping__badge">FEDEX</span>
          <span class="footer-shipping__badge">DELHIVERY</span>
          <span class="footer-shipping__badge">DHL</span>
          <span class="footer-shipping__badge">UPS</span>
        </div>
        <div class="footer-shipping__pills">
          <span class="footer-shipping__pill">SELF PICKUP</span>
          <span class="footer-shipping__pill">FREE SHIPPING</span>
          <span class="footer-shipping__pill">7 DAY RETURNS</span>
        </div>
        <div class="footer-shipping__payments">
          <span class="footer-pay">VISA</span>
          <span class="footer-pay">Mastercard</span>
          <span class="footer-pay">RuPay</span>
          <span class="footer-pay">UPI</span>
          <span class="footer-pay">COD</span>
          <span class="footer-pay">EMI</span>
          <span class="footer-pay">PayPal</span>
        </div>
      </div>
    </div>

    <!-- Bottom Legal Bar -->
    <div class="footer-bottom">
      <div class="page-width footer-bottom__inner">
        <div class="footer-bottom__links">
          <a href="../pages/about-us.html">Site Map</a>
          <span>|</span>
          <a href="../pages/privacy-policy.html">Privacy policy</a>
          <span>|</span>
          <a href="../pages/terms-and-conditions.html">Terms of service</a>
        </div>
        <div class="footer-bottom__flag">By Indians 🇮🇳 For Indians</div>
        <div class="footer-bottom__owner">Site Owned &amp; Operated by Happy Exports, India</div>
      </div>
    </div>

  </footer>

  <script src="../js/data.js"></script>
  <script src="../js/layout.js"></script>
  <script src="../js/collections.js"></script>
</body>
</html>`;
}

const collectionsDir = path.join(__dirname, '../collections');
COLLECTIONS_CONFIG.forEach(col => {
  const filePath = path.join(collectionsDir, `${col.handle}.html`);
  fs.writeFileSync(filePath, generateCollectionHtml(col), 'utf8');
  console.log(`Generated: ${col.handle}.html`);
});
