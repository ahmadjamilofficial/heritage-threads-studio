import catKurta from "@/assets/cat-kurta.jpg";
import catSherwani from "@/assets/cat-sherwani.jpg";
import catShalwar from "@/assets/cat-shalwar.jpg";
import catSuits from "@/assets/cat-suits.jpg";
import catUnstitched from "@/assets/cat-unstitched.jpg";
import heritageImg from "@/assets/heritage-craft.jpg";
import heroImg from "@/assets/hero-sherwani.jpg";

export type SiteCategory = {
  slug: string;
  name: string;
  countLabel: string;
  description: string;
  image: string;
};

export type SiteProduct = {
  id: string;
  slug: string;
  name: string;
  category: string;
  status?: "Draft" | "Published" | "Scheduled";
  collectionSlugs?: string[];
  fabric: string;
  price: number;
  salePrice?: number;
  image: string;
  gallery?: string[];
  badge?: string;
  description: string;
  sizes: string[];
  colors: string[];
  customizationLabel?: string;
};

export type SiteArticle = {
  id?: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  image: string;
  body?: string;
  published?: boolean;
};

export type SiteCollection = {
  id: string;
  slug: string;
  name: string;
  navLabel?: string;
  description: string;
  image: string;
  productSlugs: string[];
  active: boolean;
  showInNavbar?: boolean;
  sortOrder?: number;
  heroEyebrow?: string;
  heroTitle?: string;
  heroCopy?: string;
};

export type SiteSale = {
  id: string;
  title: string;
  description: string;
  discountPercent: number;
  startDate: string;
  endDate: string;
  bannerImage: string;
  active: boolean;
  ctaLabel: string;
  ctaHref: string;
  bannerTone: "dark" | "light";
  showOnHomepage: boolean;
};

export type SiteTopBarSettings = {
  enabled: boolean;
  message: string;
  ctaLabel: string;
  ctaHref: string;
};

export const mainNav = [
  { label: "New", href: "/shop?cat=new" },
  { label: "Suits", href: "/shop?cat=suits" },
  { label: "Shalwar Kameez", href: "/shop?cat=shalwar-kameez" },
  { label: "Sherwanis", href: "/shop?cat=sherwanis" },
  { label: "Kurta", href: "/shop?cat=kurta" },
  { label: "Unstitched", href: "/shop?cat=unstitched" },
  { label: "Journal", href: "/journal" },
  { label: "Sale", href: "/shop?sale=1" },
];

export const categories: SiteCategory[] = [
  {
    slug: "sherwanis",
    name: "Sherwanis",
    countLabel: "32 Styles",
    description: "Ceremonial silhouettes with hand-finished collars, understated threadwork, and weighted drape.",
    image: catSherwani,
  },
  {
    slug: "shalwar-kameez",
    name: "Shalwar Kameez",
    countLabel: "64 Styles",
    description: "Everyday tailoring sharpened through cleaner shoulders, deeper plackets, and custom fall.",
    image: catShalwar,
  },
  {
    slug: "suits",
    name: "Suits",
    countLabel: "48 Styles",
    description: "Structured two-piece and three-piece suiting cut for wedding, office, and evening rotation.",
    image: catSuits,
  },
  {
    slug: "dress-shirts",
    name: "Dress Shirts",
    countLabel: "36 Styles",
    description: "Structured shirting for office, ceremony, and formal layering with cleaner collars and sharper plackets.",
    image: catSuits,
  },
  {
    slug: "unstitched",
    name: "Unstitched",
    countLabel: "90 Fabrics",
    description: "Premium wash-and-wear, cotton, and blended fabrics ready for your preferred pattern.",
    image: catUnstitched,
  },
  {
    slug: "dress-pants",
    name: "Dress Pants",
    countLabel: "28 Styles",
    description: "Tailored formal trousers finished for ceremony, suiting, and everyday office dressing.",
    image: catShalwar,
  },
  {
    slug: "waistcoats",
    name: "Waistcoats",
    countLabel: "18 Styles",
    description: "Layering waistcoats cut for wedding programs, suiting sets, and refined standalone eastern styling.",
    image: catSuits,
  },
];

