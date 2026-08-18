// ============================================================
// Homepage data — best sellers & reviews (mirrors the original)
// `real` is the live CDN image URL; label/from/to power the SVG
// fallback if the CDN ever blocks hotlinking.
// ============================================================

const CDN = "https://in.imbesharam.com/cdn/shop/";

const BEST_SELLERS = [
  {
    title: "SCKS Premium Suction Massager",
    vendor: "BESHARAM",
    handle: "scks-premium-suction-massager",
    reviews: 21,
    rating: 5.0,
    price: 2999,
    compareAt: 7499,
    badge: "HOT DEAL 🔥",
    emi: "750",
    discount: 60,
    delivery: "20 Aug - 25 Aug",
    img: { real: CDN + "files/scks.jpg?v=1774484769&width=500", label: "SCKS", from: "#3a0d24", to: "#EA1969" },
  },
  {
    title: "Sauce Cup Masturbator",
    vendor: "SAUCE",
    handle: "sauce-cup-masturbator",
    reviews: 54,
    rating: 5.0,
    price: 2999,
    compareAt: 4999,
    badge: "BEST SELLER",
    emi: "750",
    discount: 40,
    delivery: "20 Aug - 25 Aug",
    img: { real: CDN + "files/sauce-cup-masturbator-honey-sauce-product.jpg?v=1774403815&width=500", label: "Sauce", from: "#261313", to: "#c23a3a" },
  },
  {
    title: "B Swish Bwild Rechargeable Bunny Vibrator",
    vendor: "B SWISH",
    handle: "b-swish-bwild-rechargeable-bunny-vibrator",
    reviews: 15,
    rating: 5.0,
    price: 6399,
    compareAt: 8999,
    badge: "BEST SELLER",
    emi: "1600",
    discount: 30,
    delivery: "20 Aug - 25 Aug",
    img: { real: CDN + "files/2-2.jpg?v=1773342362&width=500", label: "B Swish", from: "#2a0f2b", to: "#a24fd6" },
  },
  {
    title: "Love to Love Rose Butt Plug",
    vendor: "LOVE TO LOVE",
    handle: "love-to-love-rose-butt-plug",
    reviews: 8,
    rating: 5.0,
    price: 2699,
    compareAt: 3099,
    badge: "BEST SELLER",
    emi: "675",
    discount: 13,
    delivery: "20 Aug - 25 Aug",
    img: { real: CDN + "files/love-to-love-open-roses-butt-plug-purple-s-size-product.jpg?v=1767828129&width=500", label: "Rose Plug", from: "#0f1630", to: "#4f7fd6" },
  },
  {
    title: "FPPR Vibrating Masturbator",
    vendor: "FPPR",
    handle: "fppr-vibrating-masturbator",
    reviews: 9,
    rating: 5.0,
    price: 3999,
    compareAt: 6299,
    badge: "HOT DEAL 🔥",
    emi: "1000",
    discount: 37,
    delivery: "20 Aug - 25 Aug",
    img: { real: CDN + "files/FPPR-two-sided-vibrating-stroker-box_main.jpg?v=1730149144&width=500", label: "FPPR", from: "#3a0d24", to: "#EA1969" },
  },
  {
    title: "Dixie Gen Z Flicking Massager",
    vendor: "GOOD VIBES",
    handle: "dixie-gen-z-flicking-massager",
    reviews: 12,
    rating: 5.0,
    price: 1999,
    compareAt: 3999,
    badge: "BEST SELLER",
    emi: "500",
    discount: 50,
    delivery: "20 Aug - 25 Aug",
    img: { real: CDN + "files/Dixie-Gen-Z-Flicking-Massager-lifestyle.jpg?v=1774581430&width=500", label: "Dixie", from: "#0f2b2a", to: "#108474" },
  },
  {
    title: "Dorcel Cup Masturbator",
    vendor: "DORCEL",
    handle: "dorcel-cup-masturbator",
    reviews: 10,
    rating: 4.9,
    price: 2499,
    compareAt: 3299,
    badge: "BEST SELLER",
    emi: "625",
    discount: 24,
    delivery: "20 Aug - 25 Aug",
    img: { real: CDN + "files/Dorcel-cup-masturbator-tight-main.jpg?v=1771034897&width=500", label: "Dorcel", from: "#2b1f0f", to: "#d6a04f" },
  },
  {
    title: "Joi Thrust 2 Dual Stimulation Vibrator",
    vendor: "HONEY PLAY BOX",
    handle: "joi-thrust-2",
    reviews: 7,
    rating: 5.0,
    price: 11899,
    compareAt: 15399,
    badge: "HOT DEAL 🔥",
    emi: "2975",
    discount: 23,
    delivery: "20 Aug - 25 Aug",
    img: { real: CDN + "files/hpb-joi-thrust-2-app-controlled-vibrator-main_1.jpg?v=1730328127&width=500", label: "Joi", from: "#2a0f2b", to: "#a24fd6" },
  },
  {
    title: "'Lipstick' Vibe 2.0 Discreet Massager",
    vendor: "GOOD VIBES",
    handle: "lipstick-vibe-2",
    reviews: 12,
    rating: 4.92,
    price: 1999,
    compareAt: 3999,
    badge: "BEST SELLER",
    emi: "500",
    discount: 50,
    delivery: "20 Aug - 25 Aug",
    img: { real: CDN + "files/Lipstick-vibe-2.0-Super-Discreet-Massager-Product-Intro.png?v=1774641398&width=500", label: "Lipstick", from: "#261313", to: "#c23a3a" },
  },
  {
    title: "Fleshlight® Quickshot Stamina Training Unit",
    vendor: "FLESHLIGHT",
    handle: "fleshlight-quickshot-stamina-training-unit",
    reviews: 20,
    rating: 4.95,
    price: 4999,
    compareAt: 9999,
    badge: "BEST SELLER",
    emi: "1250",
    discount: 50,
    delivery: "20 Aug - 25 Aug",
    img: { real: CDN + "products/fleshlight-quickshot-stamina-training-unit-2.jpg?v=1756343142&width=500", label: "Fleshlight", from: "#0f1630", to: "#4f7fd6" },
  },
  {
    title: "CRUIZR Rotating Masturbator",
    vendor: "CRUIZR",
    handle: "cruizr-rotating-masturbator",
    reviews: 7,
    rating: 4.86,
    price: 15399,
    compareAt: 17599,
    badge: "HOT DEAL 🔥",
    emi: "3850",
    discount: 13,
    delivery: "20 Aug - 25 Aug",
    img: { real: CDN + "products/CRUIZR-Rotating-Masturbator.jpg?v=1661457015&width=500", label: "CRUIZR", from: "#3a0d24", to: "#EA1969" },
  },
  {
    title: "Lovense LUSH 2 Wireless Smart Vibrator",
    vendor: "LOVENSE",
    handle: "lovense-lush-2",
    reviews: 33,
    rating: 4.88,
    price: 24999,
    compareAt: 34999,
    badge: "HOT DEAL 🔥",
    emi: "6250",
    discount: 29,
    delivery: "20 Aug - 25 Aug",
    img: { real: CDN + "files/lovense-lush-2-smart-vibrator-main.jpg?v=1720816289&width=500", label: "Lovense", from: "#0f2b2a", to: "#108474" },
  },
];

