import { STORE_CONTACT } from "@/lib/store-contact";
import { stockImages } from "@/lib/stock-images";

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
  { label: "Sale", href: "/shop?sale=1" },
];

export const categories: SiteCategory[] = [
  {
    slug: "sherwanis",
    name: "Sherwanis",
    countLabel: "32 Styles",
    description: "Ceremonial silhouettes with hand-finished collars, understated threadwork, and weighted drape.",
    image: stockImages.sherwaniTraditional,
  },
  {
    slug: "shalwar-kameez",
    name: "Shalwar Kameez",
    countLabel: "64 Styles",
    description: "Everyday tailoring sharpened through cleaner shoulders, deeper plackets, and custom fall.",
    image: stockImages.shalwarPool,
  },
  {
    slug: "suits",
    name: "Suits",
    countLabel: "48 Styles",
    description: "Structured two-piece and three-piece suiting cut for wedding, office, and evening rotation.",
    image: stockImages.suitBlueStanding,
  },
  {
    slug: "dress-shirts",
    name: "Dress Shirts",
    countLabel: "36 Styles",
    description: "Structured shirting for office, ceremony, and formal layering with cleaner collars and sharper plackets.",
    image: stockImages.dressShirtMug,
  },
  {
    slug: "unstitched",
    name: "Unstitched",
    countLabel: "90 Fabrics",
    description: "Premium wash-and-wear, cotton, and blended fabrics ready for your preferred pattern.",
    image: stockImages.unstitchedTextile,
  },
  {
    slug: "dress-pants",
    name: "Dress Pants",
    countLabel: "28 Styles",
    description: "Tailored formal trousers finished for ceremony, suiting, and everyday office dressing.",
    image: stockImages.dressPantsDenim,
  },
  {
    slug: "waistcoats",
    name: "Waistcoats",
    countLabel: "18 Styles",
    description: "Layering waistcoats cut for wedding programs, suiting sets, and refined standalone eastern styling.",
    image: stockImages.suitBlackLapel,
  },
];

