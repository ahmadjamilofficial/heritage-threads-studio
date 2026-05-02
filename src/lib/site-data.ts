import catFootwear from "@/assets/cat-footwear.jpg";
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
  fabric: string;
  price: number;
  salePrice?: number;
  image: string;
  badge?: string;
  description: string;
  sizes: string[];
  colors: string[];
};

export type SiteArticle = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  image: string;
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
    slug: "kurta",
    name: "Kurta",
    countLabel: "62 Styles",
    description: "Light ceremonial and casual kurtas with modern sleeves and softer front volume.",
    image: catKurta,
  },
  {
    slug: "unstitched",
    name: "Unstitched",
    countLabel: "90 Fabrics",
    description: "Premium wash-and-wear, cotton, and blended fabrics ready for your preferred pattern.",
    image: catUnstitched,
  },
  {
    slug: "footwear",
    name: "Footwear",
    countLabel: "21 Styles",
    description: "Formal khussa and leather pairs chosen to sit properly under tailored hems.",
    image: catFootwear,
  },
];

export const products: SiteProduct[] = [
  {
    id: "p-1",
    slug: "midnight-ceremony-sherwani",
    name: "Midnight Ceremony Sherwani",
    category: "sherwanis",
    fabric: "Jamawar with hand-finished facing",
    price: 48500,
    salePrice: 43650,
    image: heroImg,
    badge: "Festive Sale",
    description: "Slim ceremonial sherwani with softened chest canvas, matte buttoning, and clean gold piping.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Onyx", "Deep Sand"],
  },
  {
    id: "p-2",
    slug: "qasab-wedding-suit",
    name: "Qasab Wedding Suit",
    category: "suits",
    fabric: "Superfine blended suiting",
    price: 32900,
    image: catSuits,
    badge: "Best Seller",
    description: "A disciplined black suit with narrow notch lapel and structured waist suppression.",
    sizes: ["38", "40", "42", "44"],
    colors: ["Charcoal", "Black"],
  },
  {
    id: "p-3",
    slug: "saddar-signature-kurta",
    name: "Saddar Signature Kurta",
    category: "kurta",
    fabric: "Summer cotton",
    price: 8900,
    salePrice: 7600,
    image: catKurta,
    description: "Straight kurta with a sharper shoulder line and lower-hidden placket for a cleaner front.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Ivory", "Clay", "Ink"],
  },
  {
    id: "p-4",
    slug: "heritage-shalwar-set",
    name: "Heritage Shalwar Set",
    category: "shalwar-kameez",
    fabric: "Wash and wear premium",
    price: 12800,
    image: catShalwar,
    description: "A house essential with fuller movement through the trouser and a calibrated collar stance.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Pearl", "Stone", "Midnight"],
  },
  {
    id: "p-5",
    slug: "atelier-unstitched-volume-07",
    name: "Atelier Unstitched Volume 07",
    category: "unstitched",
    fabric: "Signature wash and wear",
    price: 6400,
    image: catUnstitched,
    description: "Three-piece fabric package selected for clean fall, low shine, and reliable stitching response.",
    sizes: ["4.25m"],
    colors: ["Clay", "Olive", "Smoke"],
  },
  {
    id: "p-6",
    slug: "rawalpindi-evening-khussa",
    name: "Rawalpindi Evening Khussa",
    category: "footwear",
    fabric: "Hand-finished leather",
    price: 11200,
    image: catFootwear,
    description: "Low-profile khussa with a sharper toe line intended for sherwani and kurta pairings.",
    sizes: ["41", "42", "43", "44"],
    colors: ["Ink", "Tan"],
  },
];

export const articles: SiteArticle[] = [
  {
    slug: "why-structured-shoulders-still-matter",
    title: "Why Structured Shoulders Still Matter in South Asian Menswear",
    excerpt: "A clean shoulder line changes how every kurta, coat, and suit carries itself in motion.",
    category: "Craft",
    readTime: "6 min",
    image: heritageImg,
  },
  {
    slug: "fabrics-for-lahore-karachi-and-islamabad-summers",
    title: "Fabrics for Lahore, Karachi, and Islamabad Summers",
    excerpt: "Heat, humidity, and travel each ask for a different weave. Most men buy too generically.",
    category: "Material",
    readTime: "5 min",
    image: catUnstitched,
  },
  {
    slug: "the-new-wedding-uniform",
    title: "The New Wedding Uniform: Cleaner Sherwanis, Less Noise",
    excerpt: "Heavier embroidery is not always more formal. Balance and proportion read richer.",
    category: "Ceremony",
    readTime: "4 min",
    image: catSherwani,
  },
];

export const atelierFacts = [
  { value: "1978", label: "Founded in Rawalpindi" },
  { value: "48+", label: "Years of tailored work" },
  { value: "12", label: "Stores across Pakistan" },
  { value: "500K+", label: "Clients served" },
];

export const cityStores = [
  {
    city: "Rawalpindi",
    address: "Bank Road, Saddar, Rawalpindi",
    phone: "+92 51 555 0001",
    hours: "11:00 AM to 9:00 PM",
  },
  {
    city: "Islamabad",
    address: "F-7 Markaz, Jinnah Super",
    phone: "+92 51 555 0018",
    hours: "11:00 AM to 9:00 PM",
  },
  {
    city: "Lahore",
    address: "MM Alam Road, Gulberg III",
    phone: "+92 42 3622 1147",
    hours: "12:00 PM to 10:00 PM",
  },
];

export const serviceBullets = [
  "Made-to-order suiting with fabric, fit, and finishing consultation",
  "Ceremonial sherwani program with delivery planning and fitting windows",
  "Saved measurement profile for repeat orders and family events",
  "Nationwide delivery with phase-by-phase progress visibility",
];

export const accountHighlights = [
  "Order history with current workshop phase",
  "Saved addresses and measurement preferences",
  "Repeat-order shortcuts for core garments",
];

export const adminModules = [
  { label: "Products", href: "/admin/products", note: "Catalog, pricing, variants, imagery" },
  { label: "Orders", href: "/admin/orders", note: "Phase management, packing, delivery readiness" },
  { label: "Sales", href: "/admin/sales", note: "Campaign windows, banner messaging, discount discipline" },
  { label: "Journal", href: "/admin/articles", note: "Editorial calendar, cover art, publishing state" },
];

export const policyBlocs = {
  shipping: [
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
