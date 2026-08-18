const fs = require('fs');
const path = require('path');

const PRODUCTS_DATA = [
  {
    handle: "scks-premium-suction-massager",
    title: "SCKS Premium Suction Massager",
    vendor: "Besharam",
    category: "Vibrators",
    categoryUrl: "../collections/vibrators.html",
    price: 2999,
    compareAt: 7499,
    discount: 60,
    reviews: 21,
    rating: "5.0",
    badge: "HOT DEAL 🔥",
    emi: "750",
    summary: "Suction clitoral massager with wide mouth, 12 modes, and one-button control for focused air-pulse pleasure. Compact silicone body, 100-minute runtime, and included lube make it beginner-friendly but powerful.",
    desc1: "When everything sucks your way, grab a SCKS to make your day.",
    desc2: "SCKS as the name says, is a massager that has just one JOB, 'To SUCK'. And it does this job very very good. We won't make claims that you will orgasm in 90 seconds but if you do, come back & give us a hi-five. If it didn't, don't worry, you have 99 more mins to try, either ways your orgasm is guaranteed.",
    descMore: "Your favorite Indian brands, Sangya and Besharam, have teamed up to give you an experience you will remember for a long long time. Crafted with ultra-soft body-safe medical grade silicone, intuitive ergonomic grip, IPX7 waterproofing for shower & bath adventures, and USB magnetic rapid charging.",
    images: [
      "../assets/product1.png",
      "../assets/product2.png",
      "../assets/product3.png",
      "../assets/product4.png",
      "https://in.imbesharam.com/cdn/shop/files/scks.jpg?v=1774484769&width=800",
      "https://in.imbesharam.com/cdn/shop/files/scks-2.jpg?v=1774484769&width=800",
      "https://in.imbesharam.com/cdn/shop/files/scks-3.jpg?v=1774484769&width=800",
      "https://in.imbesharam.com/cdn/shop/files/scks-4.jpg?v=1774484769&width=800"
    ],
    features: [
      { title: "12 frequencies", desc: "Find YOUR vibe with 12 frequencies to match your every mood", img: "../assets/product1.png" },
      { title: "Powerful suction effect", desc: "Clitoral orgasms have never been easier — feel the magic of powerful suction like a warm kiss", img: "../assets/product2.png" },
      { title: "Rechargeable", desc: "Easy to charge with USB charging cable. A quick 60 minute charge gives you up to 100 minutes of non-stop pleasure", img: "../assets/product3.png" },
      { title: "Waterproof", desc: "Perfect for shower fun and easy to clean under running water", img: "../assets/product4.png" }
    ]
  },
  {
    handle: "sauce-cup-masturbator",
    title: "Sauce Cup Masturbator",
    vendor: "SAUCE",
    category: "Masturbators",
    categoryUrl: "../collections/masturbators.html",
    price: 2999,
    compareAt: 4999,
    discount: 40,
    reviews: 54,
    rating: "5.0",
    badge: "BEST SELLER",
    emi: "750",
    summary: "Discreet pocket cup masturbator with premium ribbed interior and ultra-soft realistic texture for intense sensation.",
    desc1: "The Sauce Cup Masturbator redefines realistic sensation in a compact, portable design.",
    desc2: "Engineered with super-stretch textured sleeves and adjustable internal suction pressure. Easy to clean, 100% waterproof, and completely discreet for storage and travel.",
    descMore: "Features multiple internal spiral ribs, textured nodules, and high-elasticity cyber-skin that adjusts to all sizes comfortably.",
    images: [
      "../assets/product2.png",
      "../assets/product1.png",
      "../assets/product3.png",
      "../assets/product4.png",
      "https://in.imbesharam.com/cdn/shop/files/sauce-cup-masturbator-honey-sauce-product.jpg?v=1774403815&width=800"
    ],
    features: [
      { title: "Ultra Soft Material", desc: "Medical grade cyber-skin offers warm realistic pleasure", img: "../assets/product2.png" },
      { title: "Internal Suction Control", desc: "Air release valve allows custom squeeze and suction strength", img: "../assets/product1.png" },
      { title: "Compact & Discreet", desc: "Looks like a modern coffee tumbler for 100% private storage", img: "../assets/product3.png" },
      { title: "Easy To Clean", desc: "Removable inner sleeve rinses clean in seconds under warm water", img: "../assets/product4.png" }
    ]
  },
  {
    handle: "b-swish-bwild-rechargeable-bunny-vibrator",
    title: "B Swish Bwild Rechargeable Bunny Vibrator",
    vendor: "B SWISH",
    category: "Vibrators",
    categoryUrl: "../collections/vibrators.html",
    price: 6399,
    compareAt: 8999,
    discount: 30,
    reviews: 15,
    rating: "5.0",
    badge: "BEST SELLER",
    emi: "1600",
    summary: "Dual stimulation rabbit vibrator featuring flexible clitoral bunny ears and a powerful shaft with 5 thrilling vibration speeds.",
    desc1: "Experience mind-blowing dual stimulation with the iconic B Swish Bwild Rechargeable Bunny.",
    desc2: "Designed with velvety soft silicone, ergonomic curves, and whisper-quiet motors that deliver deep rumbly vibrations right where you need them most.",
    descMore: "IPX7 waterproof for bath and shower play. Features a white backlit LED button and magnetic USB fast charging.",
    images: [
      "../assets/product3.png",
      "../assets/product1.png",
      "../assets/product2.png",
      "../assets/product4.png",
      "https://in.imbesharam.com/cdn/shop/files/2-2.jpg?v=1773342362&width=800"
    ],
    features: [
      { title: "Dual Stimulation", desc: "Simultaneous G-spot and clitoral arousal with independent bunny ears", img: "../assets/product3.png" },
      { title: "5 Speed Settings", desc: "From gentle teasing pulses to intense toe-curling climaxes", img: "../assets/product1.png" },
      { title: "USB Rechargeable", desc: "Long-lasting lithium battery with magnetic fast charging", img: "../assets/product2.png" },
      { title: "100% Waterproof", desc: "Fully submersible for luxury bath and shower sessions", img: "../assets/product4.png" }
    ]
  },
  {
    handle: "love-to-love-rose-butt-plug",
    title: "Love to Love Rose Butt Plug",
    vendor: "LOVE TO LOVE",
    category: "Anal Toys",
    categoryUrl: "../collections/anal-toys.html",
    price: 2699,
    compareAt: 3099,
    discount: 13,
    reviews: 8,
    rating: "5.0",
    badge: "BEST SELLER",
    emi: "675",
    summary: "Elegant beginner-friendly silicone anal plug with decorative blooming rose base and tapered tip for smooth insertion.",
    desc1: "A gorgeous combination of sensual romance and backdoor bliss.",
    desc2: "The Love to Love Rose Butt Plug features a seamless satin-finish silicone body, narrow tapered tip for effortless insertion, and a stunning jeweled rose flared base for total safety.",
    descMore: "Crafted from 100% non-porous hypoallergenic silicone. Body safe, waterproof, and compatible with all water-based lubricants.",
    images: [
      "../assets/product4.png",
      "../assets/product1.png",
      "../assets/product2.png",
      "../assets/product3.png",
      "https://in.imbesharam.com/cdn/shop/files/love-to-love-open-roses-butt-plug-purple-s-size-product.jpg?v=1767828129&width=800"
    ],
    features: [
      { title: "Tapered Tip", desc: "Effortless and comfortable beginner-friendly insertion", img: "../assets/product4.png" },
      { title: "Flared Rose Base", desc: "Stunning floral base ensures safe wear and easy retrieval", img: "../assets/product1.png" },
      { title: "Satin Silicone", desc: "Ultra-smooth body-safe silicone feels luxurious on skin", img: "../assets/product2.png" },
      { title: "Waterproof", desc: "Easy cleanup and great for steamy shower play", img: "../assets/product3.png" }
    ]
  },
  {
    handle: "fppr-vibrating-masturbator",
    title: "FPPR Vibrating Masturbator",
    vendor: "FPPR",
    category: "Masturbators",
    categoryUrl: "../collections/masturbators.html",
    price: 3999,
    compareAt: 6299,
    discount: 37,
    reviews: 9,
    rating: "5.0",
    badge: "HOT DEAL 🔥",
    emi: "1000",
    summary: "Two-sided textured vibrating stroker with multi-frequency bullet motor and dual entry tunnels for maximum versatility.",
    desc1: "Double the pleasure with dual textured entry tunnels and high-power vibration.",
    desc2: "The FPPR Vibrating Stroker features two unique internal ribbing patterns and an integrated vibrating bullet that sends tingling sensations straight through your shaft.",
    descMore: "Ultra-stretch TPR material hugs snugly while allowing effortless stroking. Removable motor for easy washing.",
    images: [
      "../assets/product1.png",
      "../assets/product2.png",
      "../assets/product3.png",
      "../assets/product4.png",
      "https://in.imbesharam.com/cdn/shop/files/FPPR-two-sided-vibrating-stroker-box_main.jpg?v=1730149144&width=800"
    ],
    features: [
      { title: "Dual Tunnels", desc: "Two distinct textured passages for varied sensations", img: "../assets/product1.png" },
      { title: "High-Power Motor", desc: "Multiple vibration speeds and pulse patterns", img: "../assets/product2.png" },
      { title: "Ergonomic Grip", desc: "Textured outer casing prevents slipping during intense use", img: "../assets/product3.png" },
      { title: "Discreet Box", desc: "Arrives in sleek protective packaging with discreet courier box", img: "../assets/product4.png" }
    ]
  },
  {
    handle: "dixie-gen-z-flicking-massager",
    title: "Dixie Gen Z Flicking Massager",
    vendor: "GOOD VIBES",
    category: "Vibrators",
    categoryUrl: "../collections/vibrators.html",
    price: 1999,
    compareAt: 3999,
    discount: 50,
    reviews: 12,
    rating: "5.0",
    badge: "BEST SELLER",
    emi: "500",
    summary: "Innovative tongue-mimicking flicking massager for rapid clitoral stimulation in a compact travel-friendly palm size.",
    desc1: "Experience the sensation of an oral encounter at the touch of a button.",
    desc2: "The Dixie Gen Z Massager features a flexible silicone flicking tongue that replicates oral intimacy with 10 dynamic rhythm patterns.",
    descMore: "Whisper-quiet motor, magnetic charging, and 100% waterproof construction make it the ultimate discreet bedside companion.",
    images: [
      "../assets/product2.png",
      "../assets/product1.png",
      "../assets/product3.png",
      "../assets/product4.png",
      "https://in.imbesharam.com/cdn/shop/files/Dixie-Gen-Z-Flicking-Massager-lifestyle.jpg?v=1774581430&width=800"
    ],
    features: [
      { title: "Oral Flicking Tongue", desc: "Realistic rapid flicking action mimics oral pleasure", img: "../assets/product2.png" },
      { title: "10 Rhythm Modes", desc: "Custom patterns from soft flutter to intense pulsation", img: "../assets/product1.png" },
      { title: "Palm-Sized", desc: "Ultra-compact and discreet for effortless travel", img: "../assets/product3.png" },
      { title: "Waterproof IPX7", desc: "Safe for shower and tub adventures", img: "../assets/product4.png" }
    ]
  },
  {
    handle: "dorcel-cup-masturbator",
    title: "Dorcel Cup Masturbator",
    vendor: "DORCEL",
    category: "Masturbators",
    categoryUrl: "../collections/masturbators.html",
    price: 2499,
    compareAt: 3299,
    discount: 24,
    reviews: 10,
    rating: "4.9",
    badge: "BEST SELLER",
    emi: "625",
    summary: "French luxury ribbed masturbator with tight canal constriction and adjustable air intake valve for tailored suction.",
    desc1: "Brought to you by Europe's premier adult luxury house Marc Dorcel.",
    desc2: "Features an intensely ribbed internal labyrinth that grips tightly from base to tip. Turn the bottom dial to increase vacuum suction.",
    descMore: "Made of silky, skin-safe elastomer. Easily removable sleeve allows quick and hygienic cleaning.",
    images: [
      "../assets/product3.png",
      "../assets/product1.png",
      "../assets/product2.png",
      "../assets/product4.png",
      "https://in.imbesharam.com/cdn/shop/files/Dorcel-cup-masturbator-tight-main.jpg?v=1771034897&width=800"
    ],
    features: [
      { title: "Tight Constriction", desc: "Intense textured interior creates tight realistic grip", img: "../assets/product3.png" },
      { title: "Vacuum Dial", desc: "Adjustable suction valve on base for personalized pressure", img: "../assets/product1.png" },
      { title: "Discreet Case", desc: "Sleek European design looks like high-end grooming gear", img: "../assets/product2.png" },
      { title: "Reusable & Durable", desc: "High-grade materials built for long-lasting performance", img: "../assets/product4.png" }
    ]
  },
  {
    handle: "joi-thrust-2",
    title: "Joi Thrust 2 Dual Stimulation Vibrator",
    vendor: "HONEY PLAY BOX",
    category: "Vibrators",
    categoryUrl: "../collections/vibrators.html",
    price: 11899,
    compareAt: 15399,
    discount: 23,
    reviews: 7,
    rating: "5.0",
    badge: "HOT DEAL 🔥",
    emi: "2975",
    summary: "App-controlled automatic thrusting and heating rabbit vibrator with wireless remote and smart orgasm modes.",
    desc1: "The future of automated pleasure is here with automated thrusting technology.",
    desc2: "Joi Thrust 2 features motorized back-and-forth thrusting action combined with simultaneous clitoral suction and soothing 42°C warming.",
    descMore: "Connect to the smartphone app for long-distance partner control, music sync, and custom vibration scripting.",
    images: [
      "../assets/product4.png",
      "../assets/product1.png",
      "../assets/product2.png",
      "../assets/product3.png",
      "https://in.imbesharam.com/cdn/shop/files/hpb-joi-thrust-2-app-controlled-vibrator-main_1.jpg?v=1730328127&width=800"
    ],
    features: [
      { title: "Auto-Thrusting", desc: "Motorized shaft thrusts up to 180 times per minute", img: "../assets/product4.png" },
      { title: "Smart Warming", desc: "Heats to natural 42°C body temperature in seconds", img: "../assets/product1.png" },
      { title: "App Controlled", desc: "Control from across the room or across the globe", img: "../assets/product2.png" },
      { title: "Whisper Quiet", desc: "High-torque stealth motor operates under 50dB", img: "../assets/product3.png" }
    ]
  },
  {
    handle: "lipstick-vibe-2",
    title: "'Lipstick' Vibe 2.0 Discreet Massager",
    vendor: "GOOD VIBES",
    category: "Vibrators",
    categoryUrl: "../collections/vibrators.html",
    price: 1999,
    compareAt: 3999,
    discount: 50,
    reviews: 12,
    rating: "4.92",
    badge: "BEST SELLER",
    emi: "500",
    summary: "Super discreet pocket vibrator disguised as an elegant designer lipstick with 10 powerful vibration modes.",
    desc1: "The world's most glamorous secret pleasure tool.",
    desc2: "Looks and feels exactly like high-end luxury lipstick, but conceals a powerful vibrating bullet motor with 10 pleasure modes.",
    descMore: "Toss it in your purse or cosmetic pouch with total confidence. 100% waterproof and USB rechargeable.",
    images: [
      "../assets/product1.png",
      "../assets/product2.png",
      "../assets/product3.png",
      "../assets/product4.png",
      "https://in.imbesharam.com/cdn/shop/files/Lipstick-vibe-2.0-Super-Discreet-Massager-Product-Intro.png?v=1774641398&width=800"
    ],
    features: [
      { title: "100% Discreet Design", desc: "Disguised as designer lipstick with snap-on cap", img: "../assets/product1.png" },
      { title: "10 Vibration Modes", desc: "Versatile speeds from subtle purr to powerful pulsation", img: "../assets/product2.png" },
      { title: "Travel Ready", desc: "Fits in any purse or pocket for pleasure on the go", img: "../assets/product3.png" },
      { title: "USB Rechargeable", desc: "Discreet magnetic USB charger included", img: "../assets/product4.png" }
    ]
  },
  {
    handle: "fleshlight-quickshot-stamina-training-unit",
    title: "Fleshlight® Quickshot Stamina Training Unit",
    vendor: "FLESHLIGHT",
    category: "Masturbators",
    categoryUrl: "../collections/masturbators.html",
    price: 4999,
    compareAt: 9999,
    discount: 50,
    reviews: 20,
    rating: "4.95",
    badge: "BEST SELLER",
    emi: "1250",
    summary: "Authentic patented SuperSkin™ stamina training stroker with open-ended design for partner play and solo mastery.",
    desc1: "The gold standard in male intimacy training from the inventors of Fleshlight.",
    desc2: "Features the patented SuperSkin material and an open-ended compact design that lets you see and control every millimeter of penetration.",
    descMore: "Great for solo stamina workouts or paired with oral intimacy. Cleans easily under running water with Renewing Powder.",
    images: [
      "../assets/product2.png",
      "../assets/product1.png",
      "../assets/product3.png",
      "../assets/product4.png",
      "https://in.imbesharam.com/cdn/shop/products/fleshlight-quickshot-stamina-training-unit-2.jpg?v=1756343142&width=800"
    ],
    features: [
      { title: "Patented SuperSkin™", desc: "Feels virtually identical to natural human skin", img: "../assets/product2.png" },
      { title: "Open-Ended Design", desc: "Allows full stroke visibility and partner play versatility", img: "../assets/product1.png" },
      { title: "Stamina Training", desc: "Helps build endurance and delay ejaculation effectively", img: "../assets/product3.png" },
      { title: "100% Authentic", desc: "Official authorized Indian stock with tamper-proof seal", img: "../assets/product4.png" }
    ]
  },
  {
    handle: "cruizr-rotating-masturbator",
    title: "CRUIZR Rotating Masturbator",
    vendor: "CRUIZR",
    category: "Masturbators",
    categoryUrl: "../collections/masturbators.html",
    price: 15399,
    compareAt: 17599,
    discount: 13,
    reviews: 7,
    rating: "4.86",
    badge: "HOT DEAL 🔥",
    emi: "3850",
    summary: "High-tech hands-free automatic rotating and vibrating masturbator with 360° bead rotation and voice interactivity.",
    desc1: "Hands-free luxury performance engineered for maximum pleasure.",
    desc2: "CRUIZR features 360-degree rotating beads that swirl along the entire length of your penis, combined with 10 vibration frequencies and warm thermal heating.",
    descMore: "Features a heavy-duty suction mount for hands-free positioning on any smooth surface. Includes audio headphones socket.",
    images: [
      "../assets/product3.png",
      "../assets/product1.png",
      "../assets/product2.png",
      "../assets/product4.png",
      "https://in.imbesharam.com/cdn/shop/products/CRUIZR-Rotating-Masturbator.jpg?v=1661457015&width=800"
    ],
    features: [
      { title: "360° Rotating Beads", desc: "Mechanical orbital beads create continuous swirling sensations", img: "../assets/product3.png" },
      { title: "Thermal Warming", desc: "Internal chamber warms to a soothing 40°C", img: "../assets/product1.png" },
      { title: "Hands-Free Suction Base", desc: "Mounts securely to tiles, desks, and headboards", img: "../assets/product2.png" },
      { title: "Interactive Audio", desc: "Connect headphones for immersive sensory experience", img: "../assets/product4.png" }
    ]
  },
  {
    handle: "lovense-lush-2",
    title: "Lovense LUSH 2 Wireless Smart Vibrator",
    vendor: "LOVENSE",
    category: "Vibrators",
    categoryUrl: "../collections/vibrators.html",
    price: 24999,
    compareAt: 34999,
    discount: 29,
    reviews: 33,
    rating: "4.88",
    badge: "HOT DEAL 🔥",
    emi: "6250",
    summary: "World-famous wearable smart Bluetooth bullet vibrator with long-range partner app control and whisper-silent motor.",
    desc1: "The most awarded and popular app-controlled vibrator on the planet.",
    desc2: "Lovense LUSH 2 fits comfortably inside for hands-free public or private wear, controlled via Bluetooth or internet across any distance.",
    descMore: "Sync vibrations to music, sound levels, or let your partner take full control from across the table or across continents.",
    images: [
      "../assets/product4.png",
      "../assets/product1.png",
      "../assets/product2.png",
      "../assets/product3.png",
      "https://in.imbesharam.com/cdn/shop/files/lovense-lush-2-smart-vibrator-main.jpg?v=1720816289&width=800"
    ],
    features: [
      { title: "Long-Range App Control", desc: "Partners can control vibrations from anywhere in the world", img: "../assets/product4.png" },
      { title: "Wearable Comfort", desc: "Ergonomic curved antenna stays hidden and secure inside panties", img: "../assets/product1.png" },
      { title: "Whisper Quiet", desc: "Super silent motor produces under 43dB for total public discretion", img: "../assets/product2.png" },
      { title: "Magnetic Fast Charge", desc: "Up to 3 hours of continuous runtime on a single charge", img: "../assets/product3.png" }
    ]
  },
  {
    handle: "lovense-lush-3-smart-vibrator",
    title: "Lovense LUSH 3 Wireless Smart Vibrator",
    vendor: "LOVENSE",
    category: "Vibrators",
    categoryUrl: "../collections/vibrators.html",
    price: 27999,
    compareAt: 39999,
    discount: 30,
    reviews: 42,
    rating: "5.0",
    badge: "HOT DEAL 🔥",
    emi: "7000",
    summary: "Upgraded antenna and redesigned tail for even stronger Bluetooth connectivity and magnetic charging port.",
    desc1: "The newest generation of the iconic Lovense Lush series.",
    desc2: "Features a redesigned fixed tail that hugs your body more securely, upgraded magnetic charging port, and reinforced Bluetooth 5.0 antenna.",
    descMore: "Sync to sound, video games, or let partners command vibrations from across the room or across the globe.",
    images: [
      "../assets/product1.png",
      "../assets/product2.png",
      "../assets/product3.png",
      "../assets/product4.png",
      "https://in.imbesharam.com/cdn/shop/files/lovense-lush-2-smart-vibrator-main.jpg?v=1720816289&width=800"
    ],
    features: [
      { title: "Enhanced Tail Design", desc: "Fixed curvature provides deeper G-spot contact and stays in place", img: "../assets/product1.png" },
      { title: "Magnetic Charging", desc: "100% waterproof seamless charging port", img: "../assets/product2.png" },
      { title: "Ultra Bluetooth Range", desc: "Up to 40% stronger connection stability", img: "../assets/product3.png" },
      { title: "Whisper Stealth", desc: "Almost completely silent operation in public", img: "../assets/product4.png" }
    ]
  },
  {
    handle: "fifty-shades-g-spot-rabbit-vibrator",
    title: "Fifty Shades of Grey Greedy Girl G-Spot Rabbit Vibrator",
    vendor: "FIFTY SHADES",
    category: "Vibrators",
    categoryUrl: "../collections/vibrators.html",
    price: 8499,
    compareAt: 12999,
    discount: 35,
    reviews: 18,
    rating: "4.9",
    badge: "BEST SELLER",
    emi: "2125",
    summary: "Official Fifty Shades of Grey dual vibrating rabbit with curved G-spot shaft and flexible clitoral tickler.",
    desc1: "Indulge in official Fifty Shades of Grey luxury.",
    desc2: "Greedy Girl delivers dual-motor stimulation with independent speed controls for both the G-spot shaft and external bunny ears.",
    descMore: "Sleek metallic chrome detailing, silky body-safe silicone, and travel lock feature.",
    images: [
      "../assets/product2.png",
      "../assets/product1.png",
      "../assets/product3.png",
      "../assets/product4.png",
      "https://in.imbesharam.com/cdn/shop/files/2-2.jpg?v=1773342362&width=800"
    ],
    features: [
      { title: "Dual Motors", desc: "Independent control over shaft and clitoral tickler", img: "../assets/product2.png" },
      { title: "Curved G-Spot Tip", desc: "Targets internal sweet spots with precision", img: "../assets/product1.png" },
      { title: "Travel Lock", desc: "Prevents accidental activation in luggage", img: "../assets/product3.png" },
      { title: "Waterproof IPX7", desc: "Submersible for luxury bath experiences", img: "../assets/product4.png" }
    ]
  },
  {
    handle: "satisfyer-double-joy-couples-vibrator",
    title: "Satisfyer Double Joy Couple's Vibrator",
    vendor: "SATISFYER",
    category: "Vibrators",
    categoryUrl: "../collections/vibrators.html",
    price: 5499,
    compareAt: 7999,
    discount: 31,
    reviews: 26,
    rating: "4.95",
    badge: "BEST SELLER",
    emi: "1375",
    summary: "App-enabled U-shaped flexible couple's vibrator worn during intercourse for simultaneous dual partner stimulation.",
    desc1: "Elevate partner intimacy to breathtaking new heights.",
    desc2: "The Satisfyer Double Joy is worn during lovemaking, stimulating the woman's G-spot and clitoris while giving the partner thrilling shaft vibration.",
    descMore: "Connect via Satisfyer Connect app to create custom vibration playlists or let your partner control it from afar.",
    images: [
      "../assets/product3.png",
      "../assets/product1.png",
      "../assets/product2.png",
      "../assets/product4.png",
      "https://in.imbesharam.com/cdn/shop/files/dixie-lifestyle.jpg?width=800"
    ],
    features: [
      { title: "Worn During Sex", desc: "Simultaneous pleasure for both partners during penetration", img: "../assets/product3.png" },
      { title: "Bluetooth App Control", desc: "Unlimited vibration patterns and internet control", img: "../assets/product1.png" },
      { title: "Dual Powerful Motors", desc: "Two high-intensity motors in tip and base", img: "../assets/product2.png" },
      { title: "Body-Friendly Silicone", desc: "Silky soft medical silicone flexes to all body shapes", img: "../assets/product4.png" }
    ]
  },
  {
    handle: "satisfyer-pro-2-kiss-lipstick-vibrator",
    title: "Satisfyer Pro 2 Air-Pulse Clitoral Stimulator",
    vendor: "SATISFYER",
    category: "Vibrators",
    categoryUrl: "../collections/vibrators.html",
    price: 4999,
    compareAt: 7999,
    discount: 38,
    reviews: 65,
    rating: "5.0",
    badge: "BEST SELLER",
    emi: "1250",
    summary: "The world's bestselling touchless Air-Pulse pressure wave stimulator with whisper quiet technology.",
    desc1: "The gold standard in clitoral orgasms worldwide.",
    desc2: "Uses touchless pressure waves to gently suck and massage without direct contact, preventing overstimulation and delivering explosive climaxes.",
    descMore: "11 pressure wave intensities, whisper-silent technology, waterproof IPX7 rating, and magnetic USB charger.",
    images: [
      "../assets/product4.png",
      "../assets/product1.png",
      "../assets/product2.png",
      "../assets/product3.png",
      "https://in.imbesharam.com/cdn/shop/files/scks.jpg?v=1774484769&width=800"
    ],
    features: [
      { title: "Air-Pulse Technology", desc: "Touchless pressure waves stimulate deep internal clitoral nerves", img: "../assets/product4.png" },
      { title: "11 Intensities", desc: "Gentle tingling to explosive suction intensity", img: "../assets/product1.png" },
      { title: "Whisper Quiet", desc: "Stealth motor for peaceful private use", img: "../assets/product2.png" },
      { title: "100% Waterproof", desc: "Enjoy in the bathtub or shower with effortless cleaning", img: "../assets/product3.png" }
    ]
  }
];