export const products: SiteProduct[] = [
  {
    "id": "p-1",
    "slug": "baadshah-bone-kurta",
    "name": "Baadshah Bone Kurta",
    "category": "kurta",
    "status": "Published",
    "collectionSlugs": [
      "summer-light",
      "festive-edit"
    ],
    "fabric": "Khaddar",
    "price": 6500.0,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0825.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0825.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0834.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0836.jpg"
    ],
    "description": "A house-cut silhouette refined for ceremonies, mehfils and considered occasions.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-2",
    "slug": "jashan-coal-kurta",
    "name": "Jashan Coal Kurta",
    "category": "kurta",
    "status": "Published",
    "collectionSlugs": [
      "summer-light",
      "festive-edit"
    ],
    "fabric": "Cotton Lawn",
    "price": 6500.0,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0839.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0839.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0840.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0841.jpg"
    ],
    "description": "A house-cut silhouette refined for ceremonies, mehfils and considered occasions.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": "",
    "salePrice": 5200.0
  },
  {
    "id": "p-3",
    "slug": "aalishan-sable-shalwar-kameez",
    "name": "Aalishan Sable Shalwar Kameez",
    "category": "shalwar-kameez",
    "status": "Published",
    "collectionSlugs": [
      "summer-light"
    ],
    "fabric": "Boski",
    "price": 7500.0,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0843.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0843.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0846.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0852.jpg"
    ],
    "description": "A house-cut silhouette refined for ceremonies, mehfils and considered occasions.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": "Featured",
    "salePrice": 6000.0
  },
  {
    "id": "p-4",
    "slug": "adab-slate-shalwar-kameez",
    "name": "Adab Slate Shalwar Kameez",
    "category": "shalwar-kameez",
    "status": "Published",
    "collectionSlugs": [
      "summer-light"
    ],
    "fabric": "Premium Linen",
    "price": 7500.0,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0854.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0854.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0855.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0858.jpg"
    ],
    "description": "A house-cut silhouette refined for ceremonies, mehfils and considered occasions.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": "Featured"
  },
  {
    "id": "p-5",
    "slug": "jashan-linen-shalwar-kameez",
    "name": "Jashan Linen Shalwar Kameez",
    "category": "shalwar-kameez",
    "status": "Published",
    "collectionSlugs": [
      "summer-light"
    ],
    "fabric": "Khaadi Cotton",
    "price": 5500.0,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0860.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0860.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0861.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0863.jpg"
    ],
    "description": "Tailored on demand by the house cutters with attention to shoulder line and rise.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": "Featured"
  },
  {
    "id": "p-6",
    "slug": "mahtab-espresso-shalwar-kameez",
    "name": "Mahtab Espresso Shalwar Kameez",
    "category": "shalwar-kameez",
    "status": "Published",
    "collectionSlugs": [
      "summer-light"
    ],
    "fabric": "Boski",
    "price": 6500.0,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0865.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0865.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0866.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0869.jpg"
    ],
    "description": "Hand-finished in the Janjua atelier with measured proportions and a clean drape.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": "Featured",
    "salePrice": 5200.0
  },
  {
    "id": "p-7",
    "slug": "noor-dune-shalwar-kameez",
    "name": "Noor Dune Shalwar Kameez",
    "category": "shalwar-kameez",
    "status": "Published",
    "collectionSlugs": [
      "summer-light"
    ],
    "fabric": "Premium Linen",
    "price": 6500.0,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0873.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0873.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0874.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0877.jpg"
    ],
    "description": "Hand-finished in the Janjua atelier with measured proportions and a clean drape.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": "Featured"
  },
  {
    "id": "p-8",
    "slug": "saadgi-coal-shalwar-kameez",
    "name": "Saadgi Coal Shalwar Kameez",
    "category": "shalwar-kameez",
    "status": "Published",
    "collectionSlugs": [
      "summer-light"
    ],
    "fabric": "Boski",
    "price": 8500.0,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0879.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0879.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0881.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0889.jpg"
    ],
    "description": "A house-cut silhouette refined for ceremonies, mehfils and considered occasions.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": "Featured",
    "salePrice": 6800.0
  },
  {
    "id": "p-9",
    "slug": "sahara-camel-shalwar-kameez",
    "name": "Sahara Camel Shalwar Kameez",
    "category": "shalwar-kameez",
    "status": "Published",
    "collectionSlugs": [
      "summer-light"
    ],
    "fabric": "Egyptian Cotton",
    "price": 7500.0,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0891.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0891.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0894.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0897.jpg"
    ],
    "description": "Hand-finished in the Janjua atelier with measured proportions and a clean drape.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": "Featured"
  },
  {
    "id": "p-10",
    "slug": "adab-pearl-shalwar-kameez",
    "name": "Adab Pearl Shalwar Kameez",
    "category": "shalwar-kameez",
    "status": "Published",
    "collectionSlugs": [
      "summer-light"
    ],
    "fabric": "Khaadi Cotton",
    "price": 7500.0,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0899.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0899.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0903.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0907.jpg"
    ],
    "description": "Tailored on demand by the house cutters with attention to shoulder line and rise.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-11",
    "slug": "aftab-ash-shalwar-kameez",
    "name": "Aftab Ash Shalwar Kameez",
    "category": "shalwar-kameez",
    "status": "Published",
    "collectionSlugs": [
      "summer-light"
    ],
    "fabric": "Wash & Wear",
    "price": 7500.0,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0911.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0911.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0915.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0918.jpg"
    ],
    "description": "Hand-finished in the Janjua atelier with measured proportions and a clean drape.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-12",
    "slug": "aftab-onyx-shalwar-kameez",
    "name": "Aftab Onyx Shalwar Kameez",
    "category": "shalwar-kameez",
    "status": "Published",
    "collectionSlugs": [
      "summer-light"
    ],
    "fabric": "Egyptian Cotton",
    "price": 5500.0,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0921.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0921.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0923.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0926.jpg"
    ],
    "description": "Tailored on demand by the house cutters with attention to shoulder line and rise.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-13",
    "slug": "husn-espresso-shalwar-kameez",
    "name": "Husn Espresso Shalwar Kameez",
    "category": "shalwar-kameez",
    "status": "Published",
    "collectionSlugs": [
      "summer-light"
    ],
    "fabric": "Boski",
    "price": 5500.0,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0929.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0929.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0932.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0934.jpg"
    ],
    "description": "Built around the wearer with the Janjua signature for fit, fall and finish.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-14",
    "slug": "khaas-walnut-shalwar-kameez",
    "name": "Khaas Walnut Shalwar Kameez",
    "category": "shalwar-kameez",
    "status": "Published",
    "collectionSlugs": [
      "summer-light"
    ],
    "fabric": "Wash & Wear",
    "price": 8500.0,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0935.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0935.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0943.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0948.jpg"
    ],
    "description": "Hand-finished in the Janjua atelier with measured proportions and a clean drape.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-15",
    "slug": "mahtab-pearl-shalwar-kameez",
    "name": "Mahtab Pearl Shalwar Kameez",
    "category": "shalwar-kameez",
    "status": "Published",
    "collectionSlugs": [
      "summer-light"
    ],
    "fabric": "Egyptian Cotton",
    "price": 6500.0,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0950.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0950.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0953.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0954.jpg"
    ],
    "description": "Built around the wearer with the Janjua signature for fit, fall and finish.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": "",
    "salePrice": 5200.0
  },
  {
    "id": "p-16",
    "slug": "noor-cream-shalwar-kameez",
    "name": "Noor Cream Shalwar Kameez",
    "category": "shalwar-kameez",
    "status": "Published",
    "collectionSlugs": [
      "summer-light"
    ],
    "fabric": "Khaadi Cotton",
    "price": 5500.0,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0956.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0956.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0958.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0963.jpg"
    ],
    "description": "Tailored on demand by the house cutters with attention to shoulder line and rise.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-17",
    "slug": "roohani-pewter-shalwar-kameez",
    "name": "Roohani Pewter Shalwar Kameez",
    "category": "shalwar-kameez",
    "status": "Published",
    "collectionSlugs": [
      "summer-light"
    ],
    "fabric": "Egyptian Cotton",
    "price": 8500.0,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0965.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0965.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0967.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0968.jpg"
    ],
    "description": "Tailored on demand by the house cutters with attention to shoulder line and rise.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-19",
    "slug": "shauk-slate-shalwar-kameez",
    "name": "Shauk Slate Shalwar Kameez",
    "category": "shalwar-kameez",
    "status": "Published",
    "collectionSlugs": [
      "summer-light"
    ],
    "fabric": "Egyptian Cotton",
    "price": 6500.0,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0969.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0969.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0976.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0979.jpg"
    ],
    "description": "Hand-finished in the Janjua atelier with measured proportions and a clean drape.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-20",
    "slug": "wajaahat-dune-shalwar-kameez",
    "name": "Wajaahat Dune Shalwar Kameez",
    "category": "shalwar-kameez",
    "status": "Published",
    "collectionSlugs": [
      "summer-light"
    ],
    "fabric": "Khaadi Cotton",
    "price": 8500.0,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0982.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0982.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0984.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0986.jpg"
    ],
    "description": "Hand-finished in the Janjua atelier with measured proportions and a clean drape.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-21",
    "slug": "zameen-walnut-shalwar-kameez",
    "name": "Zameen Walnut Shalwar Kameez",
    "category": "shalwar-kameez",
    "status": "Published",
    "collectionSlugs": [
      "summer-light"
    ],
    "fabric": "Boski",
    "price": 5500.0,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0988.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0988.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0990.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0991.jpg"
    ],
    "description": "Tailored on demand by the house cutters with attention to shoulder line and rise.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-22",
    "slug": "roshan-champagne-sherwani",
    "name": "Roshan Champagne Sherwani",
    "category": "sherwanis",
    "status": "Published",
    "collectionSlugs": [
      "festive-edit",
      "wedding-house"
    ],
    "fabric": "Brocade",
    "price": 62500.0,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0995.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0995.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0996.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0997.jpg"
    ],
    "description": "Hand-finished in the Janjua atelier with measured proportions and a clean drape.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": "Featured"
  },
  {
    "id": "p-23",
    "slug": "aftab-ash-sherwani",
    "name": "Aftab Ash Sherwani",
    "category": "sherwanis",
    "status": "Published",
    "collectionSlugs": [
      "festive-edit",
      "wedding-house"
    ],
    "fabric": "Brocade",
    "price": 42500.0,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0998.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0998.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0999.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1000.jpg"
    ],
    "description": "A house-cut silhouette refined for ceremonies, mehfils and considered occasions.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-24",
    "slug": "baadshah-bone-sherwani",
    "name": "Baadshah Bone Sherwani",
    "category": "sherwanis",
    "status": "Published",
    "collectionSlugs": [
      "festive-edit",
      "wedding-house"
    ],
    "fabric": "Raw Silk",
    "price": 62500.0,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1004.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1004.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1006.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1007.jpg"
    ],
    "description": "Hand-finished in the Janjua atelier with measured proportions and a clean drape.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-25",
    "slug": "hayat-espresso-sherwani",
    "name": "Hayat Espresso Sherwani",
    "category": "sherwanis",
    "status": "Published",
    "collectionSlugs": [
      "festive-edit",
      "wedding-house"
    ],
    "fabric": "Velvet",
    "price": 62500.0,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1012.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1012.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1014.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1015.jpg"
    ],
    "description": "Built around the wearer with the Janjua signature for fit, fall and finish.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-26",
    "slug": "hayat-smoke-sherwani",
    "name": "Hayat Smoke Sherwani",
    "category": "sherwanis",
    "status": "Published",
    "collectionSlugs": [
      "festive-edit",
      "wedding-house"
    ],
    "fabric": "Brocade",
    "price": 62500.0,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1018.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1018.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1019.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1028.jpg"
    ],
    "description": "Built around the wearer with the Janjua signature for fit, fall and finish.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-27",
    "slug": "naqsh-smoke-sherwani",
    "name": "Naqsh Smoke Sherwani",
    "category": "sherwanis",
    "status": "Published",
    "collectionSlugs": [
      "festive-edit",
      "wedding-house"
    ],
    "fabric": "Jamawar",
    "price": 85000.0,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1030.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1030.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1032.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1036.jpg"
    ],
    "description": "Built around the wearer with the Janjua signature for fit, fall and finish.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-28",
    "slug": "riwayat-coal-sherwani",
    "name": "Riwayat Coal Sherwani",
    "category": "sherwanis",
    "status": "Published",
    "collectionSlugs": [
      "festive-edit",
      "wedding-house"
    ],
    "fabric": "Jamawar",
    "price": 35000.0,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1041.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1041.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1043.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1044.jpg"
    ],
    "description": "A house-cut silhouette refined for ceremonies, mehfils and considered occasions.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-29",
    "slug": "aalishan-cream-pent-coat",
    "name": "Aalishan Cream Pent Coat",
    "category": "suits",
    "status": "Published",
    "collectionSlugs": [
      "wedding-house",
      "minimal-line",
      "office-core"
    ],
    "fabric": "Italian Wool",
    "price": 48000.0,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1046.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1046.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1049.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1050.jpg"
    ],
    "description": "Built around the wearer with the Janjua signature for fit, fall and finish.",
    "sizes": [
      "38",
      "40",
      "42",
      "44"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": "Featured",
    "salePrice": 38400.0
  },
  {
    "id": "p-30",
    "slug": "mahtab-smoke-pent-coat",
    "name": "Mahtab Smoke Pent Coat",
    "category": "suits",
    "status": "Published",
    "collectionSlugs": [
      "wedding-house",
      "minimal-line",
      "office-core"
    ],
    "fabric": "Cashmere Blend",
    "price": 58000.0,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1056.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1056.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0825.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0834.jpg"
    ],
    "description": "Built around the wearer with the Janjua signature for fit, fall and finish.",
    "sizes": [
      "38",
      "40",
      "42",
      "44"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": "Featured"
  },
  {
    "id": "p-31",
    "slug": "adab-ash-pent-coat",
    "name": "Adab Ash Pent Coat",
    "category": "suits",
    "status": "Published",
    "collectionSlugs": [
      "wedding-house",
      "minimal-line",
      "office-core"
    ],
    "fabric": "Cashmere Blend",
    "price": 78000.0,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0836.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0836.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0839.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0840.jpg"
    ],
    "description": "Tailored on demand by the house cutters with attention to shoulder line and rise.",
    "sizes": [
      "38",
      "40",
      "42",
      "44"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-32",
    "slug": "mehfil-coal-pent-coat",
    "name": "Mehfil Coal Pent Coat",
    "category": "suits",
    "status": "Published",
    "collectionSlugs": [
      "wedding-house",
      "minimal-line",
      "office-core"
    ],
    "fabric": "Super 120s",
    "price": 48000.0,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0841.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0841.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0843.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0846.jpg"
    ],
    "description": "A house-cut silhouette refined for ceremonies, mehfils and considered occasions.",
    "sizes": [
      "38",
      "40",
      "42",
      "44"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-33",
    "slug": "naqsh-ivory-pent-coat",
    "name": "Naqsh Ivory Pent Coat",
    "category": "suits",
    "status": "Published",
    "collectionSlugs": [
      "wedding-house",
      "minimal-line",
      "office-core"
    ],
    "fabric": "Tropical Wool",
    "price": 48000.0,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0852.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0852.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0854.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0855.jpg"
    ],
    "description": "Hand-finished in the Janjua atelier with measured proportions and a clean drape.",
    "sizes": [
      "38",
      "40",
      "42",
      "44"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": "",
    "salePrice": 38400.0
  },
  {
    "id": "p-34",
    "slug": "shauk-dune-pent-coat",
    "name": "Shauk Dune Pent Coat",
    "category": "suits",
    "status": "Published",
    "collectionSlugs": [
      "wedding-house",
      "minimal-line",
      "office-core"
    ],
    "fabric": "Tropical Wool",
    "price": 28000.0,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0858.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0858.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0860.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0861.jpg"
    ],
    "description": "Hand-finished in the Janjua atelier with measured proportions and a clean drape.",
    "sizes": [
      "38",
      "40",
      "42",
      "44"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": "",
    "salePrice": 22400.0
  },
  {
    "id": "p-35",
    "slug": "maharaj-ivory-sherwani",
    "name": "Maharaj Ivory Sherwani",
    "category": "sherwanis",
    "status": "Published",
    "collectionSlugs": [
      "festive-edit",
      "wedding-house"
    ],
    "fabric": "Raw Silk",
    "price": 75000,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0863.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0863.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0865.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0866.jpg"
    ],
    "description": "Hand-finished maharaj ivory sherwani from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": "Featured",
    "salePrice": 60000
  },
  {
    "id": "p-36",
    "slug": "shahzada-maroon-sherwani",
    "name": "Shahzada Maroon Sherwani",
    "category": "sherwanis",
    "status": "Published",
    "collectionSlugs": [
      "festive-edit",
      "wedding-house"
    ],
    "fabric": "Velvet",
    "price": 85000,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0869.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0869.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0873.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0874.jpg"
    ],
    "description": "Hand-finished shahzada maroon sherwani from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-37",
    "slug": "nawab-onyx-sherwani",
    "name": "Nawab Onyx Sherwani",
    "category": "sherwanis",
    "status": "Published",
    "collectionSlugs": [
      "festive-edit",
      "wedding-house"
    ],
    "fabric": "Brocade",
    "price": 95000,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0877.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0877.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0879.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0881.jpg"
    ],
    "description": "Hand-finished nawab onyx sherwani from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": "Featured"
  },
  {
    "id": "p-38",
    "slug": "daawat-champagne-sherwani",
    "name": "Daawat Champagne Sherwani",
    "category": "sherwanis",
    "status": "Published",
    "collectionSlugs": [
      "festive-edit",
      "wedding-house"
    ],
    "fabric": "Raw Silk",
    "price": 65000,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0889.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0889.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0891.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0894.jpg"
    ],
    "description": "Hand-finished daawat champagne sherwani from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": "",
    "salePrice": 52000
  },
  {
    "id": "p-39",
    "slug": "mehfil-burgundy-sherwani",
    "name": "Mehfil Burgundy Sherwani",
    "category": "sherwanis",
    "status": "Published",
    "collectionSlugs": [
      "festive-edit",
      "wedding-house"
    ],
    "fabric": "Velvet",
    "price": 78000,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0897.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0897.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0899.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0903.jpg"
    ],
    "description": "Hand-finished mehfil burgundy sherwani from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": "Featured"
  },
  {
    "id": "p-40",
    "slug": "riwayat-pearl-sherwani",
    "name": "Riwayat Pearl Sherwani",
    "category": "sherwanis",
    "status": "Published",
    "collectionSlugs": [
      "festive-edit",
      "wedding-house"
    ],
    "fabric": "Jamawar",
    "price": 55000,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0907.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0907.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0911.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0915.jpg"
    ],
    "description": "Hand-finished riwayat pearl sherwani from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-41",
    "slug": "shaadi-royal-blue-sherwani",
    "name": "Shaadi Royal Blue Sherwani",
    "category": "sherwanis",
    "status": "Published",
    "collectionSlugs": [
      "festive-edit",
      "wedding-house"
    ],
    "fabric": "Brocade",
    "price": 82000,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0918.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0918.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0921.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0923.jpg"
    ],
    "description": "Hand-finished shaadi royal blue sherwani from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": "",
    "salePrice": 65600
  },
  {
    "id": "p-42",
    "slug": "jashan-emerald-sherwani",
    "name": "Jashan Emerald Sherwani",
    "category": "sherwanis",
    "status": "Published",
    "collectionSlugs": [
      "festive-edit",
      "wedding-house"
    ],
    "fabric": "Silk Brocade",
    "price": 90000,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0926.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0926.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0929.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0932.jpg"
    ],
    "description": "Hand-finished jashan emerald sherwani from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": "Featured"
  },
  {
    "id": "p-43",
    "slug": "khaas-antique-gold-sherwani",
    "name": "Khaas Antique Gold Sherwani",
    "category": "sherwanis",
    "status": "Published",
    "collectionSlugs": [
      "festive-edit",
      "wedding-house"
    ],
    "fabric": "Tissue Silk",
    "price": 100000,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0934.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0934.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0935.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0943.jpg"
    ],
    "description": "Hand-finished khaas antique gold sherwani from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-44",
    "slug": "daulat-coal-sherwani",
    "name": "Daulat Coal Sherwani",
    "category": "sherwanis",
    "status": "Published",
    "collectionSlugs": [
      "festive-edit",
      "wedding-house"
    ],
    "fabric": "Wool Blend",
    "price": 58000,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0948.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0948.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0950.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0953.jpg"
    ],
    "description": "Hand-finished daulat coal sherwani from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": "",
    "salePrice": 46400
  },
  {
    "id": "p-45",
    "slug": "imtiyaz-bone-sherwani",
    "name": "Imtiyaz Bone Sherwani",
    "category": "sherwanis",
    "status": "Published",
    "collectionSlugs": [
      "festive-edit",
      "wedding-house"
    ],
    "fabric": "Raw Silk",
    "price": 65000,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0954.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0954.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0956.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0958.jpg"
    ],
    "description": "Hand-finished imtiyaz bone sherwani from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-46",
    "slug": "saaya-smoke-sherwani",
    "name": "Saaya Smoke Sherwani",
    "category": "sherwanis",
    "status": "Published",
    "collectionSlugs": [
      "festive-edit",
      "wedding-house"
    ],
    "fabric": "Velvet",
    "price": 72000,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0963.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0963.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0965.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0967.jpg"
    ],
    "description": "Hand-finished saaya smoke sherwani from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-47",
    "slug": "hashmi-walnut-sherwani",
    "name": "Hashmi Walnut Sherwani",
    "category": "sherwanis",
    "status": "Published",
    "collectionSlugs": [
      "festive-edit",
      "wedding-house"
    ],
    "fabric": "Jamawar",
    "price": 68000,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0968.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0968.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0969.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0976.jpg"
    ],
    "description": "Hand-finished hashmi walnut sherwani from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": "Featured",
    "salePrice": 54400
  },
  {
    "id": "p-48",
    "slug": "awal-cream-sherwani",
    "name": "Awal Cream Sherwani",
    "category": "sherwanis",
    "status": "Published",
    "collectionSlugs": [
      "festive-edit",
      "wedding-house"
    ],
    "fabric": "Brocade",
    "price": 78000,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0979.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0979.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0982.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0984.jpg"
    ],
    "description": "Hand-finished awal cream sherwani from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-49",
    "slug": "mirza-pewter-sherwani",
    "name": "Mirza Pewter Sherwani",
    "category": "sherwanis",
    "status": "Published",
    "collectionSlugs": [
      "festive-edit",
      "wedding-house"
    ],
    "fabric": "Raw Silk",
    "price": 62000,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0986.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0986.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0988.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0990.jpg"
    ],
    "description": "Hand-finished mirza pewter sherwani from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-50",
    "slug": "aashiyana-white-kurta",
    "name": "Aashiyana White Kurta",
    "category": "kurta",
    "status": "Published",
    "collectionSlugs": [
      "festive-edit",
      "summer-light"
    ],
    "fabric": "Cotton Lawn",
    "price": 4500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0991.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0991.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0995.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0996.jpg"
    ],
    "description": "Hand-finished aashiyana white kurta from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": "",
    "salePrice": 3600
  },
  {
    "id": "p-51",
    "slug": "behaal-sage-kurta",
    "name": "Behaal Sage Kurta",
    "category": "kurta",
    "status": "Published",
    "collectionSlugs": [
      "festive-edit",
      "summer-light"
    ],
    "fabric": "Khaddar",
    "price": 5500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0997.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0997.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0998.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0999.jpg"
    ],
    "description": "Hand-finished behaal sage kurta from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": "Featured"
  },
  {
    "id": "p-52",
    "slug": "chaaht-indigo-kurta",
    "name": "Chaaht Indigo Kurta",
    "category": "kurta",
    "status": "Published",
    "collectionSlugs": [
      "festive-edit",
      "summer-light"
    ],
    "fabric": "Boski",
    "price": 6500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1000.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1000.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1004.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1006.jpg"
    ],
    "description": "Hand-finished chaaht indigo kurta from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-53",
    "slug": "daawat-bone-kurta",
    "name": "Daawat Bone Kurta",
    "category": "kurta",
    "status": "Published",
    "collectionSlugs": [
      "festive-edit",
      "summer-light"
    ],
    "fabric": "Egyptian Cotton",
    "price": 5500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1007.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1007.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1012.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1014.jpg"
    ],
    "description": "Hand-finished daawat bone kurta from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-54",
    "slug": "eitbar-smoke-kurta",
    "name": "Eitbar Smoke Kurta",
    "category": "kurta",
    "status": "Published",
    "collectionSlugs": [
      "festive-edit",
      "summer-light"
    ],
    "fabric": "Wash & Wear",
    "price": 4500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1015.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1015.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1018.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1019.jpg"
    ],
    "description": "Hand-finished eitbar smoke kurta from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": "Featured",
    "salePrice": 3600
  },
  {
    "id": "p-55",
    "slug": "falak-cream-kurta",
    "name": "Falak Cream Kurta",
    "category": "kurta",
    "status": "Published",
    "collectionSlugs": [
      "festive-edit",
      "summer-light"
    ],
    "fabric": "Premium Linen",
    "price": 7500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1028.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1028.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1030.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1032.jpg"
    ],
    "description": "Hand-finished falak cream kurta from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-56",
    "slug": "gulzar-dune-kurta",
    "name": "Gulzar Dune Kurta",
    "category": "kurta",
    "status": "Published",
    "collectionSlugs": [
      "festive-edit",
      "summer-light"
    ],
    "fabric": "Khaddar",
    "price": 5500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1036.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1036.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1041.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1043.jpg"
    ],
    "description": "Hand-finished gulzar dune kurta from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-57",
    "slug": "hashr-coal-kurta",
    "name": "Hashr Coal Kurta",
    "category": "kurta",
    "status": "Published",
    "collectionSlugs": [
      "festive-edit",
      "summer-light"
    ],
    "fabric": "Boski",
    "price": 6500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1044.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1044.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1046.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1049.jpg"
    ],
    "description": "Hand-finished hashr coal kurta from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": "Featured"
  },
  {
    "id": "p-58",
    "slug": "iqbal-pearl-kurta",
    "name": "Iqbal Pearl Kurta",
    "category": "kurta",
    "status": "Published",
    "collectionSlugs": [
      "festive-edit",
      "summer-light"
    ],
    "fabric": "Cotton Lawn",
    "price": 3500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1050.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1050.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1056.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0825.jpg"
    ],
    "description": "Hand-finished iqbal pearl kurta from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": "",
    "salePrice": 2800
  },
  {
    "id": "p-59",
    "slug": "jameel-olive-kurta",
    "name": "Jameel Olive Kurta",
    "category": "kurta",
    "status": "Published",
    "collectionSlugs": [
      "festive-edit",
      "summer-light"
    ],
    "fabric": "Linen Blend",
    "price": 6500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0834.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0834.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0836.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0839.jpg"
    ],
    "description": "Hand-finished jameel olive kurta from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-60",
    "slug": "kohinoor-walnut-kurta",
    "name": "Kohinoor Walnut Kurta",
    "category": "kurta",
    "status": "Published",
    "collectionSlugs": [
      "festive-edit",
      "summer-light"
    ],
    "fabric": "Boski",
    "price": 7500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0840.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0840.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0841.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0843.jpg"
    ],
    "description": "Hand-finished kohinoor walnut kurta from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-61",
    "slug": "lehza-slate-kurta",
    "name": "Lehza Slate Kurta",
    "category": "kurta",
    "status": "Published",
    "collectionSlugs": [
      "festive-edit",
      "summer-light"
    ],
    "fabric": "Premium Linen",
    "price": 5500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0846.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0846.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0852.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0854.jpg"
    ],
    "description": "Hand-finished lehza slate kurta from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": "Featured"
  },
  {
    "id": "p-62",
    "slug": "vintage-charcoal-three-piece-suit",
    "name": "Vintage Charcoal Three-Piece Suit",
    "category": "suits",
    "status": "Published",
    "collectionSlugs": [
      "wedding-house",
      "minimal-line",
      "office-core"
    ],
    "fabric": "Italian Wool",
    "price": 95000,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0855.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0855.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0858.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0860.jpg"
    ],
    "description": "Hand-finished vintage charcoal three-piece suit from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "38",
      "40",
      "42",
      "44",
      "46"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": "Featured",
    "salePrice": 76000
  },
  {
    "id": "p-63",
    "slug": "royal-navy-tuxedo",
    "name": "Royal Navy Tuxedo",
    "category": "suits",
    "status": "Published",
    "collectionSlugs": [
      "wedding-house",
      "minimal-line",
      "office-core"
    ],
    "fabric": "Super 150s",
    "price": 100000,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0861.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0861.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0863.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0865.jpg"
    ],
    "description": "Hand-finished royal navy tuxedo from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "38",
      "40",
      "42",
      "44",
      "46"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": "Featured"
  },
  {
    "id": "p-64",
    "slug": "midnight-black-formal-suit",
    "name": "Midnight Black Formal Suit",
    "category": "suits",
    "status": "Published",
    "collectionSlugs": [
      "wedding-house",
      "minimal-line",
      "office-core"
    ],
    "fabric": "Cashmere Blend",
    "price": 85000,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0866.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0866.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0869.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0873.jpg"
    ],
    "description": "Hand-finished midnight black formal suit from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "38",
      "40",
      "42",
      "44",
      "46"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-65",
    "slug": "slate-grey-business-suit",
    "name": "Slate Grey Business Suit",
    "category": "suits",
    "status": "Published",
    "collectionSlugs": [
      "wedding-house",
      "minimal-line",
      "office-core"
    ],
    "fabric": "Super 120s",
    "price": 55000,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0874.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0874.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0877.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0879.jpg"
    ],
    "description": "Hand-finished slate grey business suit from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "38",
      "40",
      "42",
      "44",
      "46"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": "",
    "salePrice": 44000
  },
  {
    "id": "p-66",
    "slug": "bone-linen-summer-suit",
    "name": "Bone Linen Summer Suit",
    "category": "suits",
    "status": "Published",
    "collectionSlugs": [
      "wedding-house",
      "minimal-line",
      "office-core"
    ],
    "fabric": "Italian Linen",
    "price": 48000,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0881.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0881.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0889.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0891.jpg"
    ],
    "description": "Hand-finished bone linen summer suit from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "38",
      "40",
      "42",
      "44",
      "46"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": "Featured"
  },
  {
    "id": "p-67",
    "slug": "bordeaux-velvet-dinner-jacket",
    "name": "Bordeaux Velvet Dinner Jacket",
    "category": "suits",
    "status": "Published",
    "collectionSlugs": [
      "wedding-house",
      "minimal-line",
      "office-core"
    ],
    "fabric": "Velvet",
    "price": 78000,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0894.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0894.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0897.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0899.jpg"
    ],
    "description": "Hand-finished bordeaux velvet dinner jacket from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "38",
      "40",
      "42",
      "44",
      "46"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-68",
    "slug": "egyptian-cotton-unstitched-35m",
    "name": "Egyptian Cotton Unstitched 3.5m",
    "category": "unstitched",
    "status": "Published",
    "collectionSlugs": [
      "summer-light"
    ],
    "fabric": "Egyptian Cotton",
    "price": 4500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0903.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0903.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0907.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0911.jpg"
    ],
    "description": "Hand-finished egyptian cotton unstitched 3.5m from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "3.5m",
      "4m",
      "4.5m"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-69",
    "slug": "boski-premium-unstitched-fabric",
    "name": "Boski Premium Unstitched Fabric",
    "category": "unstitched",
    "status": "Published",
    "collectionSlugs": [
      "summer-light"
    ],
    "fabric": "Boski",
    "price": 6500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0915.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0915.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0918.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0921.jpg"
    ],
    "description": "Hand-finished boski premium unstitched fabric from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "3.5m",
      "4m",
      "4.5m"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-70",
    "slug": "wash-and-wear-charcoal-unstitched",
    "name": "Wash & Wear Charcoal Unstitched",
    "category": "unstitched",
    "status": "Published",
    "collectionSlugs": [
      "summer-light"
    ],
    "fabric": "Wash & Wear",
    "price": 5500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0923.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0923.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0926.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0929.jpg"
    ],
    "description": "Hand-finished wash & wear charcoal unstitched from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "3.5m",
      "4m",
      "4.5m"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-71",
    "slug": "khaadi-cotton-ivory-unstitched",
    "name": "Khaadi Cotton Ivory Unstitched",
    "category": "unstitched",
    "status": "Published",
    "collectionSlugs": [
      "summer-light"
    ],
    "fabric": "Khaadi Cotton",
    "price": 5500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0932.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0932.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0934.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0935.jpg"
    ],
    "description": "Hand-finished khaadi cotton ivory unstitched from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "3.5m",
      "4m",
      "4.5m"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-72",
    "slug": "linen-blend-olive-unstitched",
    "name": "Linen Blend Olive Unstitched",
    "category": "unstitched",
    "status": "Published",
    "collectionSlugs": [
      "summer-light"
    ],
    "fabric": "Linen Blend",
    "price": 7500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0943.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0943.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0948.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0950.jpg"
    ],
    "description": "Hand-finished linen blend olive unstitched from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "3.5m",
      "4m",
      "4.5m"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-73",
    "slug": "premium-wool-walnut-unstitched",
    "name": "Premium Wool Walnut Unstitched",
    "category": "unstitched",
    "status": "Published",
    "collectionSlugs": [
      "summer-light"
    ],
    "fabric": "Wool Blend",
    "price": 12500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0953.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0953.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0954.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0956.jpg"
    ],
    "description": "Hand-finished premium wool walnut unstitched from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "3.5m",
      "4m",
      "4.5m"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-74",
    "slug": "pure-cotton-white-unstitched",
    "name": "Pure Cotton White Unstitched",
    "category": "unstitched",
    "status": "Published",
    "collectionSlugs": [
      "summer-light"
    ],
    "fabric": "Cotton",
    "price": 3500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0958.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0958.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0963.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0965.jpg"
    ],
    "description": "Hand-finished pure cotton white unstitched from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "3.5m",
      "4m",
      "4.5m"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-75",
    "slug": "silk-touch-pearl-unstitched",
    "name": "Silk Touch Pearl Unstitched",
    "category": "unstitched",
    "status": "Published",
    "collectionSlugs": [
      "summer-light"
    ],
    "fabric": "Silk Blend",
    "price": 9500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0967.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0967.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0968.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0969.jpg"
    ],
    "description": "Hand-finished silk touch pearl unstitched from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "3.5m",
      "4m",
      "4.5m"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-76",
    "slug": "classic-charcoal-dress-pants",
    "name": "Classic Charcoal Dress Pants",
    "category": "dress-pants",
    "status": "Published",
    "collectionSlugs": [
      "office-core",
      "minimal-line"
    ],
    "fabric": "Italian Wool",
    "price": 8500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0976.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0976.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0979.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0982.jpg"
    ],
    "description": "Hand-finished classic charcoal dress pants from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "30",
      "32",
      "34",
      "36",
      "38",
      "40"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-77",
    "slug": "navy-tailored-trousers",
    "name": "Navy Tailored Trousers",
    "category": "dress-pants",
    "status": "Published",
    "collectionSlugs": [
      "office-core",
      "minimal-line"
    ],
    "fabric": "Super 120s",
    "price": 9500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0984.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0984.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0986.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0988.jpg"
    ],
    "description": "Hand-finished navy tailored trousers from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "30",
      "32",
      "34",
      "36",
      "38",
      "40"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-78",
    "slug": "black-formal-pants",
    "name": "Black Formal Pants",
    "category": "dress-pants",
    "status": "Published",
    "collectionSlugs": [
      "office-core",
      "minimal-line"
    ],
    "fabric": "Wool Blend",
    "price": 7500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0990.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0990.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0991.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0995.jpg"
    ],
    "description": "Hand-finished black formal pants from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "30",
      "32",
      "34",
      "36",
      "38",
      "40"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-79",
    "slug": "bone-linen-trousers",
    "name": "Bone Linen Trousers",
    "category": "dress-pants",
    "status": "Published",
    "collectionSlugs": [
      "office-core",
      "minimal-line"
    ],
    "fabric": "Italian Linen",
    "price": 6500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0996.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0996.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0997.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0998.jpg"
    ],
    "description": "Hand-finished bone linen trousers from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "30",
      "32",
      "34",
      "36",
      "38",
      "40"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-80",
    "slug": "slate-grey-office-pants",
    "name": "Slate Grey Office Pants",
    "category": "dress-pants",
    "status": "Published",
    "collectionSlugs": [
      "office-core",
      "minimal-line"
    ],
    "fabric": "Tropical Wool",
    "price": 7500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0999.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0999.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1000.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1004.jpg"
    ],
    "description": "Hand-finished slate grey office pants from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "30",
      "32",
      "34",
      "36",
      "38",
      "40"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-81",
    "slug": "walnut-pleated-trousers",
    "name": "Walnut Pleated Trousers",
    "category": "dress-pants",
    "status": "Published",
    "collectionSlugs": [
      "office-core",
      "minimal-line"
    ],
    "fabric": "Cashmere Blend",
    "price": 11500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1006.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1006.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1007.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1012.jpg"
    ],
    "description": "Hand-finished walnut pleated trousers from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "30",
      "32",
      "34",
      "36",
      "38",
      "40"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-82",
    "slug": "black-silk-waistcoat",
    "name": "Black Silk Waistcoat",
    "category": "waistcoats",
    "status": "Published",
    "collectionSlugs": [
      "wedding-house",
      "festive-edit"
    ],
    "fabric": "Silk",
    "price": 8500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1014.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1014.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1015.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1018.jpg"
    ],
    "description": "Hand-finished black silk waistcoat from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "38",
      "40",
      "42",
      "44"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-83",
    "slug": "charcoal-wool-waistcoat",
    "name": "Charcoal Wool Waistcoat",
    "category": "waistcoats",
    "status": "Published",
    "collectionSlugs": [
      "wedding-house",
      "festive-edit"
    ],
    "fabric": "Wool",
    "price": 9500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1019.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1019.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1028.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1030.jpg"
    ],
    "description": "Hand-finished charcoal wool waistcoat from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "38",
      "40",
      "42",
      "44"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-84",
    "slug": "bone-linen-waistcoat",
    "name": "Bone Linen Waistcoat",
    "category": "waistcoats",
    "status": "Published",
    "collectionSlugs": [
      "wedding-house",
      "festive-edit"
    ],
    "fabric": "Linen",
    "price": 7500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1032.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1032.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1036.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1041.jpg"
    ],
    "description": "Hand-finished bone linen waistcoat from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "38",
      "40",
      "42",
      "44"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-85",
    "slug": "navy-brocade-waistcoat",
    "name": "Navy Brocade Waistcoat",
    "category": "waistcoats",
    "status": "Published",
    "collectionSlugs": [
      "wedding-house",
      "festive-edit"
    ],
    "fabric": "Brocade",
    "price": 11500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1043.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1043.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1044.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1046.jpg"
    ],
    "description": "Hand-finished navy brocade waistcoat from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "38",
      "40",
      "42",
      "44"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-86",
    "slug": "crisp-white-oxford-shirt",
    "name": "Crisp White Oxford Shirt",
    "category": "dress-shirts",
    "status": "Published",
    "collectionSlugs": [
      "office-core"
    ],
    "fabric": "Egyptian Cotton",
    "price": 4500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1049.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1049.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1050.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_1056.jpg"
    ],
    "description": "Hand-finished crisp white oxford shirt from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-87",
    "slug": "sky-blue-business-shirt",
    "name": "Sky Blue Business Shirt",
    "category": "dress-shirts",
    "status": "Published",
    "collectionSlugs": [
      "office-core"
    ],
    "fabric": "Two-Ply Cotton",
    "price": 4500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0825.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0825.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0834.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0836.jpg"
    ],
    "description": "Hand-finished sky blue business shirt from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-88",
    "slug": "charcoal-formal-shirt",
    "name": "Charcoal Formal Shirt",
    "category": "dress-shirts",
    "status": "Published",
    "collectionSlugs": [
      "office-core"
    ],
    "fabric": "Premium Cotton",
    "price": 5500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0839.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0839.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0840.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0841.jpg"
    ],
    "description": "Hand-finished charcoal formal shirt from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-89",
    "slug": "pinpoint-bone-dress-shirt",
    "name": "Pinpoint Bone Dress Shirt",
    "category": "dress-shirts",
    "status": "Published",
    "collectionSlugs": [
      "office-core"
    ],
    "fabric": "Cotton Twill",
    "price": 5500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0843.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0843.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0846.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0852.jpg"
    ],
    "description": "Hand-finished pinpoint bone dress shirt from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  },
  {
    "id": "p-90",
    "slug": "navy-french-cuff-shirt",
    "name": "Navy French Cuff Shirt",
    "category": "dress-shirts",
    "status": "Published",
    "collectionSlugs": [
      "office-core"
    ],
    "fabric": "Egyptian Cotton",
    "price": 6500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0854.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0854.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0855.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0858.jpg"
    ],
    "description": "Hand-finished navy french cuff shirt from Janjua Tailors \u2014 measured cut, balanced drape, and considered detailing.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory",
      "Charcoal",
      "Walnut",
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes",
    "badge": ""
  }
];

