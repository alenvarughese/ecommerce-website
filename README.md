# IMbesharam Clone

A high-fidelity multi-page clone of **https://in.imbesharam.com/** (India's #1 adult superstore) built with plain **HTML / CSS / JS**.

## How it's built

This is **not** a copy of the original theme's code (the Shopify Liquid source is private, and their CSS/JS are copyrighted). Instead, the homepage and all key pages were rebuilt from the live site:

- **Same structure & section order** — homepage sections (hero banner → circle chips → trust badges → Start Here → Top 10 → hashtags → collage → Best Sellers → gift-card → reviews → news → FAQ → story → brands → blog → footer).
- **Same design** — the dark `#26282C` theme, Quicksand font, 70px "ghost" section titles, the purple→pink gradient (`#9D70AF → #F188B7`), grayscale-to-color hovers, masonry Start Here grid, etc.
- **Same container size** — `--page-width` is `116rem` (1160px) with 70px side gutters, matching the live site's measured layout.
- **Same mega menu** — the real `list-mega-menu` structure with product counts, 3-per-row columns, promo image cards, gradient underline on hover and the gradient Sale pill.
- **Real images** — product photos, banner, brand circles and logos are **hotlinked from the original site's CDN** (`in.imbesharam.com/cdn/shop/...`), which is what makes it look identical. If the CDN blocks hotlinking, each image automatically falls back to a gradient placeholder.
- **All key pages cloned** — Collection pages (vibrators, fleshlights), product detail page, cart, about us, contact, customer services (FAQ), brands, coupons, news, and reviews.

## Run it

```bash
# any static server works, e.g.:
npx serve .
# or
python3 -m http.server 8000
```

> **Note:** New pages use `layout.js` to inject shared header/footer partials via `fetch()`. This requires a static server (not `file://`). The homepage (`index.html`) works standalone without a server.

## Project structure

```
imbesharam-clone/
├── index.html                     # homepage — all sections in the original order
├── cart.html                      # cart page with offers, trust badges, summary
│
├── collections/                   # 14 collection listing pages
│   ├── anniversary-sale.html      # anniversary collection with filters & banner
│   ├── vibrators.html             # vibrators collection
│   ├── masturbators.html          # male masturbators
│   ├── anal-toys.html             # anal toys collection
│   ├── dildos.html                # dildos collection
│   ├── fleshlights.html           # Fleshlight collection
│   ├── lovense.html               # smart toys collection
│   └── ... (sale, massagers, pumps, butt-plugs, cock-rings, bondage, strap-ons)
│
├── products/                      # 16 product detail pages (PDP)
│   ├── scks-premium-suction-massager.html
│   ├── sauce-cup-masturbator.html
│   ├── dorcel-cup-masturbator.html
│   ├── dixie-gen-z-flicking-massager.html
│   ├── lovense-lush-2.html
│   └── ... (all 16 products with sticky bar, modals, reviews & recommendations)
│
├── pages/                         # content / info pages
│   ├── about-us.html              # mission, story, promise, stats, awards, team
│   ├── contact-us.html            # WhatsApp, email, call, callback
│   ├── customer-services.html     # FAQ hub with accordion & category tabs
│   ├── brands.html                # 20+ brand logos grid
│   ├── coupons.html               # 6 real coupon codes + best deals
│   ├── in-the-news.html           # 6 press coverage cards
│   ├── customer-reviews.html      # rating summary + review cards
│   └── ... (sitemap, bdsm, custom-order, sex-toys-in-india)
│
├── partials/                      # shared header/footer (injected by layout.js)
│   ├── header.html                # age gate + utility bar + header + mega menu + mobile menu
│   └── footer.html                # full footer with links, social, trust, payments
│
├── css/
│   ├── styles.css                 # core design system, header, mega menu, homepage, footer (~2700 lines)
│   ├── pages.css                  # collection pages, filters, grid switcher, info pages
│   └── pdp.css                    # product detail page, sticky bar, modals, packaging steps
│
├── js/
│   ├── data.js                    # products catalog & data models
│   ├── main.js                    # homepage interactions (sliders, mega menu, age gate, etc.)
│   ├── layout.js                  # shared layout, cart count, mobile menu, search
│   ├── pdp.js                     # PDP galleries, sticky bar, write review & ask question modals
│   ├── collections.js             # collection sidebar filters, grid switcher, reviews carousel
│   ├── collections-data.js        # collections taxonomy and mock datasets
│   ├── pages.js                   # page interactions (FAQ accordion, tabs, coupons)
│   ├── generate-collections.js    # automated build generator for 14 collection pages
│   └── generate-pdp.js            # automated build generator for 16 product pages
│
├── assets/                        # banners, illustrations, packaging steps, videos
│   ├── anniversary_banner.jpg
│   ├── footer.png
│   ├── pack1.jpg ... pack4.jpg
│   ├── product1.png ... product4.png
│   ├── questions.png
│   ├── sunny.png
│   └── videos/
```

## Page details

### Homepage (`index.html`)
- Fully self-contained — no `layout.js` dependency, works on `file://`
- All 15+ sections in original order with real content and CDN images
- Mega menu with 3 main categories, subcategories, and promo images

### Collection Pages (`collections/vibrators.html`, `fleshlights.html`)
- Breadcrumb navigation, sub-category chips with product counts
- Filter bar with sort dropdown
- Product grid (24+ products each) with real names, prices, compare-at, ratings, badges
- Pagination, reviews section, SEO text

### Product Page (`products/satisfyer-pro-2-kiss-lipstick-vibrator.html`)
- **7 real CDN images** with thumbnail gallery
- Real price (₹4,399), compare price, -25% badge
- Besharam Promise badges (COD, Money Back, Self Pickup, Returns)
- Quantity stepper + Add to Cart
- 4-tab layout: Description / Product Specs / About Brand / Shipping & Returns
- Packaging steps section

### Cart Page (`cart.html`)
- Checkout step indicator (Cart → Information → Shipping → Payment)
- Gift wrap bar, delivery instructions
- Coupon offer section with copy-to-clipboard codes
- Order summary with free shipping, trust badges, secure checkout

### Info Pages
- **About Us**: Mission, stats (2013 / 1M+ orders / 4M traffic / #1 store), story, promise cards, awards, press quotes, team
- **Contact**: WhatsApp, email, call, callback cards
- **Customer Services**: FAQ accordion with 12 real Q&As, category filter tabs
- **Brands**: Logo grid (20+ brands) with grayscale-to-color hover
- **Coupons**: 6 real coupon codes with click-to-copy, best deals grid
- **In The News**: 6 press cards with brand logos and dates
- **Customer Reviews**: Rating summary (4.7/5), Trustpilot bar, 14+ review cards

## Design tokens

```css
--bg: #26282c          /* main background */
--accent: #ea1969       /* pink accent */
--gradient: #9d70af → #f188b7   /* purple→pink gradient */
--font: "Quicksand"     /* main typeface */
--page-width: 1160px    /* max content width */
```

## Important notes

- **For personal/learning use only.** Branding, copy and images belong to IMbesharam. If you plan to publish or sell this, replace the branding, text and images.
- The clone depends on the original site's CDN for images; if they block hotlinking, swap in your own images (the fallback placeholders show automatically until you do).
- New pages (`collections/`, `products/`, `pages/`) use `layout.js` to dynamically load shared header/footer from `partials/`. This requires a static server — `index.html` works standalone.
- Product/collection data is real and matches the live site as of August 2026. Prices and availability may change.