function generateHtml(p) {
  const thumbsHtml = p.images.map((img, i) => `          <div class="pdp-thumb ${i === 0 ? 'active' : ''}"><img src="${img}" onerror="this.src='../assets/product${(i % 4) + 1}.png'" alt="${p.title} ${i+1}"></div>`).join('\n');
  const mainImgsHtml = p.images.map((img, i) => `          <div class="pdp-main-img-box">
            ${i === 0 ? `<span class="pdp-badge-hot">${p.badge}</span><button class="pdp-wishlist-btn" aria-label="Add to wishlist">♡</button>` : ''}
            <img src="${img}" onerror="this.src='../assets/product${(i % 4) + 1}.png'" alt="${p.title}">
          </div>`).join('\n');

  const featuresHtml = p.features.map(f => `        <div class="pdp-feature-card">
          <div class="pdp-feature-media">
            <img src="${f.img}" onerror="this.src='../assets/product1.png'" alt="${f.title}">
          </div>
          <div class="pdp-feature-body">
            <h3 class="pdp-feature-title">${f.title}</h3>
            <p class="pdp-feature-desc">${f.desc}</p>
          </div>
        </div>`).join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${p.title} | Buy Online | IMbesharam.com India</title>
  <meta name="description" content="Buy ${p.title} online in India at IMbesharam.com. Discreet packaging, 24hr express delivery & COD available.">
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
    <nav class="pdp-breadcrumb">
      <a href="../index.html">Home</a>
      <span class="sep">›</span>
      <a href="${p.categoryUrl}">${p.category}</a>
      <span class="sep">›</span>
      <span class="current">${p.title}</span>
    </nav>

    <!-- SECTION 1: PDP Main Section -->
    <div class="pdp-main" data-base-price="${p.price}" data-compare-price="${p.compareAt}">
      
      <!-- Gallery Column -->
      <div class="pdp-gallery-wrap">
        <div class="pdp-thumbs">
${thumbsHtml}
        </div>

        <div class="pdp-main-images">
${mainImgsHtml}
        </div>
      </div>

      <!-- Buy Box Column -->
      <div class="pdp-buybox">
        
        <div class="pdp-vendor-row">
          <span class="pdp-vendor">${p.vendor}</span>
          <span class="pdp-stock">In stock</span>
        </div>

        <h1 class="pdp-title">${p.title}</h1>

        <div class="pdp-meta-row">
          <span class="pdp-ships-flag">Ships from 🇮🇳</span>
          <div class="pdp-stars-rating">
            <span class="pdp-stars">★★★★★</span>
            <span class="pdp-reviews-count">${p.reviews}</span>
          </div>
        </div>

        <p class="pdp-short-desc">${p.summary}</p>

        <div class="pdp-price-box">
          <span class="pdp-discount-badge">-${p.discount}%</span>
          <span class="pdp-compare-price">₹${p.compareAt.toLocaleString('en-IN')}.00</span>
          <span class="pdp-sale-price">₹${p.price.toLocaleString('en-IN')}.00</span>
        </div>

        <div class="pdp-emi-card">
          <div class="pdp-emi-text">
            <span class="badge-new">NEW</span> or <strong>₹${p.emi}</strong>/month (4 months)
            <span class="pdp-emi-sub">0% EMI on ⚡UPI | snapmint</span>
          </div>
          <button class="pdp-emi-btn">BUY ON EMI</button>
        </div>

        <!-- Complete the Experience -->
        <div class="pdp-addons">
          <h4 class="pdp-addons__title">Complete the experience</h4>
          
          <div class="pdp-addon-item">
            <input type="checkbox" class="pdp-addon-checkbox" data-price="1499" data-compare="2199" id="addon1">
            <img src="../assets/product1.png" alt="EasyGlide Lubricant" class="pdp-addon-img">
            <div class="pdp-addon-info">
              <span class="pdp-addon-name">EasyGlide Water Based Lubricant</span>
              <a href="#" class="pdp-addon-view">View Details</a>
            </div>
            <div class="pdp-addon-prices">
              <span class="pdp-addon-compare">₹2,199.00</span>
              <span class="pdp-addon-sale">₹1,499.00</span>
            </div>
          </div>

          <div class="pdp-addon-item">
            <input type="checkbox" class="pdp-addon-checkbox" data-price="999" data-compare="1199" id="addon2">
            <img src="../assets/product2.png" alt="JO Toy Cleaner" class="pdp-addon-img">
            <div class="pdp-addon-info">
              <span class="pdp-addon-name">JO® Toy Cleaner 1.7 oz</span>
              <a href="#" class="pdp-addon-view">View Details</a>
            </div>
            <div class="pdp-addon-prices">
              <span class="pdp-addon-compare">₹1,199.00</span>
              <span class="pdp-addon-sale">₹999.00</span>
            </div>
          </div>

          <div class="pdp-addon-item">
            <input type="checkbox" class="pdp-addon-checkbox" data-price="1799" data-compare="2599" id="addon3">
            <img src="../assets/product3.png" alt="Bijoux Indiscrets Balm" class="pdp-addon-img">
            <div class="pdp-addon-info">
              <span class="pdp-addon-name">Bijoux Indiscrets Slow Sex Clitoral Balm</span>
              <a href="#" class="pdp-addon-view">View Details</a>
            </div>
            <div class="pdp-addon-prices">
              <span class="pdp-addon-compare">₹2,599.00</span>
              <span class="pdp-addon-sale">₹1,799.00</span>
            </div>
          </div>
        </div>

        <!-- Quantity & Live Price -->
        <div class="pdp-qty-total-row">
          <div class="pdp-stepper">
            <button id="pdpQtyMinus" type="button">−</button>
            <input id="pdpQtyInput" type="text" value="1" readonly>
            <button id="pdpQtyPlus" type="button">+</button>
          </div>
          <div class="pdp-live-price">
            <span class="pdp-live-compare" id="liveComparePrice">₹${p.compareAt.toLocaleString('en-IN')}.00</span>
            <span class="pdp-live-sale" id="liveSalePrice">₹${p.price.toLocaleString('en-IN')}.00</span>
          </div>
        </div>

        <div class="pdp-delivery-badge">
          <span>🚚 20 Aug - 25 Aug | Delhi+NCR: SAME DAY | All Metros: 24hrs</span>
        </div>

        <button class="btn-add-to-cart" id="btnAddToCart">ADD TO CART</button>
        <button class="btn-cod-pay" id="btnCodPay">
          PAY VIA COD / NETBANKING
          <small>Powered by Shiprocket</small>
        </button>

        <!-- Besharam Promise Box -->
        <div class="pdp-promise-box">
          <div class="pdp-promise-ribbon">
            <div class="pdp-promise-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
              Besharam Promise
            </div>
            <span class="pdp-cod-badge">COD also available</span>
          </div>
          <div class="pdp-promise-cards">
            <div class="pdp-promise-card">Money Back<br>Guarantee</div>
            <div class="pdp-promise-card">Self Pickup<br>offered</div>
            <div class="pdp-promise-card">7 Days<br>Return Policy</div>
          </div>
        </div>

        <!-- Description Accordion -->
        <div class="pdp-desc-section">
          <div class="pdp-desc-header">
            <span>DESCRIPTION</span>
            <button class="btn-ask-ai" type="button">🔮 Ask AI</button>
          </div>
          <div class="pdp-desc-content">
            <p>${p.desc1}</p>
            <p>${p.desc2}</p>
            <div class="pdp-more-desc" style="display: none;">
              <p>${p.descMore}</p>
            </div>
            <span class="pdp-read-more">READ MORE</span>
          </div>
        </div>

      </div>
    </div>

    <!-- SECTION 2: Key Features -->
    <section class="pdp-features-section">
      <h2 class="ghost-title">KEY FEATURES</h2>
      <div class="pdp-features-grid">
${featuresHtml}
      </div>
    </section>

    <!-- SECTION 2.5: How We Pack & Deliver Your Order -->
    <section class="pdp-pack-section">
      <div class="pdp-pack-pill-header">How we Pack &amp; Deliver your order</div>
      
      <div class="pdp-pack-grid">
        <div class="pdp-pack-card">
          <div class="pdp-pack-img">
            <img src="../assets/pack1.jpg" onerror="this.src='../assets/product1.png'" alt="Prepare order">
          </div>
          <div class="pdp-pack-caption">
            <span class="pdp-pack-num">1</span>
            <span>Here is how we prepare your order</span>
          </div>
        </div>

        <div class="pdp-pack-card">
          <div class="pdp-pack-img">
            <img src="../assets/pack2.jpg" onerror="this.src='../assets/product2.png'" alt="Pack with love">
          </div>
          <div class="pdp-pack-caption">
            <span class="pdp-pack-num">2</span>
            <span>Here is how we pack it, with ❤️ + 🤫</span>
          </div>
        </div>

        <div class="pdp-pack-card">
          <div class="pdp-pack-img">
            <img src="../assets/pack3.jpg" onerror="this.src='../assets/product3.png'" alt="Seal and ship">
          </div>
          <div class="pdp-pack-caption">
            <span class="pdp-pack-num">3</span>
            <span>Here is how we seal, label and ship</span>
          </div>
        </div>

        <div class="pdp-pack-card">
          <div class="pdp-pack-img">
            <img src="../assets/pack4.jpg" onerror="this.src='../assets/product4.png'" alt="Order arrival">
          </div>
          <div class="pdp-pack-caption">
            <span class="pdp-pack-num">4</span>
            <span>Here is how your order will arrive 📦</span>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 3: Customer Reviews -->
    <section class="pdp-reviews-section">
      <h2 class="ghost-title">CUSTOMER REVIEWS</h2>
      
      <div class="pdp-reviews-summary">
        <div class="pdp-score-block">
          <div class="pdp-big-score">${p.rating}</div>
          <div class="pdp-score-stars">★★★★★</div>
          <div class="pdp-score-sub">based on ${p.reviews} reviews</div>
        </div>

        <div class="pdp-rating-bars">
          <div class="pdp-bar-row">
            <span>5 ★</span>
            <div class="pdp-bar-track"><div class="pdp-bar-fill" style="width: 100%;"></div></div>
            <span>${p.reviews}</span>
          </div>
          <div class="pdp-bar-row">
            <span>4 ★</span>
            <div class="pdp-bar-track"><div class="pdp-bar-fill" style="width: 0%;"></div></div>
            <span>0</span>
          </div>
          <div class="pdp-bar-row">
            <span>3 ★</span>
            <div class="pdp-bar-track"><div class="pdp-bar-fill" style="width: 0%;"></div></div>
            <span>0</span>
          </div>
          <div class="pdp-bar-row">
            <span>2 ★</span>
            <div class="pdp-bar-track"><div class="pdp-bar-fill" style="width: 0%;"></div></div>
            <span>0</span>
          </div>
          <div class="pdp-bar-row">
            <span>1 ★</span>
            <div class="pdp-bar-track"><div class="pdp-bar-fill" style="width: 0%;"></div></div>
            <span>0</span>
          </div>
        </div>

        <div class="pdp-review-actions">
          <button type="button" id="btnWriteReview">WRITE A REVIEW</button>
          <button type="button" id="btnAskQuestion">ASK A QUESTION</button>
        </div>
      </div>

      <div class="pdp-reviews-tabs">
        <div class="pdp-reviews-tab active">Reviews (${p.reviews})</div>
        <div class="pdp-reviews-tab">Questions (1)</div>
      </div>

      <!-- Reviews Grid -->
      <div class="pdp-reviews-grid" id="pdpReviewsGrid">
        <div class="pdp-review-card">
          <div class="pdp-review-header">
            <div>
              <div class="pdp-reviewer-name">smiti</div>
              <div class="pdp-review-date">06/25/2026</div>
            </div>
            <div class="pdp-review-stars">★★★★★</div>
          </div>
          <h4 class="pdp-review-title">ok the hype is real</h4>
          <p class="pdp-review-body">I kept seeing these everywhere and finally caved. Not disappointed at all. Quality is top notch and battery lasts forever... <span class="pdp-review-body-more">More</span></p>
        </div>

        <div class="pdp-review-card">
          <div class="pdp-review-header">
            <div>
              <div class="pdp-reviewer-name">Anonymous</div>
              <div class="pdp-review-date">05/12/2026</div>
            </div>
            <div class="pdp-review-stars">★★★★★</div>
          </div>
          <h4 class="pdp-review-title">Best Purchase Ever</h4>
          <p class="pdp-review-body">It was an amazing experience. It has different modes which helps give new sensation. It is also very easy to clean... <span class="pdp-review-body-more">More</span></p>
        </div>

        <div class="pdp-review-card">
          <div class="pdp-review-header">
            <div>
              <div class="pdp-reviewer-name">Kumar D.</div>
              <div class="pdp-review-date">04/10/2026</div>
            </div>
            <div class="pdp-review-stars">★★★★★</div>
          </div>
          <h4 class="pdp-review-title">Worth Trying for Couple</h4>
          <p class="pdp-review-body">Partner play and solo exploration made super easy. Absolutely top notch build quality and delivers exactly as advertised.</p>
        </div>

        <!-- Extra Hidden Reviews revealed by Show More -->
        <div class="pdp-review-card is-hidden">
          <div class="pdp-review-header">
            <div>
              <div class="pdp-reviewer-name">Abhipriya S.</div>
              <div class="pdp-review-date">03/25/2026</div>
            </div>
            <div class="pdp-review-stars">★★★★★</div>
          </div>
          <h4 class="pdp-review-title">Pretty Powerful</h4>
          <p class="pdp-review-body">OMG this product is so good. So hands on with different speed settings. Discreet packaging was also 10/10.</p>
        </div>

        <div class="pdp-review-card is-hidden">
          <div class="pdp-review-header">
            <div>
              <div class="pdp-reviewer-name">Rohan M.</div>
              <div class="pdp-review-date">02/18/2026</div>
            </div>
            <div class="pdp-review-stars">★★★★★</div>
          </div>
          <h4 class="pdp-review-title">Exceeded all expectations</h4>
          <p class="pdp-review-body">Bought this as a gift for my partner and she absolutely loves it. Fast delivery in discreet packaging without any awkwardness.</p>
        </div>

        <div class="pdp-review-card is-hidden">
          <div class="pdp-review-header">
            <div>
              <div class="pdp-reviewer-name">Megha T.</div>
              <div class="pdp-review-date">01/05/2026</div>
            </div>
            <div class="pdp-review-stars">★★★★★</div>
          </div>
          <h4 class="pdp-review-title">Life Changing!</h4>
          <p class="pdp-review-body">Super smooth texture, lightweight, and very quiet. Worth every single penny!</p>
        </div>
      </div>

      <!-- Questions List Tab Container -->
      <div class="pdp-questions-list" id="pdpQuestionsList" style="display: none;">
        <div class="pdp-question-item">
          <div class="pdp-question-q">
            <span class="pdp-question-badge">Q</span>
            <span>Is this completely waterproof to use in the shower?</span>
          </div>
          <div class="pdp-question-a">
            <span class="pdp-question-badge" style="background:#b070db;">A</span>
            <span>Yes! It is 100% IPX7 waterproof and fully submersible for shower and bath fun.</span>
          </div>
        </div>
      </div>

      <div class="pdp-show-more-wrap" id="pdpShowMoreWrap">
        <button class="btn-show-more" id="btnShowMoreReviews" type="button">SHOW MORE ∨</button>
      </div>
    </section>

    <!-- Modal 1: Write a Review Modal -->
    <div class="pdp-modal-overlay" id="reviewModalOverlay">
      <div class="pdp-modal-dialog">
        <button class="pdp-modal-close" id="closeReviewModal" aria-label="Close">✕</button>
        <div class="pdp-modal-body">
          <!-- Step 1: Rating Screen (Exactly Matching Screenshot) -->
          <div id="reviewStepRating">
            <h2 class="pdp-modal-title">How would you rate this product?</h2>
            <p class="pdp-modal-subtitle">We would love it if you would share a bit about your experience.</p>
            
            <div class="pdp-modal-prod-card">
              <img src="${p.images[0]}" onerror="this.src='../assets/product1.png'" alt="${p.title}" class="pdp-modal-prod-img">
              <h4 class="pdp-modal-prod-title">${p.title}</h4>
            </div>

            <div class="pdp-star-rating-picker" id="starPicker">
              <div class="pdp-star-icons">
                <span class="pdp-star-pick" data-val="1">☆</span>
                <span class="pdp-star-pick" data-val="2">☆</span>
                <span class="pdp-star-pick" data-val="3">☆</span>
                <span class="pdp-star-pick" data-val="4">☆</span>
                <span class="pdp-star-pick" data-val="5">☆</span>
              </div>
              <div class="pdp-star-labels">
                <span>Poor</span>
                <span>Great</span>
              </div>
            </div>
          </div>

          <!-- Step 2: Details Form (Appears when rating selected) -->
          <form class="pdp-review-form" id="pdpReviewForm" style="display: none;">
            <input type="hidden" id="reviewRatingInput" value="5">
            <div class="pdp-form-group">
              <label for="reviewTitle">Review Title</label>
              <input type="text" id="reviewTitle" placeholder="Give your review a title" required>
            </div>
            <div class="pdp-form-group">
              <label for="reviewBody">Review Content</label>
              <textarea id="reviewBody" rows="3" placeholder="Share your honest thoughts about the product" required></textarea>
            </div>
            <div class="pdp-form-row">
              <div class="pdp-form-group">
                <label for="reviewerName">Your Name</label>
                <input type="text" id="reviewerName" placeholder="e.g. Priya S." required>
              </div>
              <div class="pdp-form-group">
                <label for="reviewerEmail">Your Email</label>
                <input type="email" id="reviewerEmail" placeholder="your.email@example.com" required>
              </div>
            </div>
            <button type="submit" class="btn-submit-review">SUBMIT REVIEW</button>
          </form>
        </div>
      </div>
    </div>

    <!-- Modal 2: Ask a Question Modal -->
    <div class="pdp-modal-overlay" id="questionModalOverlay">
      <div class="pdp-modal-dialog">
        <button class="pdp-modal-close" id="closeQuestionModal" aria-label="Close">✕</button>
        <div class="pdp-modal-body">
          <h2 class="pdp-modal-title">Ask a question about this product</h2>
          
          <form class="pdp-question-form" id="pdpQuestionForm">
            <div class="pdp-form-group">
              <label for="questionText">Question</label>
              <textarea id="questionText" rows="3" placeholder="Write your question here" required></textarea>
            </div>

            <div class="pdp-form-group">
              <label for="questionEmail">Email address (Required)</label>
              <input type="email" id="questionEmail" placeholder="Your email address" required>
              <small class="pdp-form-micro">We respect your privacy.</small>
            </div>

            <div class="pdp-form-group">
              <label for="questionName">Display name (Required)</label>
              <input type="text" id="questionName" placeholder="Display name" required>
            </div>

            <p class="pdp-privacy-disclaimer">
              We'll only contact you about your question if necessary. By submitting your question, you agree to our <a href="#">terms and conditions</a> and <a href="#">privacy policy</a>.
            </p>

            <button type="submit" class="btn-submit-question">NEXT</button>
          </form>
        </div>
      </div>
    </div>

    <!-- SECTION 4: You May Also Like -->
    <section class="pdp-related-section">
      <h2 class="ghost-title">You May Also Like</h2>
      <div class="product-grid" id="youMayAlsoLikeGrid">
        <div class="product-card" data-handle="sauce-cup-masturbator">
          <div class="product-card__media">
            <img src="../assets/product2.png" alt="Sauce Cup">
            <span class="product-card__badge product-card__badge--bestseller">BEST SELLER</span>
            <a href="sauce-cup-masturbator.html" class="product-card__hover-cta">VIEW PRODUCT</a>
          </div>
          <div class="product-card__body">
            <div class="product-card__top-row"><span class="product-card__vendor">SAUCE</span><div class="product-card__rating"><span class="product-card__stars">★★★★★</span><span class="product-card__review-count">54</span></div></div>
            <h3 class="product-card__title"><a href="sauce-cup-masturbator.html">Sauce Cup Masturbator</a></h3>
            <div class="product-card__price-row"><span class="product-card__discount-pill">-40%</span><div class="product-card__price-stack"><span class="product-card__compare-price">₹4,999.00</span><span class="product-card__sale-price">₹2,999.00</span></div></div>
          </div>
        </div>

        <div class="product-card" data-handle="b-swish-bwild-rechargeable-bunny-vibrator">
          <div class="product-card__media">
            <img src="../assets/product3.png" alt="B Swish">
            <span class="product-card__badge product-card__badge--bestseller">BEST SELLER</span>
            <a href="b-swish-bwild-rechargeable-bunny-vibrator.html" class="product-card__hover-cta">VIEW PRODUCT</a>
          </div>
          <div class="product-card__body">
            <div class="product-card__top-row"><span class="product-card__vendor">B SWISH</span><div class="product-card__rating"><span class="product-card__stars">★★★★★</span><span class="product-card__review-count">15</span></div></div>
            <h3 class="product-card__title"><a href="b-swish-bwild-rechargeable-bunny-vibrator.html">B Swish Bwild Rechargeable Bunny Vibrator</a></h3>
            <div class="product-card__price-row"><span class="product-card__discount-pill">-30%</span><div class="product-card__price-stack"><span class="product-card__compare-price">₹8,999.00</span><span class="product-card__sale-price">₹6,399.00</span></div></div>
          </div>
        </div>

        <div class="product-card" data-handle="dixie-gen-z-flicking-massager">
          <div class="product-card__media">
            <img src="../assets/product1.png" alt="Dixie">
            <span class="product-card__badge product-card__badge--bestseller">BEST SELLER</span>
            <a href="dixie-gen-z-flicking-massager.html" class="product-card__hover-cta">VIEW PRODUCT</a>
          </div>
          <div class="product-card__body">
            <div class="product-card__top-row"><span class="product-card__vendor">GOOD VIBES</span><div class="product-card__rating"><span class="product-card__stars">★★★★★</span><span class="product-card__review-count">12</span></div></div>
            <h3 class="product-card__title"><a href="dixie-gen-z-flicking-massager.html">Dixie Gen Z Flicking Massager</a></h3>
            <div class="product-card__price-row"><span class="product-card__discount-pill">-50%</span><div class="product-card__price-stack"><span class="product-card__compare-price">₹3,999.00</span><span class="product-card__sale-price">₹1,999.00</span></div></div>
          </div>
        </div>

        <div class="product-card" data-handle="dorcel-cup-masturbator">
          <div class="product-card__media">
            <img src="../assets/product4.png" alt="Dorcel">
            <span class="product-card__badge product-card__badge--bestseller">BEST SELLER</span>
            <a href="dorcel-cup-masturbator.html" class="product-card__hover-cta">VIEW PRODUCT</a>
          </div>
          <div class="product-card__body">
            <div class="product-card__top-row"><span class="product-card__vendor">DORCEL</span><div class="product-card__rating"><span class="product-card__stars">★★★★★</span><span class="product-card__review-count">10</span></div></div>
            <h3 class="product-card__title"><a href="dorcel-cup-masturbator.html">Dorcel Cup Masturbator</a></h3>
            <div class="product-card__price-row"><span class="product-card__discount-pill">-24%</span><div class="product-card__price-stack"><span class="product-card__compare-price">₹3,299.00</span><span class="product-card__sale-price">₹2,499.00</span></div></div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 5: Recently Viewed -->
    <section class="pdp-related-section">
      <h2 class="ghost-title">RECENTLY VIEWED</h2>
      <div class="product-grid" id="recentlyViewedGrid">
        <div class="product-card" data-handle="joi-thrust-2">
          <div class="product-card__media">
            <img src="../assets/product4.png" alt="Joi Thrust">
            <span class="product-card__badge product-card__badge--hot">HOT DEAL 🔥</span>
            <a href="joi-thrust-2.html" class="product-card__hover-cta">VIEW PRODUCT</a>
          </div>
          <div class="product-card__body">
            <div class="product-card__top-row"><span class="product-card__vendor">HONEY PLAY BOX</span><div class="product-card__rating"><span class="product-card__stars">★★★★★</span><span class="product-card__review-count">7</span></div></div>
            <h3 class="product-card__title"><a href="joi-thrust-2.html">Joi Thrust 2 Dual Stimulation Vibrator</a></h3>
            <div class="product-card__price-row"><span class="product-card__discount-pill">-23%</span><div class="product-card__price-stack"><span class="product-card__compare-price">₹15,399.00</span><span class="product-card__sale-price">₹11,899.00</span></div></div>
          </div>
        </div>

        <div class="product-card" data-handle="lipstick-vibe-2">
          <div class="product-card__media">
            <img src="../assets/product1.png" alt="Lipstick Vibe">
            <span class="product-card__badge product-card__badge--bestseller">BEST SELLER</span>
            <a href="lipstick-vibe-2.html" class="product-card__hover-cta">VIEW PRODUCT</a>
          </div>
          <div class="product-card__body">
            <div class="product-card__top-row"><span class="product-card__vendor">GOOD VIBES</span><div class="product-card__rating"><span class="product-card__stars">★★★★★</span><span class="product-card__review-count">12</span></div></div>
            <h3 class="product-card__title"><a href="lipstick-vibe-2.html">'Lipstick' Vibe 2.0 Discreet Massager</a></h3>
            <div class="product-card__price-row"><span class="product-card__discount-pill">-50%</span><div class="product-card__price-stack"><span class="product-card__compare-price">₹3,999.00</span><span class="product-card__sale-price">₹1,999.00</span></div></div>
          </div>
        </div>

        <div class="product-card" data-handle="lovense-lush-2">
          <div class="product-card__media">
            <img src="../assets/product3.png" alt="Lovense Lush">
            <span class="product-card__badge product-card__badge--hot">HOT DEAL 🔥</span>
            <a href="lovense-lush-2.html" class="product-card__hover-cta">VIEW PRODUCT</a>
          </div>
          <div class="product-card__body">
            <div class="product-card__top-row"><span class="product-card__vendor">LOVENSE</span><div class="product-card__rating"><span class="product-card__stars">★★★★★</span><span class="product-card__review-count">33</span></div></div>
            <h3 class="product-card__title"><a href="lovense-lush-2.html">Lovense LUSH 2 Wireless Smart Vibrator</a></h3>
            <div class="product-card__price-row"><span class="product-card__discount-pill">-29%</span><div class="product-card__price-stack"><span class="product-card__compare-price">₹34,999.00</span><span class="product-card__sale-price">₹24,999.00</span></div></div>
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

  <!-- Sticky Bottom Add-to-Cart Bar -->
  <div class="pdp-sticky-bar" id="pdpStickyBar">
    <div class="pdp-sticky-left">
      <img src="${p.images[0]}" onerror="this.src='../assets/product1.png'" alt="${p.title}" class="pdp-sticky-thumb">
      <span class="pdp-sticky-title">${p.title}</span>
    </div>
    <div class="pdp-sticky-right">
      <span class="pdp-sticky-price">₹${p.price.toLocaleString('en-IN')}.00</span>
      <button class="pdp-sticky-btn" id="stickyAddToCart">ADD TO CART</button>
    </div>
  </div>

  <script src="../js/data.js"></script>
  <script src="../js/layout.js"></script>
  <script src="../js/pdp.js"></script>
</body>
</html>`;
}

const productsDir = path.join(__dirname, '../products');
PRODUCTS_DATA.forEach(p => {
  const filePath = path.join(productsDir, `${p.handle}.html`);
  fs.writeFileSync(filePath, generateHtml(p), 'utf8');
  console.log(`Generated: ${p.handle}.html`);
});