export const products: SiteProduct[] = [
  {
    id: "p-1",
    slug: "midnight-ceremony-sherwani",
    name: "Midnight Ceremony Sherwani",
    category: "sherwanis",
    status: "Published",
    collectionSlugs: ["festive-edit", "wedding-house"],
    fabric: "Jamawar with hand-finished facing",
    price: 48500,
    salePrice: 43650,
    image: heroImg,
    gallery: [heroImg, catSherwani],
    badge: "Festive Sale",
    description: "Slim ceremonial sherwani with softened chest canvas, matte buttoning, and clean gold piping.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Onyx", "Deep Sand"],
    customizationLabel: "Embroidery, collar, lining, or measurement notes",
  },
  {
    id: "p-2",
    slug: "qasab-wedding-suit",
    name: "Qasab Wedding Suit",
    category: "suits",
    status: "Published",
    collectionSlugs: ["wedding-house", "minimal-line"],
    fabric: "Superfine blended suiting",
    price: 32900,
    image: catSuits,
    gallery: [catSuits, heroImg],
    badge: "Best Seller",
    description: "A disciplined black suit with narrow notch lapel and structured waist suppression.",
    sizes: ["38", "40", "42", "44"],
    colors: ["Charcoal", "Black"],
    customizationLabel: "Trouser break, lapel preference, monogram, or body notes",
  },
  {
    id: "p-3",
    slug: "cantt-formal-dress-shirt",
    name: "Cantt Formal Dress Shirt",
    category: "dress-shirts",
    status: "Published",
    collectionSlugs: ["office-core"],
    fabric: "Premium cotton poplin",
    price: 8900,
    salePrice: 7600,
    image: catKurta,
    gallery: [catKurta, catSuits],
    description: "A refined dress shirt with a cleaner front, sharper collar stance, and formal finishing for suiting rotations.",
    sizes: ["15", "15.5", "16", "16.5", "17"],
    colors: ["White", "Sky", "Stone"],
    customizationLabel: "Collar, cuff, fit, or sleeve notes",
  },
  {
    id: "p-4",
    slug: "heritage-tailored-dress-pant",
    name: "Heritage Tailored Dress Pant",
    category: "dress-pants",
    status: "Published",
    collectionSlugs: ["office-core", "minimal-line"],
    fabric: "Blended suiting trouser cloth",
    price: 12800,
    image: catShalwar,
    gallery: [catShalwar, catSuits],
    description: "A sharp formal trouser with cleaner taper, disciplined rise, and finishing suited to complete tailoring programs.",
    sizes: ["30", "32", "34", "36", "38"],
    colors: ["Charcoal", "Stone", "Midnight"],
    customizationLabel: "Waist, hem break, taper, or seat notes",
  },
  {
    id: "p-5",
    slug: "atelier-unstitched-volume-07",
    name: "Atelier Unstitched Volume 07",
    category: "unstitched",
    status: "Published",
    collectionSlugs: ["summer-light"],
    fabric: "Signature wash and wear",
    price: 6400,
    image: catUnstitched,
    gallery: [catUnstitched, heritageImg],
    description: "Three-piece fabric package selected for clean fall, low shine, and reliable stitching response.",
    sizes: ["4.25m"],
    colors: ["Clay", "Olive", "Smoke"],
    customizationLabel: "Stitching preferences or reference cut notes",
  },
  {
    id: "p-6",
    slug: "saddar-signature-kurta",
    name: "Saddar Signature Kurta",
    category: "kurta",
    status: "Published",
    collectionSlugs: ["summer-light"],
    fabric: "Summer cotton",
    price: 11200,
    image: catKurta,
    gallery: [catKurta, catSherwani],
    description: "A straight kurta with cleaner shoulder balance and an understated placket for contemporary eastern dressing.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Ivory", "Clay", "Ink"],
    customizationLabel: "Cuff, placket, collar, or length notes",
  },
];