export const articles: SiteArticle[] = [
  {
    id: "a-1",
    slug: "why-structured-shoulders-still-matter",
    title: "Why Structured Shoulders Still Matter in South Asian Menswear",
    excerpt: "A clean shoulder line changes how every kurta, coat, and suit carries itself in motion.",
    category: "Craft",
    readTime: "6 min",
    image: stockImages.greenShirtOutdoor,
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
    image: stockImages.sleevesRollUp,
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
    image: stockImages.sherwaniTraditional,
    body: "Ceremonial menswear reads expensive when the proportion is right. Surface decoration should support the silhouette, not replace it.",
    published: true,
  },
];

export const collections: SiteCollection[] = [
  {
    "id": "c-1",
    "slug": "festive-edit",
    "name": "Festive Edit",
    "navLabel": "Festive Edit",
    "description": "Sherwanis, kurtas and ceremonial pieces for Eid dinners and family events.",
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0879.jpg",
    "productSlugs": [
      "baadshah-bone-kurta",
      "jashan-coal-kurta",
      "maharaj-ivory-sherwani",
      "shahzada-maroon-sherwani",
      "nawab-onyx-sherwani",
      "daawat-champagne-sherwani",
      "mehfil-burgundy-sherwani",
      "riwayat-pearl-sherwani",
      "shaadi-royal-blue-sherwani",
      "jashan-emerald-sherwani",
      "khaas-antique-gold-sherwani",
      "daulat-coal-sherwani",
      "imtiyaz-bone-sherwani",
      "saaya-smoke-sherwani",
      "hashmi-walnut-sherwani",
      "awal-cream-sherwani",
      "mirza-pewter-sherwani",
      "aashiyana-white-kurta",
      "behaal-sage-kurta",
      "chaaht-indigo-kurta",
      "daawat-bone-kurta",
      "eitbar-smoke-kurta",
      "falak-cream-kurta",
      "gulzar-dune-kurta",
      "hashr-coal-kurta",
      "iqbal-pearl-kurta",
      "jameel-olive-kurta",
      "kohinoor-walnut-kurta",
      "lehza-slate-kurta",
      "black-silk-waistcoat",
      "charcoal-wool-waistcoat",
      "bone-linen-waistcoat",
      "navy-brocade-waistcoat",
      "roshan-champagne-sherwani",
      "aftab-ash-sherwani",
      "baadshah-bone-sherwani",
      "hayat-espresso-sherwani",
      "hayat-smoke-sherwani",
      "naqsh-smoke-sherwani",
      "riwayat-coal-sherwani"
    ],
    "active": true,
    "showInNavbar": true,
    "sortOrder": 1,
    "heroEyebrow": "Curated Page",
    "heroTitle": "Festive Edit",
    "heroCopy": "Ceremonial tailoring and event-led pieces arranged as a dedicated editorial page."
  },
  {
    "id": "c-2",
    "slug": "summer-light",
    "name": "Summer Wear",
    "navLabel": "Summer Wear",
    "description": "Breathable shalwar kameez and kurtas built for travel and high temperatures.",
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0879.jpg",
    "productSlugs": [
      "aalishan-sable-shalwar-kameez",
      "adab-slate-shalwar-kameez",
      "jashan-linen-shalwar-kameez",
      "mahtab-espresso-shalwar-kameez",
      "noor-dune-shalwar-kameez",
      "saadgi-coal-shalwar-kameez",
      "sahara-camel-shalwar-kameez",
      "adab-pearl-shalwar-kameez",
      "aftab-ash-shalwar-kameez",
      "aftab-onyx-shalwar-kameez",
      "husn-espresso-shalwar-kameez",
      "khaas-walnut-shalwar-kameez",
      "mahtab-pearl-shalwar-kameez",
      "noor-cream-shalwar-kameez",
      "roohani-pewter-shalwar-kameez",
      "shauk-slate-shalwar-kameez",
      "wajaahat-dune-shalwar-kameez",
      "zameen-walnut-shalwar-kameez",
      "aashiyana-white-kurta",
      "behaal-sage-kurta",
      "chaaht-indigo-kurta",
      "daawat-bone-kurta",
      "eitbar-smoke-kurta",
      "falak-cream-kurta",
      "gulzar-dune-kurta",
      "hashr-coal-kurta",
      "iqbal-pearl-kurta",
      "jameel-olive-kurta",
      "kohinoor-walnut-kurta",
      "lehza-slate-kurta",
      "egyptian-cotton-unstitched-35m",
      "boski-premium-unstitched-fabric",
      "wash-and-wear-charcoal-unstitched",
      "khaadi-cotton-ivory-unstitched",
      "linen-blend-olive-unstitched",
      "premium-wool-walnut-unstitched",
      "pure-cotton-white-unstitched",
      "silk-touch-pearl-unstitched"
    ],
    "active": true,
    "showInNavbar": true,
    "sortOrder": 2,
    "heroEyebrow": "Seasonal Page",
    "heroTitle": "Summer Wear",
    "heroCopy": "Light fabrics, cleaner cuts, day-to-evening pieces."
  },
  {
    "id": "c-3",
    "slug": "minimal-line",
    "name": "Minimal Line",
    "navLabel": "Minimalism",
    "description": "Structured suiting and disciplined wardrobe pieces with quieter surface treatment.",
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0948.jpg",
    "productSlugs": [
      "aalishan-cream-pent-coat",
      "mahtab-smoke-pent-coat",
      "adab-ash-pent-coat",
      "mehfil-coal-pent-coat",
      "naqsh-ivory-pent-coat",
      "shauk-dune-pent-coat",
      "vintage-charcoal-three-piece-suit",
      "royal-navy-tuxedo",
      "midnight-black-formal-suit",
      "slate-grey-business-suit",
      "bone-linen-summer-suit",
      "bordeaux-velvet-dinner-jacket",
      "classic-charcoal-dress-pants",
      "navy-tailored-trousers",
      "black-formal-pants",
      "bone-linen-trousers",
      "slate-grey-office-pants",
      "walnut-pleated-trousers"
    ],
    "active": true,
    "showInNavbar": true,
    "sortOrder": 3,
    "heroEyebrow": "Design Page",
    "heroTitle": "Minimal Line",
    "heroCopy": "Sharper silhouettes, restrained finishing, and a cleaner editorial mood."
  },
  {
    "id": "c-4",
    "slug": "wedding-house",
    "name": "Wedding House",
    "navLabel": "Wedding House",
    "description": "Ceremonial silhouettes with sharper proportion and event-led styling.",
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0954.jpg",
    "productSlugs": [
      "roshan-champagne-sherwani",
      "aftab-ash-sherwani",
      "baadshah-bone-sherwani",
      "hayat-espresso-sherwani",
      "hayat-smoke-sherwani",
      "naqsh-smoke-sherwani",
      "riwayat-coal-sherwani",
      "aalishan-cream-pent-coat",
      "mahtab-smoke-pent-coat",
      "adab-ash-pent-coat",
      "mehfil-coal-pent-coat",
      "naqsh-ivory-pent-coat",
      "shauk-dune-pent-coat",
      "maharaj-ivory-sherwani",
      "shahzada-maroon-sherwani",
      "nawab-onyx-sherwani",
      "daawat-champagne-sherwani",
      "mehfil-burgundy-sherwani",
      "riwayat-pearl-sherwani",
      "shaadi-royal-blue-sherwani",
      "jashan-emerald-sherwani",
      "khaas-antique-gold-sherwani",
      "daulat-coal-sherwani",
      "imtiyaz-bone-sherwani",
      "saaya-smoke-sherwani",
      "hashmi-walnut-sherwani",
      "awal-cream-sherwani",
      "mirza-pewter-sherwani",
      "vintage-charcoal-three-piece-suit",
      "royal-navy-tuxedo",
      "midnight-black-formal-suit",
      "slate-grey-business-suit",
      "bone-linen-summer-suit",
      "bordeaux-velvet-dinner-jacket",
      "black-silk-waistcoat",
      "charcoal-wool-waistcoat",
      "bone-linen-waistcoat",
      "navy-brocade-waistcoat"
    ],
    "active": true,
    "showInNavbar": true,
    "sortOrder": 4,
    "heroEyebrow": "Ceremony Page",
    "heroTitle": "Wedding House",
    "heroCopy": "Formal tailoring, sherwanis, and ceremony dressing as a dedicated page."
  },
  {
    "id": "c-5",
    "slug": "office-core",
    "name": "Office Core",
    "navLabel": "Office Core",
    "description": "Tailored suiting for polished everyday wardrobes.",
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0948.jpg",
    "productSlugs": [
      "aalishan-cream-pent-coat",
      "mahtab-smoke-pent-coat",
      "adab-ash-pent-coat",
      "mehfil-coal-pent-coat",
      "naqsh-ivory-pent-coat",
      "shauk-dune-pent-coat",
      "vintage-charcoal-three-piece-suit",
      "royal-navy-tuxedo",
      "midnight-black-formal-suit",
      "slate-grey-business-suit",
      "bone-linen-summer-suit",
      "bordeaux-velvet-dinner-jacket",
      "classic-charcoal-dress-pants",
      "navy-tailored-trousers",
      "black-formal-pants",
      "bone-linen-trousers",
      "slate-grey-office-pants",
      "walnut-pleated-trousers",
      "crisp-white-oxford-shirt",
      "sky-blue-business-shirt",
      "charcoal-formal-shirt",
      "pinpoint-bone-dress-shirt",
      "navy-french-cuff-shirt"
    ],
    "active": true,
    "showInNavbar": false,
    "sortOrder": 5,
    "heroEyebrow": "Wardrobe Page",
    "heroTitle": "Office Core",
    "heroCopy": "Dress suiting and tailored separates assembled into a calmer page."
  }
];

