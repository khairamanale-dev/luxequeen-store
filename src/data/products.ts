export interface Product {
  id: number;
  name: string;
  shortDescription: string;
  longDescription: string;
  originalPrice: number;
  salePrice: number;
  category: string;
  placeholderImages: string[];
  placeholderVideo: string;
  included: string[];
  benefits: string[];
  isOutOfStock?: boolean;
  badge?: string;
}

const VIDEO = "https://assets.mixkit.co/videos/preview/mixkit-woman-applying-lotion-on-her-face-4250-large.mp4";

const u = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=80`;

const productImages: Record<number, string[]> = {
  1: [u("photo-1522338242992-e1a54906a8da"), u("photo-1560066984-138dadb4c035"), u("photo-1626015449896-9b6c1b8b8e2f")],
  2: [u("photo-1570172619644-dfd03ed5d881"), u("photo-1556228720-195a672e8a03"), u("photo-1614108875657-22dfd5af52a4")],
  3: [u("photo-1631730486572-226d1f595b68"), u("photo-1571875257727-256c39da42af"), u("photo-1596704017254-9b121068fb31")],
  4: [u("photo-1584917865442-de89df76afd3"), u("photo-1591561954557-26941169b49e"), u("photo-1548036328-c9fa89d128fa")],
  5: [u("photo-1599643478518-a784e5dc4c8f"), u("photo-1611652022419-a9419f74343d"), u("photo-1535632787350-4e68ef0ac584")],
  6: [u("photo-1617922001439-4a2e6562f328"), u("photo-1583744946564-b52ac1c389c8"), u("photo-1594633312681-425c7b97ccd1")],
  7: [u("photo-1556228578-8c89e6adf883"), u("photo-1559757175-5700dde675bc"), u("photo-1518611012118-696072aa579a")],
  8: [u("photo-1522771739844-6a9f6d5f14af"), u("photo-1540518614846-7eded433c457"), u("photo-1631049552240-59c37f38802b")],
  9: [u("photo-1631049035182-249067d7618e"), u("photo-1584100936595-c0654b55a2e2"), u("photo-1616627561950-9f746e330187")],
  10: [u("photo-1559599101-f09722fb4948"), u("photo-1522338140262-f46f5913618a"), u("photo-1620916566398-39f1143ab7be")],
  17: [u("photo-1596462502278-27bfdc403348"), u("photo-1521572163474-6864f9cf17ab"), u("photo-1522338242992-e1a54906a8da")],
  18: [u("photo-1527799820374-dcf8d9d4a388"), u("photo-1595941069915-4ebc5197c14a"), u("photo-1522338140262-f46f5913618a")],
};


const baseProducts: Product[] = [
  {
    id: 1,
    name: "Premium Multi-Styler Hair Tool",
    shortDescription: "Style, curl, straighten & wave — all in one intelligent tool.",
    longDescription:
      "The Premium Multi-Styler combines salon-grade ceramic technology with adaptive heat intelligence, giving you five professional styling modes in a single sleek device. Its tourmaline-infused barrel seals each strand with a mirror-like shine while protecting against heat damage. Designed for all hair types, this is the only tool your routine will ever need.",
    originalPrice: 220.0,
    salePrice: 59.0,
    category: "Hair",
    placeholderImages: productImages[1],
    placeholderVideo: VIDEO,
    included: ["1× Premium Multi-Styler Device", "3× Interchangeable Attachments", "1× Heat-Proof Travel Pouch"],
    benefits: ["Adaptive heat intelligence", "Tourmaline mirror shine", "Five professional modes"],
    badge: "👑 Bestseller",
  },
  {
    id: 2,
    name: "Clinical-Grade LED Light Therapy Face Mask",
    shortDescription: "7-spectrum LED therapy for visibly younger, clearer skin.",
    longDescription:
      "Trusted by dermatologists, our LED Face Mask harnesses seven scientifically validated wavelengths to target acne, hyperpigmentation, and the first signs of aging at a cellular level. Just 10 minutes a day accelerates collagen production and reduces redness with zero downtime. This is clinical skincare brought home in its most luxurious form.",
    originalPrice: 180.0,
    salePrice: 49.0,
    category: "Skincare",
    placeholderImages: productImages[2],
    placeholderVideo: VIDEO,
    included: ["1× LED Therapy Mask", "1× USB-C Charging Cable", "1× Luxe Storage Case"],
    benefits: ["7 clinical wavelengths", "Boosts collagen", "Reduces redness & acne"],
  },
  {
    id: 3,
    name: "Ice-Cooling IPL Hair Removal Handset",
    shortDescription: "Permanent-results IPL with built-in ice-cooling comfort.",
    longDescription:
      "Our IPL Handset delivers 999,999 flashes of intense pulsed light to permanently reduce unwanted hair from root to tip, all while the integrated ice-cooling head soothes skin in real time. With five intensity levels and a precision attachment for the face, it works safely on legs, underarms, bikini line, and chin. Salon-quality permanence, now in the comfort of your bathroom.",
    originalPrice: 190.0,
    salePrice: 49.0,
    category: "Skincare",
    placeholderImages: productImages[3],
    placeholderVideo: VIDEO,
    included: ["1× IPL Handset", "1× Precision Face Cap", "1× Protective Eyewear"],
    benefits: ["999,999 flashes", "Ice-cooling head", "5 intensity levels"],
    badge: "⏳ Almost Gone",
  },
  {
    id: 4,
    name: "Signature Vegan Leather Tote Bag",
    shortDescription: "Sustainably crafted, utterly timeless. Your everyday luxury.",
    longDescription:
      "Hand-stitched from premium pebble-grain vegan leather, our Signature Tote is the bag that refuses to compromise on ethics or elegance. A reinforced base, suede-lined interior, and gold-tone hardware make it your most organized and beautiful everyday companion. Available in blush, ivory, and noir — this is the tote women reach for first, every single morning.",
    originalPrice: 150.0,
    salePrice: 39.0,
    category: "Accessories",
    placeholderImages: productImages[4],
    placeholderVideo: VIDEO,
    included: ["1× Signature Tote Bag", "1× Dust Cover Bag", "1× Authenticity Card"],
    benefits: ["Premium vegan leather", "Suede-lined interior", "Gold-tone hardware"],
  },
  {
    id: 5,
    name: "Radiant Moissanite Jewelry Set",
    shortDescription: "Diamond-rivalling brilliance. Ethically sourced moissanite.",
    longDescription:
      "This curated three-piece moissanite set — a pendant necklace, stud earrings, and a delicate band ring — captures more light per carat than any diamond in existence. Set in 18K rose gold-plated sterling silver, each stone is D-grade clarity and certified conflict-free. Gift-boxed in our signature LuxeQueen velvet case, this is fine jewelry reimagined for the modern woman.",
    originalPrice: 250.0,
    salePrice: 59.0,
    category: "Jewelry",
    placeholderImages: productImages[5],
    placeholderVideo: VIDEO,
    included: ["1× Pendant Necklace", "1× Pair of Stud Earrings", "1× Band Ring + Velvet Case"],
    benefits: ["D-grade clarity", "18K rose gold plated", "Conflict-free certified"],
  },
  {
    id: 6,
    name: "Seamless Sculpting Shapewear Set",
    shortDescription: "All-day sculpting comfort. Invisible under every outfit.",
    longDescription:
      "Engineered with a four-way stretch SmartFirm fabric, our Sculpting Set offers firm-hold compression that smooths, lifts, and defines your silhouette from waist to thigh without digging or rolling down. The bonded seamless edges mean zero visible lines under your finest dresses and tailored trousers. Move, breathe, and feel powerful from the moment you put it on.",
    originalPrice: 120.0,
    salePrice: 29.0,
    category: "Fashion",
    placeholderImages: productImages[6],
    placeholderVideo: VIDEO,
    included: ["1× Sculpting Bodysuit", "1× Mid-Thigh Shaper", "1× Wash Bag"],
    benefits: ["4-way stretch SmartFirm", "Bonded seamless edges", "Firm-hold compression"],
  },
  {
    id: 7,
    name: "Soothing Menstrual Pain Relief Massager",
    shortDescription: "TENS + heat therapy for fast, drug-free period pain relief.",
    longDescription:
      "Combining clinical TENS pulse technology with three levels of therapeutic heat, our Pain Relief Massager targets cramps at their source and delivers measurable relief within minutes. Its slim, body-conforming shape fits discreetly under clothing so you can carry on with your day undisturbed. Finally, a cycle companion that gives you your time back.",
    originalPrice: 110.0,
    salePrice: 29.0,
    category: "Wellness",
    placeholderImages: productImages[7],
    placeholderVideo: VIDEO,
    included: ["1× TENS + Heat Device", "2× Replacement Gel Pads", "1× USB-C Cable"],
    benefits: ["Clinical TENS pulse", "3 heat levels", "Discreet, slim design"],
  },
  {
    id: 10,
    name: "Smart Spa Scalp Massager",
    shortDescription: "Vibrating scalp massage for growth, relaxation & circulation.",
    longDescription:
      "With 28 soft silicone nodes operating across four vibration frequencies, our Smart Scalp Massager stimulates hair follicles, increases blood circulation, and exfoliates product buildup for measurably thicker, faster-growing hair over time. 100% waterproof for use in the shower with your favourite treatment oil or shampoo. It's the 5-minute ritual with a lifetime of results.",
    originalPrice: 100.0,
    salePrice: 19.0,
    category: "Hair",
    placeholderImages: productImages[10],
    placeholderVideo: VIDEO,
    included: ["1× Smart Scalp Massager", "1× USB Charging Dock", "1× Travel Pouch"],
    benefits: ["28 silicone nodes", "4 vibration modes", "100% waterproof"],
  },
  {
    id: 11,
    name: "Ceramic Ultrasonic Essential Oil Diffuser",
    shortDescription: "Whisper-quiet aromatherapy with ambient mood lighting.",
    longDescription:
      "A hand-glazed ceramic diffuser that transforms any room into a serene sanctuary with ultrasonic mist technology and seven-color ambient lighting.",
    originalPrice: 110.0,
    salePrice: 19.0,
    category: "Wellness",
    placeholderImages: [u("photo-1602928298849-325cec8771c0"), u("photo-1608571423902-eed4a5ad8108"), u("photo-1600857544200-b2f666a9a2ec")],
    placeholderVideo: VIDEO,
    included: ["1× Ceramic Diffuser", "1× USB Cable", "1× Measuring Cup"],
    benefits: ["Whisper-quiet ultrasonic", "7-color ambient light", "Hand-glazed ceramic"],
    isOutOfStock: true,
  },
  {
    id: 12,
    name: "Pro-Glow Ultrasonic Skin Scrubber",
    shortDescription: "Deep-cleansing ultrasonic exfoliation for glass-like skin.",
    longDescription:
      "A salon-grade ultrasonic spatula that lifts away blackheads, dead skin, and impurities in seconds — leaving skin polished, radiant, and primed for serums.",
    originalPrice: 100.0,
    salePrice: 14.0,
    category: "Skincare",
    placeholderImages: [u("photo-1570194065650-d99fb4bedf0a"), u("photo-1556228453-efd6c1ff04f6"), u("photo-1612817288484-6f916006741a")],
    placeholderVideo: VIDEO,
    included: ["1× Ultrasonic Scrubber", "1× Charging Cable", "1× Luxe Pouch"],
    benefits: ["24,000 Hz vibration", "Lifts blackheads instantly", "Boosts serum absorption"],
    isOutOfStock: true,
  },
  {
    id: 13,
    name: "Thermal Heated Eyelash Curler Pro",
    shortDescription: "30-second heated curl that lasts all day, lash-safe.",
    longDescription:
      "A precision heated curler with two temperature settings and ceramic-coated pads that lifts even the most stubborn lashes into a flawless 24-hour curl.",
    originalPrice: 95.0,
    salePrice: 9.99,
    category: "Beauty",
    placeholderImages: [u("photo-1631214540242-3cd8c4b0b3b8"), u("photo-1583241800698-9c2e35aa2929"), u("photo-1522338242992-e1a54906a8da")],
    placeholderVideo: VIDEO,
    included: ["1× Heated Curler", "1× USB-C Cable", "1× Velvet Pouch"],
    benefits: ["Heats in 30 seconds", "Two temperature modes", "Ceramic-coated pads"],
    isOutOfStock: true,
  },
  {
    id: 14,
    name: "Rose Quartz Vibrating Face Roller Set",
    shortDescription: "Authentic rose quartz with sonic vibration for instant glow.",
    longDescription:
      "A natural rose quartz roller and gua sha duo enhanced with gentle sonic vibration to depuff, sculpt, and stimulate lymphatic drainage in minutes.",
    originalPrice: 105.0,
    salePrice: 12.99,
    category: "Skincare",
    placeholderImages: [u("photo-1612345820583-1ee0c3d5c9f0"), u("photo-1571781926291-c477ebfd024b"), u("photo-1599447421416-3414500d18a5")],
    placeholderVideo: VIDEO,
    included: ["1× Vibrating Rose Quartz Roller", "1× Rose Quartz Gua Sha", "1× Silk Storage Pouch"],
    benefits: ["100% genuine rose quartz", "Sonic vibration", "Lymphatic drainage"],
    isOutOfStock: true,
  },
  {
    id: 15,
    name: "Premium Mulberry Silk Sleep Set",
    shortDescription: "22-momme silk pillowcase, eye mask & scrunchie for overnight renewal.",
    longDescription:
      "Our anniversary-exclusive Premium Mulberry Silk Sleep Set pairs a 22-momme pillowcase, contoured eye mask, and oversized scrunchie in a frictionless weave that protects skin and hair while you rest. Grade 6A long-strand silk regulates temperature and reduces overnight creasing — the sleep ritual editors call their best-kept glow secret.",
    originalPrice: 85.0,
    salePrice: 9.0,
    category: "Home",
    placeholderImages: [u("photo-1620916566398-39f1143ab7be"), u("photo-1584100936595-c0654b55a2e2"), u("photo-1596704017254-9b121068fb31")],
    placeholderVideo: VIDEO,
    included: ["1× Silk Pillowcase", "1× Silk Eye Mask", "1× Silk Scrunchie"],
    benefits: ["22-momme Grade 6A silk", "Reduces friction overnight", "Temperature-regulating weave"],
    badge: "🔥 Trending Now",
  },
  {
    id: 16,
    name: "Pro-Volume Heatless Hair Curler Kit",
    shortDescription: "Overnight heatless curls with pro-volume rods & satin wrap.",
    longDescription:
      "The Pro-Volume Heatless Hair Curler Kit delivers salon-worthy body without a single degree of heat. Soft velvet rods, a satin wrap, and claw clips create lifted, bouncy curls while you sleep — protecting fragile strands from damage. Wake up to full, glossy volume that lasts through your busiest days.",
    originalPrice: 95.0,
    salePrice: 9.0,
    category: "Hair",
    placeholderImages: [u("photo-1522338242992-e1a54906a8da"), u("photo-1560066984-138dadb4c035"), u("photo-1626015449896-9b6c1b8b8e2f")],
    placeholderVideo: VIDEO,
    included: ["6× Velvet Heatless Rods", "1× Satin Wrap", "4× Claw Clips"],
    benefits: ["Zero heat damage", "Overnight pro volume", "Velvet + satin comfort"],
  },
  {
    id: 17,
    name: "Microcurrent Facial Toning Device",
    shortDescription: "At-home 5-minute facial lift with visible contouring results.",
    longDescription:
      "At-home 5-minute facial lift. Microcurrent technology visibly contours, tones, and reduces fine lines instantly.",
    originalPrice: 150.0,
    salePrice: 49.0,
    category: "Skincare",
    placeholderImages: productImages[17],
    placeholderVideo: VIDEO,
    included: ["1× Microcurrent Facial Device", "1× Conductive Gel", "1× USB-C Charging Cable"],
    benefits: ["Visible contouring", "Tones facial muscles", "Helps smooth fine lines"],
    badge: "✨ High Demand",
  },
  {
    id: 18,
    name: "Ionic Blowout Volumizer Brush",
    shortDescription: "Dries and styles in one pass for a frizz-free salon blowout.",
    longDescription:
      "Salon-quality blowout in minutes. Dries, volumizes, and styles simultaneously with frizz-free ionic technology.",
    originalPrice: 120.0,
    salePrice: 39.0,
    category: "Hair",
    placeholderImages: productImages[18],
    placeholderVideo: VIDEO,
    included: ["1× Ionic Volumizer Brush", "1× Styling Nozzle", "1× Heat-Resistant Storage Sleeve"],
    benefits: ["Ionic frizz control", "One-step drying + styling", "Instant root lift volume"],
  },
];

// Conversion order with strategic sold-out scarcity placements
const shuffleOrder = [15, 14, 16, 10, 3, 13, 17, 6, 18, 1, 11, 2, 5, 4, 12, 7];
export const products: Product[] = shuffleOrder
  .map((id) => baseProducts.find((p) => p.id === id))
  .filter((p): p is Product => Boolean(p));