export const articles: SiteArticle[] = [
  {
    id: "a-1",
    slug: "why-structured-shoulders-still-matter",
    title: "Why Structured Shoulders Still Matter in South Asian Menswear",
    excerpt: "A clean shoulder line changes how every kurta, coat, and suit carries itself in motion.",
    category: "Craft",
    readTime: "6 min",
    image: heritageImg,
    body: "Structured shoulders stabilize posture and let the garment read cleaner in motion. That matters even more in ceremonial and tailored silhouettes where drape is visible from distance.",
    published: true,
  },
  {
    id: "a-2",
    slug: "fabrics-for-lahore-karachi-and-islamabad-summers",
    title: "Fabrics for Lahore, Karachi, and Islamabad Summers",
    excerpt: "Heat, humidity, and travel each ask for a different weave. Most men buy too generically.",
    category: "Material",
    readTime: "5 min",
    image: catUnstitched,
    body: "Dry heat, humidity, and formal travel put different pressure on the weave. Choosing by season alone usually leads to poor comfort and drape after the first few wears.",
    published: true,
  },
  {
    id: "a-3",
    slug: "the-new-wedding-uniform",
    title: "The New Wedding Uniform: Cleaner Sherwanis, Less Noise",
    excerpt: "Heavier embroidery is not always more formal. Balance and proportion read richer.",
    category: "Ceremony",
    readTime: "4 min",
    image: catSherwani,
    body: "Ceremonial menswear reads expensive when the proportion is right. Surface decoration should support the silhouette, not replace it.",
    published: true,
  },
];

export const collections: SiteCollection[] = [
  {
    id: "c-1",
    slug: "festive-edit",
    name: "Festive Edit",
    navLabel: "Festive Edit",
    description: "Sherwanis and event dressing calibrated for Eid dinners, receptions, and formal family gatherings.",
    image: catSherwani,
    productSlugs: ["midnight-ceremony-sherwani"],
    active: true,
    showInNavbar: true,
    sortOrder: 1,
    heroEyebrow: "Curated Page",
    heroTitle: "Festive Edit",
    heroCopy: "Ceremonial tailoring and event-led pieces arranged as a dedicated editorial page, not just a filter.",
  },
  {
    id: "c-2",
    slug: "summer-light",
    name: "Summer Wear",
    navLabel: "Summer Wear",
    description: "Breathable kurtas, shalwar sets, and fabrics built for travel and high temperatures.",
    image: catUnstitched,
    productSlugs: ["saddar-signature-kurta", "atelier-unstitched-volume-07"],
    active: true,
    showInNavbar: true,
    sortOrder: 2,
    heroEyebrow: "Seasonal Page",
    heroTitle: "Summer Wear",
    heroCopy: "Light fabrics, cleaner cuts, and day-to-evening pieces composed into a seasonal landing page.",
  },
  {
    id: "c-3",
    slug: "minimal-line",
    name: "Minimal Line",
    navLabel: "Minimalism",
    description: "Structured suiting, tailored dress pants, and disciplined wardrobe pieces with quieter surface treatment.",
    image: catSuits,
    productSlugs: ["qasab-wedding-suit", "heritage-tailored-dress-pant"],
    active: true,
    showInNavbar: true,
    sortOrder: 3,
    heroEyebrow: "Design Page",
    heroTitle: "Minimal Line",
    heroCopy: "Sharper silhouettes, restrained finishing, and a cleaner editorial mood inspired by luxury house merchandising.",
  },
  {
    id: "c-5",
    slug: "office-core",
    name: "Office Core",
    navLabel: "Office Core",
    description: "Dress shirts, tailored trousers, and complete formal menswear for polished everyday wardrobes.",
    image: catSuits,
    productSlugs: ["cantt-formal-dress-shirt", "heritage-tailored-dress-pant"],
    active: true,
    showInNavbar: false,
    sortOrder: 5,
    heroEyebrow: "Wardrobe Page",
    heroTitle: "Office Core",
    heroCopy: "Dress shirts and tailored separates assembled into a calmer page for repeat wardrobe building.",
  },
  {
    id: "c-4",
    slug: "wedding-house",
    name: "Wedding House",
    navLabel: "Wedding House",
    description: "Ceremonial silhouettes with sharper proportion and event-led styling.",
    image: heroImg,
    productSlugs: ["midnight-ceremony-sherwani", "qasab-wedding-suit"],
    active: true,
    showInNavbar: true,
    sortOrder: 4,
    heroEyebrow: "Ceremony Page",
    heroTitle: "Wedding House",
    heroCopy: "Formal tailoring, sherwanis, and ceremony dressing presented as a dedicated collection page.",
  },
];