const REVIEWS = [
  {
    text: "I was looking for Anal Toy and came to Besharam website. I decided to chat with them and damn was amaze by the response I got. They are so helpful to guide you and help you select the perfect oy for you . Loved the support from them, especially Sonia, thank you so much.",
    author: "Praveen L",
    verified: "Verified Buyer"
  },
  {
    text: "This my 2nd review & my 3rd order with Besharam. They sell genuine sex toys, so I purchased couples of toys available in India - Fleshlight Girls Stoya & Adriana Chechik (one of the greatest inventions for men), and received in just 48 hrs in good packaging by Blue Dart. Thanks to IMbesharam!",
    author: "Tony T",
    verified: "Verified Buyer"
  },
  {
    text: "I was afraid to buy sex toy because of my experience with fake sites. But, when I landed at IMbesharam, I had to place my order. My order was delayed, so I had to contact their customer service team. They expedited the shipping and I received my order within 2 days with a free gift.",
    author: "Aditya S",
    verified: "Verified Buyer"
  },
  {
    text: "Premium quality, realistic feel, easy maintenance and delivered super fast in a plain, discreet box. Absolutely worth every rupee.",
    author: "John W",
    verified: "Verified Buyer"
  },
  {
    text: "Excellent customer support. I wanted delivery on a particular date and the team made it happen without any fuss. Packaging was 100% discreet.",
    author: "Lurya A",
    verified: "Verified Buyer"
  },
  {
    text: "Best website in India to buy full-size sex dolls. Received mine in excellent condition and on time. The team guided me through the whole process.",
    author: "Akash A",
    verified: "Verified Buyer"
  },
  {
    text: "One of a kind customer support — passionate, dedicated and proactive. They answer every query patiently and never judge. Highly recommended.",
    author: "Kirti G",
    verified: "Verified Buyer"
  },
  {
    text: "Amazing, genuine, and delivers what they promise. No need to go to other fraudulent sellers. Genuine products at fair prices.",
    author: "Gurtej S",
    verified: "Verified Buyer"
  }
];

const NEWS_ITEMS = [
  {
    title: "Offers Curated<br>Toys For Better<br>Intimacy",
    brandHtml: '<div class="brand-timesnow"><span class="tn-times">TIMES</span><span class="tn-now">NOW</span></div>',
    date: "25 Dec 2024"
  },
  {
    title: "Leading How<br>Indians Prioritise<br>Sexual Wellness",
    brandHtml: '<div class="brand-express">The Indian <em>EXPRESS</em></div>',
    date: "12 Dec 2024"
  },
  {
    title: "India’s First<br>Sexual Wellness<br>Brand",
    brandHtml: '<div class="brand-established">THE ESTABLISHED</div>',
    date: "26 Dec 2023"
  },
  {
    title: "Oldest &amp; Largest<br>Pleasure Toys<br>Store in India",
    brandHtml: '<div class="brand-bs">Business Standard</div>',
    date: "27 Dec 2025"
  },
  {
    title: "Leader in organised<br>adult wellness &amp;<br>pleasure market",
    brandHtml: '<div class="brand-et">THE ECONOMIC TIMES</div>',
    date: "20 Nov 2023"
  },
  {
    title: "India's biggest<br>online adult toy &amp;<br>wellness superstore",
    brandHtml: '<div class="brand-mint">mint</div>',
    date: "3 Mar 2022"
  }
];

// ---------- helpers ----------
function fmtINR(n) {
  return "₹" + n.toLocaleString("en-IN");
}

function starsHtml(rating) {
  const full = Math.round(rating);
  let s = "";
  for (let i = 0; i < 5; i++) s += i < full ? "★" : "☆";
  return s;
}