export const sales: SiteSale[] = [
  {
    "id": "s-1",
    "title": "Winter Wedding Edit",
    "description": "Hand-finished sherwanis, prince coats and pent coats \u2014 20% off select pieces.",
    "discountPercent": 20,
    "startDate": "2026-06-07",
    "endDate": "2026-07-09",
    "bannerImage": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0984.jpg",
    "active": true,
    "ctaLabel": "Shop Wedding",
    "ctaHref": "/collections/wedding-house",
    "bannerTone": "dark",
    "showOnHomepage": true
  },
  {
    "id": "s-2",
    "title": "Festive Shalwar Kameez Offer",
    "description": "Signature shalwar kameez stitched in-house \u2014 limited festive pricing.",
    "discountPercent": 15,
    "startDate": "2026-06-08",
    "endDate": "2026-06-30",
    "bannerImage": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog2/DSC_0825.jpg",
    "active": true,
    "ctaLabel": "Shop Shalwar",
    "ctaHref": "/shop?cat=shalwar-kameez",
    "bannerTone": "light",
    "showOnHomepage": true
  }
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
    address: STORE_CONTACT.address,
    phone: STORE_CONTACT.phone,
    hours: STORE_CONTACT.hours,
    email: STORE_CONTACT.email,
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
  heroImage: stockImages.suitBlueStanding,
  heritageImage: stockImages.greenShirtOutdoor,
};
