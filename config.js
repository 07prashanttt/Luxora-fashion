/**
 * LUXORA FASHION — Central Configuration File
 * Built by Prashant Web Studio
 *
 * Edit this file to customize the store for any clothing brand in Nepal.
 * Note: All prices, reviews, and contact details are DEMO/PLACEHOLDER data.
 */

window.LUXORA_CONFIG = {
  brand: {
    name: "LUXORA FASHION",
    shortName: "LUXORA",
    tagline: "Define Your Style. Wear Your Confidence.",
    announcement: "DEMO STORE • Free delivery inside Kathmandu Valley on orders above NPR 3,500 (Placeholder)",
    logoImage: "", // Optional: e.g. "assets/images/logo/logo.png"
    developerCredit: "Built by Prashant Web Studio"
  },

  theme: {
    black: "#0e0e0e",
    white: "#ffffff",
    beige: "#f4efe6",
    beigeDark: "#e6dccb",
    greyLight: "#f6f6f6",
    greyBorder: "#e4e4e4",
    greyText: "#666666"
  },

  banners: {
    heroImage:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1800&q=80",
    heroHeadline: "NEW SEASON. NEW STYLE.",
    heroSubtext:
      "Minimalist silhouettes, elevated essentials, and curated contemporary fashion designed for everyday confidence.",
    promoImage:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1600&q=80",
    promoEyebrow: "Seasonal Archive (Demo Offer)",
    promoTitle: "Up to 30% Off Outerwear & Essentials",
    promoText: "Limited-time sample promotion. Update copy and link inside config.js for your client."
  },

  contact: {
    whatsappNumber: "9779800000000", // Placeholder only: country code + digits, NO '+' or spaces
    whatsappDisplay: "+977 980-0000000 (Placeholder)",
    phoneDisplay: "+977 01-4000000 (Placeholder)",
    email: "hello@luxorafashion-demo.com (Placeholder)",
    address: "Durbar Marg, Kathmandu 44600, Nepal (Demo Address)",
    deliveryInfo: "Inside Valley: NPR 150 (Free above NPR 3,500) • Outside Valley: NPR 250 (Demo Rates)"
  },

  currency: "NPR",
  freeDeliveryThreshold: 3500,
  standardDeliveryFee: 150,

  categories: [
    "All",
    "Men's Fashion",
    "Women's Fashion",
    "T-Shirts",
    "Shirts",
    "Hoodies",
    "Jackets",
    "Jeans",
    "Shoes",
    "Accessories"
  ],

  collections: [
    {
      title: "Men's Edit",
      subtitle: "Structured layers & modern staples",
      category: "Men's Fashion",
      image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=900&q=80"
    },
    {
      title: "Women's Edit",
      subtitle: "Effortless tailoring & warm neutrals",
      category: "Women's Fashion",
      image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80"
    },
    {
      title: "Footwear",
      subtitle: "Minimal sneakers & timeless leather",
      category: "Shoes",
      image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80"
    },
    {
      title: "Accessories",
      subtitle: "Refined finishes for every look",
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=80"
    }
  ],

  // 20 Realistic Demo Products (All prices are DEMO prices in NPR)
  products: [
    {
      id: "lx-01",
      name: "Essential Heavyweight Tee — Black",
      category: "T-Shirts",
      price: 1650,
      oldPrice: 2100,
      isNew: true,
      isTrending: true,
      isBestSeller: true,
      popularity: 98,
      sizes: ["S", "M", "L", "XL"],
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
      description: "240 GSM combed cotton crew-neck tee with a relaxed boxy drape and reinforced collar.",
      details: ["100% Organic Cotton", "240 GSM Heavyweight", "Pre-shrunk fabric", "Machine wash cold"]
    },
    {
      id: "lx-02",
      name: "Minimal Linen Overshirt — Sand",
      category: "Shirts",
      price: 3450,
      oldPrice: 4200,
      isNew: true,
      isTrending: true,
      isBestSeller: false,
      popularity: 92,
      sizes: ["S", "M", "L", "XL"],
      image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
      description: "Breathable cotton-linen blend shirt tailored for effortless layering in warm and transitional weather.",
      details: ["55% Linen, 45% Cotton", "Mother-of-pearl buttons", "Relaxed fit", "Chest utility pocket"]
    },
    {
      id: "lx-03",
      name: "Architectural Trench Coat — Camel",
      category: "Women's Fashion",
      price: 8900,
      oldPrice: 11200,
      isNew: true,
      isTrending: true,
      isBestSeller: true,
      popularity: 99,
      sizes: ["XS", "S", "M", "L"],
      image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=800&q=80",
      description: "Longline double-breasted trench coat with a cinched waist belt and water-repellent twill finish.",
      details: ["Water-repellent cotton twill", "Full satin lining", "Removable waist tie", "Classic storm flap"]
    },
    {
      id: "lx-04",
      name: "Studio Fleece Hoodie — Charcoal",
      category: "Hoodies",
      price: 3850,
      oldPrice: null,
      isNew: true,
      isTrending: true,
      isBestSeller: true,
      popularity: 95,
      sizes: ["S", "M", "L", "XL"],
      image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80",
      description: "Drop-shoulder fleece hoodie brushed on the inside for warmth and structured comfort.",
      details: ["380 GSM French Terry", "Double-lined hood", "Kangaroo pocket", "Ribbed cuffs & hem"]
    },
    {
      id: "lx-05",
      name: "Monochrome Tailored Blazer — Noir",
      category: "Men's Fashion",
      price: 7400,
      oldPrice: 8900,
      isNew: false,
      isTrending: true,
      isBestSeller: true,
      popularity: 94,
      sizes: ["S", "M", "L", "XL"],
      image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80",
      description: "Sharp single-breasted blazer with structured shoulders and subtle stretch for all-day wear.",
      details: ["Wool-blend suiting", "Interior chest pocket", "Single vent back", "Dry clean recommended"]
    },
    {
      id: "lx-06",
      name: "Matte Leather Biker Jacket",
      category: "Jackets",
      price: 9800,
      oldPrice: 12500,
      isNew: false,
      isTrending: true,
      isBestSeller: true,
      popularity: 97,
      sizes: ["S", "M", "L", "XL"],
      image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80",
      description: "Timeless moto jacket crafted in supple matte faux leather with brushed silver hardware.",
      details: ["Premium vegan leather", "Asymmetric zip closure", "Quilted shoulder detail", "Fully lined"]
    },
    {
      id: "lx-07",
      name: "Straight-Leg Selvedge Jeans — Indigo",
      category: "Jeans",
      price: 4200,
      oldPrice: null,
      isNew: false,
      isTrending: false,
      isBestSeller: true,
      popularity: 90,
      sizes: ["28", "30", "32", "34", "36"],
      image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80",
      description: "Classic straight-leg denim in a clean mid-rise cut with durable cotton weave.",
      details: ["13 oz rigid cotton denim", "5-pocket styling", "Zip fly with metal button", "Straight silhouette"]
    },
    {
      id: "lx-08",
      name: "Minimal Court Sneakers — White",
      category: "Shoes",
      price: 5400,
      oldPrice: 6500,
      isNew: true,
      isTrending: true,
      isBestSeller: true,
      popularity: 96,
      sizes: ["39", "40", "41", "42", "43"],
      image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80",
      description: "Clean low-top leather-look sneakers paired with a cushioned rubber cupsole for everyday versatility.",
      details: ["Smooth upper finish", "Padded ankle collar", "Memory foam insole", "Stitched rubber outsole"]
    },
    {
      id: "lx-09",
      name: "Classic Chronograph Watch — Steel",
      category: "Accessories",
      price: 6200,
      oldPrice: 7800,
      isNew: false,
      isTrending: true,
      isBestSeller: false,
      popularity: 89,
      sizes: ["One Size"],
      image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=800&q=80",
      description: "Minimalist brushed steel watch with sapphire-coated mineral glass and clean index dial.",
      details: ["Stainless steel case", "Quartz movement", "Splash resistant (3 ATM)", "Includes gift box"]
    },
    {
      id: "lx-10",
      name: "Relaxed Knit Sweater — Warm Beige",
      category: "Women's Fashion",
      price: 3650,
      oldPrice: null,
      isNew: true,
      isTrending: false,
      isBestSeller: false,
      popularity: 84,
      sizes: ["XS", "S", "M", "L"],
      image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80",
      description: "Soft ribbed knitwear designed with a slightly oversized silhouette for cozy sophistication.",
      details: ["Soft acrylic-wool blend", "Ribbed mock neck", "Dropped sleeves", "Hand wash cold"]
    },
    {
      id: "lx-11",
      name: "Essential Boxy Tee — Warm Cream",
      category: "T-Shirts",
      price: 1650,
      oldPrice: null,
      isNew: true,
      isTrending: false,
      isBestSeller: false,
      popularity: 82,
      sizes: ["S", "M", "L", "XL"],
      image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=80",
      description: "Clean heavyweight cotton tee in a warm off-white tone crafted for pairing under blazers or denim.",
      details: ["100% Combed Cotton", "240 GSM density", "Minimal tonal stitching", "Relaxed fit"]
    },
    {
      id: "lx-12",
      name: "Oxford Button-Down Shirt — Crisp White",
      category: "Shirts",
      price: 2950,
      oldPrice: 3500,
      isNew: false,
      isTrending: false,
      isBestSeller: true,
      popularity: 88,
      sizes: ["S", "M", "L", "XL"],
      image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
      description: "Tailored Oxford weave shirt built for smart-casual office days and evening dinners alike.",
      details: ["100% Cotton Oxford", "Button-down collar", "Tailored fit", "Easy-iron finish"]
    },
    {
      id: "lx-13",
      name: "Zip-Up Tech Hoodie — Stone Grey",
      category: "Hoodies",
      price: 4100,
      oldPrice: 4800,
      isNew: true,
      isTrending: false,
      isBestSeller: false,
      popularity: 81,
      sizes: ["S", "M", "L", "XL"],
      image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=800&q=80",
      description: "Full-zip modern hoodie with matte concealed zipper and clean structured side panels.",
      details: ["Cotton-poly interlock", "Two-way zipper", "Side seam pockets", "Athletic modern cut"]
    },
    {
      id: "lx-14",
      name: "Padded Minimal Puffer Jacket — Olive",
      category: "Jackets",
      price: 6900,
      oldPrice: 8200,
      isNew: true,
      isTrending: false,
      isBestSeller: false,
      popularity: 87,
      sizes: ["S", "M", "L", "XL"],
      image: "https://images.unsplash.com/photo-1544923246-77307dd654cb?auto=format&fit=crop&w=800&q=80",
      description: "Lightweight insulated puffer engineered for chilly Kathmandu mornings without bulk.",
      details: ["Windproof matte shell", "Thermal recycled fill", "High funnel neck", "Inner zip pocket"]
    },
    {
      id: "lx-15",
      name: "Washed Wide-Leg Denim — Light Grey",
      category: "Jeans",
      price: 4450,
      oldPrice: 5200,
      isNew: true,
      isTrending: false,
      isBestSeller: false,
      popularity: 85,
      sizes: ["28", "30", "32", "34"],
      image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80",
      description: "Contemporary wide-leg silhouette washed in a soft stone grey finish for effortless street style.",
      details: ["Mid-weight cotton denim", "High-to-mid rise", "Relaxed wide leg", "Antiqued hardware"]
    },
    {
      id: "lx-16",
      name: "Suede Chelsea Boots — Espresso",
      category: "Shoes",
      price: 7800,
      oldPrice: 9500,
      isNew: false,
      isTrending: false,
      isBestSeller: false,
      popularity: 86,
      sizes: ["40", "41", "42", "43", "44"],
      image: "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&w=800&q=80",
      description: "Refined slip-on Chelsea boots crafted with soft suede uppers and elastic side gussets.",
      details: ["Faux-suede upper", "Pull-tab heel loop", "Low stacked heel", "Anti-slip rubber sole"]
    },
    {
      id: "lx-17",
      name: "Structured Crossbody Bag — Black",
      category: "Accessories",
      price: 3900,
      oldPrice: null,
      isNew: true,
      isTrending: false,
      isBestSeller: false,
      popularity: 83,
      sizes: ["One Size"],
      image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80",
      description: "Compact architectural crossbody bag with magnetic flap closure and adjustable strap.",
      details: ["Pebbled vegan leather", "Gold-tone clasp", "Interior card slot", "Dust bag included"]
    },
    {
      id: "lx-18",
      name: "Pleated Wide Trousers — Taupe",
      category: "Women's Fashion",
      price: 3750,
      oldPrice: 4400,
      isNew: false,
      isTrending: false,
      isBestSeller: true,
      popularity: 91,
      sizes: ["XS", "S", "M", "L"],
      image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=800&q=80",
      description: "Fluid high-waist pleated trousers tailored for polished daytime or evening dressing.",
      details: ["Soft twill drape", "Front knife pleats", "Side slip pockets", "Concealed hook closure"]
    },
    {
      id: "lx-19",
      name: "Heavyweight Chino Pants — Khaki",
      category: "Men's Fashion",
      price: 3300,
      oldPrice: null,
      isNew: false,
      isTrending: false,
      isBestSeller: false,
      popularity: 80,
      sizes: ["30", "32", "34", "36"],
      image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=80",
      description: "Versatile slim-straight chinos built with subtle stretch for refined comfort.",
      details: ["98% Cotton, 2% Elastane", "Garment-dyed khaki", "Welt back pockets", "Belt-loop waist"]
    },
    {
      id: "lx-20",
      name: "Acetate Polarized Sunglasses",
      category: "Accessories",
      price: 2250,
      oldPrice: 2800,
      isNew: true,
      isTrending: false,
      isBestSeller: false,
      popularity: 79,
      sizes: ["One Size"],
      image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80",
      description: "Hand-polished square sunglasses with UV400 polarized lenses and sturdy metal hinges.",
      details: ["UV400 Polarized lenses", "Lightweight acetate frame", "Protective hard case", "Cleaning cloth"]
    }
  ],

  reviews: [
    {
      name: "Sujata Karki",
      label: "Sample Review",
      text: "The trench coat drape and stitching exceeded my expectations. Clean, minimal, and effortless to order."
    },
    {
      name: "Rohan Maharjan",
      label: "Sample Review",
      text: "Finally a heavyweight tee that holds its shape after washing. WhatsApp checkout made confirming size super simple."
    },
    {
      name: "Anisha Lama",
      label: "Sample Review",
      text: "Love the warm neutral tones and fast delivery experience. Feels like an international fashion boutique."
    }
  ]
};