export const sales: SiteSale[] = [
  {
    id: "s-1",
    title: "Grand Festive Sale",
    description: "Discounted ceremonial and suiting pieces with nationwide delivery across Pakistan.",
    discountPercent: 50,
    startDate: "2026-04-29",
    endDate: "2026-05-10",
    bannerImage: heroImg,
    active: true,
    ctaLabel: "Shop Sale",
    ctaHref: "/shop?sale=1",
    bannerTone: "dark",
    showOnHomepage: true,
  },
  {
    id: "s-2",
    title: "Summer Fabric Cut",
    description: "Seasonal movement on unstitched cloth and lighter kurta rotations.",
    discountPercent: 25,
    startDate: "2026-05-15",
    endDate: "2026-05-31",
    bannerImage: catUnstitched,
    active: true,
    ctaLabel: "Explore Fabrics",
    ctaHref: "/shop?sale=1",
    bannerTone: "light",
    showOnHomepage: true,
  },
];

export const defaultTopBarSettings: SiteTopBarSettings = {
  enabled: false,
  message: "",
  ctaLabel: "Discover Now",
  ctaHref: "/shop",
};

export const atelierFacts = [
  { value: "1978", label: "Serving from GT road, gondawala chowk, Gujranwala" },
  { value: "48+", label: "Years of tailored work" },
  { value: "12", label: "Stores across Pakistan" },
  { value: "500K+", label: "Clients served" },
];

export const cityStores = [
  {
    city: "Gujranwala",
    address: "GT road, gondawala chowk, Gujranwala",
    phone: "+92 322 3213800",
    hours: "12:00 PM to 10:00 PM",
  },
];

export const serviceBullets = [
  "Made-to-order suiting with fabric, fit, and finishing consultation",
  "Ceremonial sherwani program with delivery planning and fitting windows",
  "Saved measurement profile for repeat orders and family events",
  "All over Pakistan delivery with phase-by-phase progress visibility",
];

export const accountHighlights = [
  "Order history with current workshop phase",
  "Saved addresses and measurement preferences",
  "Repeat-order shortcuts for core garments",
];

export const adminModules = [
  { label: "Products", href: "/admin/products", note: "Catalog, pricing, variants, imagery" },
  { label: "Bulk Upload", href: "/admin/bulk-upload", note: "High-volume product image ingestion and catalog creation" },
  { label: "Pages", href: "/admin/collections", note: "Navbar entries, landing pages, product grouping, page imagery" },
  { label: "Orders", href: "/admin/orders", note: "Phase management, packing, delivery readiness" },
  { label: "Sales", href: "/admin/sales", note: "Campaign windows, banner messaging, discount discipline" },
  { label: "Journal", href: "/admin/articles", note: "Editorial calendar, cover art, publishing state" },
];

export const policyBlocs = {
  shipping: [
    "All over Pakistan delivery is available, including Punjab, Sindh, Khyber Pakhtunkhwa, Balochistan, AJK, and Gilgit-Baltistan.",
    "Pakistan-wide standard delivery takes 3 to 5 working days after finishing.",
    "Bespoke and wedding garments are dispatched only after final QC confirmation.",
    "A courier confirmation and workshop phase recap is sent once the parcel leaves the atelier.",
  ],
  returns: [
    "Ready-to-wear items can be exchanged within 7 days if unworn and unaltered.",
    "Custom-stitched garments are adjusted rather than refunded unless a production fault is confirmed.",
    "Sale items and ceremonial rush orders are final once dispatched.",
  ],
  sizing: [
    "If you know your suit size, start there and confirm chest, waist, shoulder, and sleeve.",
    "For traditional garments, height and preferred silhouette affect both kurta length and trouser volume.",
    "First-time clients should book a fitting visit or place one measured reference garment on hand.",
  ],
  privacy: [
    "We store account, address, and order information only to fulfill tailoring and support requests.",
    "Payment processing remains with the payment provider used at checkout.",
    "Measurement notes are kept only to improve repeat-order accuracy.",
  ],
  terms: [
    "Lead times shift during Eid and wedding season; delivery estimates remain best effort until tailoring begins.",
    "Custom garments may vary slightly from photography because cloth batches and finishing are handled by hand.",
    "Order status visibility is informational and does not override the atelier's final delivery confirmation.",
  ],
};

export const brandNarrative = {
  heroImage: heroImg,
  heritageImage: heritageImg,
};
