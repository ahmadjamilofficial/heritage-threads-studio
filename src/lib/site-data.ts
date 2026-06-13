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
    "slug": "sky-blue-summer-shalwar-kameez",
    "name": "Sky Blue Summer Shalwar Kameez",
    "category": "shalwar-kameez",
    "status": "Published",
    "collectionSlugs": [
      "summer-light",
      "office-core"
    ],
    "fabric": "Wash & Wear",
    "price": 6500,
    "salePrice": 5200,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0825.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0825.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0834.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0836.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0840.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0841.jpg"
    ],
    "badge": "New",
    "description": "Authentic Janjua Tailors sky blue summer shalwar kameez photographed from the provided house catalogue, finished with made-to-measure adjustments.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "Custom"
    ],
    "colors": [
      "Sky Blue"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes"
  },
  {
    "id": "p-2",
    "slug": "slate-grey-classic-shalwar-kameez",
    "name": "Slate Grey Classic Shalwar Kameez",
    "category": "shalwar-kameez",
    "status": "Published",
    "collectionSlugs": [
      "summer-light"
    ],
    "fabric": "Premium Cotton",
    "price": 7500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0854.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0854.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0855.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0858.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0860.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0863.jpg"
    ],
    "badge": "Featured",
    "description": "Authentic Janjua Tailors slate grey classic shalwar kameez photographed from the provided house catalogue, finished with made-to-measure adjustments.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "Custom"
    ],
    "colors": [
      "Slate Grey"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes"
  },
  {
    "id": "p-3",
    "slug": "teal-waistcoat-shalwar-kameez",
    "name": "Teal Waistcoat Shalwar Kameez",
    "category": "shalwar-kameez",
    "status": "Published",
    "collectionSlugs": [
      "festive-edit",
      "summer-light"
    ],
    "fabric": "Textured Cotton",
    "price": 8500,
    "salePrice": 6800,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0877.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0877.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0879.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0894.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0897.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0899.jpg"
    ],
    "badge": "Featured",
    "description": "Authentic Janjua Tailors teal waistcoat shalwar kameez photographed from the provided house catalogue, finished with made-to-measure adjustments.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "Custom"
    ],
    "colors": [
      "Teal",
      "Black"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes"
  },
  {
    "id": "p-4",
    "slug": "sand-beige-shalwar-kameez",
    "name": "Sand Beige Shalwar Kameez",
    "category": "shalwar-kameez",
    "status": "Published",
    "collectionSlugs": [
      "summer-light"
    ],
    "fabric": "Khaadi Cotton",
    "price": 5500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0903.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0903.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0907.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0911.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0915.jpg"
    ],
    "badge": "",
    "description": "Authentic Janjua Tailors sand beige shalwar kameez photographed from the provided house catalogue, finished with made-to-measure adjustments.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "Custom"
    ],
    "colors": [
      "Sand Beige"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes"
  },
  {
    "id": "p-5",
    "slug": "light-blue-pocket-shalwar-kameez",
    "name": "Light Blue Pocket Shalwar Kameez",
    "category": "shalwar-kameez",
    "status": "Published",
    "collectionSlugs": [
      "summer-light",
      "office-core"
    ],
    "fabric": "Wash & Wear",
    "price": 6500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0926.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0926.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0929.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0932.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0934.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0935.jpg"
    ],
    "badge": "",
    "description": "Authentic Janjua Tailors light blue pocket shalwar kameez photographed from the provided house catalogue, finished with made-to-measure adjustments.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "Custom"
    ],
    "colors": [
      "Light Blue"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes"
  },
  {
    "id": "p-6",
    "slug": "ivory-eid-shalwar-kameez",
    "name": "Ivory Eid Shalwar Kameez",
    "category": "shalwar-kameez",
    "status": "Published",
    "collectionSlugs": [
      "summer-light",
      "festive-edit"
    ],
    "fabric": "Egyptian Cotton",
    "price": 7500,
    "salePrice": 6000,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0958.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0958.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0963.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0965.jpg"
    ],
    "badge": "",
    "description": "Authentic Janjua Tailors ivory eid shalwar kameez photographed from the provided house catalogue, finished with made-to-measure adjustments.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "Custom"
    ],
    "colors": [
      "Ivory",
      "Cream"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes"
  },
  {
    "id": "p-7",
    "slug": "white-formal-shalwar-kameez",
    "name": "White Formal Shalwar Kameez",
    "category": "shalwar-kameez",
    "status": "Published",
    "collectionSlugs": [
      "summer-light",
      "festive-edit"
    ],
    "fabric": "Cotton Lawn",
    "price": 6500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0968.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0968.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0976.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0979.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0984.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0986.jpg"
    ],
    "badge": "",
    "description": "Authentic Janjua Tailors white formal shalwar kameez photographed from the provided house catalogue, finished with made-to-measure adjustments.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "Custom"
    ],
    "colors": [
      "White"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes"
  },
  {
    "id": "p-8",
    "slug": "mint-embroidered-kurta",
    "name": "Mint Embroidered Kurta",
    "category": "kurta",
    "status": "Published",
    "collectionSlugs": [
      "festive-edit",
      "summer-light"
    ],
    "fabric": "Embroidered Cotton",
    "price": 8500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0995.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0995.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0996.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0997.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0998.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0999.jpg"
    ],
    "badge": "Featured",
    "description": "Authentic Janjua Tailors mint embroidered kurta photographed from the provided house catalogue, finished with made-to-measure adjustments.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "Custom"
    ],
    "colors": [
      "Mint"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes"
  },
  {
    "id": "p-9",
    "slug": "aqua-embroidered-kurta",
    "name": "Aqua Embroidered Kurta",
    "category": "kurta",
    "status": "Published",
    "collectionSlugs": [
      "festive-edit",
      "summer-light"
    ],
    "fabric": "Embroidered Cotton",
    "price": 7500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_1000.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_1000.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_1004.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_1006.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_1007.jpg"
    ],
    "badge": "",
    "description": "Authentic Janjua Tailors aqua embroidered kurta photographed from the provided house catalogue, finished with made-to-measure adjustments.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "Custom"
    ],
    "colors": [
      "Aqua Blue"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes"
  },
  {
    "id": "p-10",
    "slug": "peach-heritage-kurta",
    "name": "Peach Heritage Kurta",
    "category": "kurta",
    "status": "Published",
    "collectionSlugs": [
      "festive-edit",
      "summer-light"
    ],
    "fabric": "Cotton Jacquard",
    "price": 6500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_1012.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_1012.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_1014.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_1015.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_1018.jpg"
    ],
    "badge": "",
    "description": "Authentic Janjua Tailors peach heritage kurta photographed from the provided house catalogue, finished with made-to-measure adjustments.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "Custom"
    ],
    "colors": [
      "Peach"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes"
  },
  {
    "id": "p-11",
    "slug": "powder-blue-embroidered-kurta",
    "name": "Powder Blue Embroidered Kurta",
    "category": "kurta",
    "status": "Published",
    "collectionSlugs": [
      "festive-edit",
      "summer-light"
    ],
    "fabric": "Premium Cotton",
    "price": 8500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_1019.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_1019.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_1028.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_1030.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_1032.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_1041.jpg"
    ],
    "badge": "New",
    "description": "Authentic Janjua Tailors powder blue embroidered kurta photographed from the provided house catalogue, finished with made-to-measure adjustments.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "Custom"
    ],
    "colors": [
      "Powder Blue"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes"
  },
  {
    "id": "p-12",
    "slug": "navy-senior-shalwar-kameez",
    "name": "Navy Senior Shalwar Kameez",
    "category": "shalwar-kameez",
    "status": "Published",
    "collectionSlugs": [
      "summer-light",
      "minimal-line"
    ],
    "fabric": "Wash & Wear",
    "price": 8500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_1044.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_1044.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_1046.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_1049.jpg"
    ],
    "badge": "",
    "description": "Authentic Janjua Tailors navy senior shalwar kameez photographed from the provided house catalogue, finished with made-to-measure adjustments.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "Custom"
    ],
    "colors": [
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes"
  },
  {
    "id": "p-13",
    "slug": "purple-office-dress-shirt",
    "name": "Purple Office Dress Shirt",
    "category": "dress-shirts",
    "status": "Published",
    "collectionSlugs": [
      "office-core",
      "minimal-line"
    ],
    "fabric": "Premium Cotton",
    "price": 5500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_1050.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_1050.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_1056.jpg"
    ],
    "badge": "",
    "description": "Authentic Janjua Tailors purple office dress shirt photographed from the provided house catalogue, finished with made-to-measure adjustments.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "Custom"
    ],
    "colors": [
      "Purple"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes"
  },
  {
    "id": "p-14",
    "slug": "blue-detail-dress-shirt",
    "name": "Blue Detail Dress Shirt",
    "category": "dress-shirts",
    "status": "Published",
    "collectionSlugs": [
      "office-core"
    ],
    "fabric": "Premium Cotton",
    "price": 5500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0834.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0834.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0836.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0840.jpg"
    ],
    "badge": "",
    "description": "Authentic Janjua Tailors blue detail dress shirt photographed from the provided house catalogue, finished with made-to-measure adjustments.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "Custom"
    ],
    "colors": [
      "Blue"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes"
  },
  {
    "id": "p-15",
    "slug": "slate-detail-dress-shirt",
    "name": "Slate Detail Dress Shirt",
    "category": "dress-shirts",
    "status": "Published",
    "collectionSlugs": [
      "office-core"
    ],
    "fabric": "Cotton Twill",
    "price": 5500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0858.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0858.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0860.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0863.jpg"
    ],
    "badge": "",
    "description": "Authentic Janjua Tailors slate detail dress shirt photographed from the provided house catalogue, finished with made-to-measure adjustments.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "Custom"
    ],
    "colors": [
      "Slate Grey"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes"
  },
  {
    "id": "p-16",
    "slug": "light-blue-oxford-shirt",
    "name": "Light Blue Oxford Shirt",
    "category": "dress-shirts",
    "status": "Published",
    "collectionSlugs": [
      "office-core"
    ],
    "fabric": "Oxford Cotton",
    "price": 6500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0929.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0929.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0932.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0934.jpg"
    ],
    "badge": "Featured",
    "description": "Authentic Janjua Tailors light blue oxford shirt photographed from the provided house catalogue, finished with made-to-measure adjustments.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "Custom"
    ],
    "colors": [
      "Light Blue"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes"
  },
  {
    "id": "p-17",
    "slug": "maroon-classic-waistcoat",
    "name": "Maroon Classic Waistcoat",
    "category": "waistcoats",
    "status": "Published",
    "collectionSlugs": [
      "festive-edit",
      "wedding-house"
    ],
    "fabric": "Suiting Blend",
    "price": 9500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0918.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0918.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0921.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0873.jpg"
    ],
    "badge": "",
    "description": "Authentic Janjua Tailors maroon classic waistcoat photographed from the provided house catalogue, finished with made-to-measure adjustments.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "Custom"
    ],
    "colors": [
      "Maroon",
      "Beige"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes"
  },
  {
    "id": "p-18",
    "slug": "charcoal-button-waistcoat",
    "name": "Charcoal Button Waistcoat",
    "category": "waistcoats",
    "status": "Published",
    "collectionSlugs": [
      "minimal-line",
      "wedding-house"
    ],
    "fabric": "Wool Blend",
    "price": 10500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0873.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0873.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0874.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0950.jpg"
    ],
    "badge": "",
    "description": "Authentic Janjua Tailors charcoal button waistcoat photographed from the provided house catalogue, finished with made-to-measure adjustments.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "Custom"
    ],
    "colors": [
      "Charcoal"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes"
  },
  {
    "id": "p-19",
    "slug": "teal-brocade-waistcoat",
    "name": "Teal Brocade Waistcoat",
    "category": "waistcoats",
    "status": "Published",
    "collectionSlugs": [
      "festive-edit",
      "wedding-house"
    ],
    "fabric": "Brocade",
    "price": 11500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0894.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0894.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0897.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0899.jpg"
    ],
    "badge": "",
    "description": "Authentic Janjua Tailors teal brocade waistcoat photographed from the provided house catalogue, finished with made-to-measure adjustments.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "Custom"
    ],
    "colors": [
      "Teal"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes"
  },
  {
    "id": "p-20",
    "slug": "black-executive-suit",
    "name": "Black Executive Suit",
    "category": "suits",
    "status": "Published",
    "collectionSlugs": [
      "office-core",
      "minimal-line"
    ],
    "fabric": "Wool Blend",
    "price": 42000,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2861.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2861.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2862.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2863.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2864.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2865.jpg"
    ],
    "badge": "Featured",
    "description": "Authentic Janjua Tailors black executive suit photographed from the provided house catalogue, finished with made-to-measure adjustments.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "Custom"
    ],
    "colors": [
      "Black"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes"
  },
  {
    "id": "p-21",
    "slug": "purple-check-business-suit",
    "name": "Purple Check Business Suit",
    "category": "suits",
    "status": "Published",
    "collectionSlugs": [
      "office-core",
      "minimal-line"
    ],
    "fabric": "Check Suiting",
    "price": 48000,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2866.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2866.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2870.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2871.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2874.jpg"
    ],
    "badge": "",
    "description": "Authentic Janjua Tailors purple check business suit photographed from the provided house catalogue, finished with made-to-measure adjustments.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "Custom"
    ],
    "colors": [
      "Purple"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes"
  },
  {
    "id": "p-22",
    "slug": "slate-grey-business-suit",
    "name": "Slate Grey Business Suit",
    "category": "suits",
    "status": "Published",
    "collectionSlugs": [
      "office-core",
      "minimal-line"
    ],
    "fabric": "Wool Blend",
    "price": 45000,
    "salePrice": 39000,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2876.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2876.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2877.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2878.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2883.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2884.jpg"
    ],
    "badge": "New",
    "description": "Authentic Janjua Tailors slate grey business suit photographed from the provided house catalogue, finished with made-to-measure adjustments.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "Custom"
    ],
    "colors": [
      "Slate Grey"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes"
  },
  {
    "id": "p-23",
    "slug": "midnight-navy-dinner-suit",
    "name": "Midnight Navy Dinner Suit",
    "category": "suits",
    "status": "Published",
    "collectionSlugs": [
      "wedding-house",
      "minimal-line"
    ],
    "fabric": "Formal Suiting",
    "price": 68000,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2887.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2887.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2889.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2891.jpg"
    ],
    "badge": "Featured",
    "description": "Authentic Janjua Tailors midnight navy dinner suit photographed from the provided house catalogue, finished with made-to-measure adjustments.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "Custom"
    ],
    "colors": [
      "Midnight Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes"
  },
  {
    "id": "p-24",
    "slug": "royal-blue-mandarin-suit",
    "name": "Royal Blue Mandarin Suit",
    "category": "suits",
    "status": "Published",
    "collectionSlugs": [
      "wedding-house",
      "festive-edit"
    ],
    "fabric": "Premium Suiting",
    "price": 52000,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2892.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2892.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2895.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2896.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2898.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2900.jpg"
    ],
    "badge": "",
    "description": "Authentic Janjua Tailors royal blue mandarin suit photographed from the provided house catalogue, finished with made-to-measure adjustments.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "Custom"
    ],
    "colors": [
      "Royal Blue"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes"
  },
  {
    "id": "p-25",
    "slug": "navy-three-piece-suit",
    "name": "Navy Three Piece Suit",
    "category": "suits",
    "status": "Published",
    "collectionSlugs": [
      "wedding-house",
      "office-core"
    ],
    "fabric": "Wool Blend",
    "price": 58000,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2911.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2911.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2913.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2915.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2918.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2919.jpg"
    ],
    "badge": "",
    "description": "Authentic Janjua Tailors navy three piece suit photographed from the provided house catalogue, finished with made-to-measure adjustments.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "Custom"
    ],
    "colors": [
      "Navy"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes"
  },
  {
    "id": "p-26",
    "slug": "sky-check-blazer",
    "name": "Sky Check Blazer",
    "category": "suits",
    "status": "Published",
    "collectionSlugs": [
      "office-core",
      "minimal-line"
    ],
    "fabric": "Check Suiting",
    "price": 38000,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2923.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2923.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2925.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2928.jpg"
    ],
    "badge": "",
    "description": "Authentic Janjua Tailors sky check blazer photographed from the provided house catalogue, finished with made-to-measure adjustments.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "Custom"
    ],
    "colors": [
      "Sky Blue"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes"
  },
  {
    "id": "p-27",
    "slug": "olive-embroidered-sherwani",
    "name": "Olive Embroidered Sherwani",
    "category": "sherwanis",
    "status": "Published",
    "collectionSlugs": [
      "wedding-house",
      "festive-edit"
    ],
    "fabric": "Embroidered Raw Silk",
    "price": 85000,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2930.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2930.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2932.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2935.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2938.jpg"
    ],
    "badge": "Featured",
    "description": "Authentic Janjua Tailors olive embroidered sherwani photographed from the provided house catalogue, finished with made-to-measure adjustments.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "Custom"
    ],
    "colors": [
      "Olive"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes"
  },
  {
    "id": "p-28",
    "slug": "black-textured-sherwani",
    "name": "Black Textured Sherwani",
    "category": "sherwanis",
    "status": "Published",
    "collectionSlugs": [
      "wedding-house",
      "festive-edit"
    ],
    "fabric": "Textured Jamawar",
    "price": 92000,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2940.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2940.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2941.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2943.jpg"
    ],
    "badge": "",
    "description": "Authentic Janjua Tailors black textured sherwani photographed from the provided house catalogue, finished with made-to-measure adjustments.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "Custom"
    ],
    "colors": [
      "Black"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes"
  },
  {
    "id": "p-29",
    "slug": "black-groom-sherwani",
    "name": "Black Groom Sherwani",
    "category": "sherwanis",
    "status": "Published",
    "collectionSlugs": [
      "wedding-house"
    ],
    "fabric": "Jamawar",
    "price": 100000,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2944.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2944.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2945.jpg"
    ],
    "badge": "Featured",
    "description": "Authentic Janjua Tailors black groom sherwani photographed from the provided house catalogue, finished with made-to-measure adjustments.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "Custom"
    ],
    "colors": [
      "Black",
      "Gold"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes"
  },
  {
    "id": "p-30",
    "slug": "red-turban-groom-sherwani",
    "name": "Red Turban Groom Sherwani",
    "category": "sherwanis",
    "status": "Published",
    "collectionSlugs": [
      "wedding-house",
      "festive-edit"
    ],
    "fabric": "Ceremonial Jamawar",
    "price": 100000,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2950.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2950.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2953.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2955.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2956.jpg"
    ],
    "badge": "Featured",
    "description": "Authentic Janjua Tailors red turban groom sherwani photographed from the provided house catalogue, finished with made-to-measure adjustments.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "Custom"
    ],
    "colors": [
      "Black",
      "Maroon"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes"
  },
  {
    "id": "p-31",
    "slug": "premium-blue-unstitched-cloth",
    "name": "Premium Blue Unstitched Cloth",
    "category": "unstitched",
    "status": "Published",
    "collectionSlugs": [
      "summer-light"
    ],
    "fabric": "Premium Cloth",
    "price": 9500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0843.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0843.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0846.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0836.jpg"
    ],
    "badge": "",
    "description": "Authentic Janjua Tailors premium blue unstitched cloth photographed from the provided house catalogue, finished with made-to-measure adjustments.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "Custom"
    ],
    "colors": [
      "Sky Blue"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes"
  },
  {
    "id": "p-32",
    "slug": "slate-unstitched-cloth",
    "name": "Slate Unstitched Cloth",
    "category": "unstitched",
    "status": "Published",
    "collectionSlugs": [
      "summer-light"
    ],
    "fabric": "Wash & Wear Cloth",
    "price": 8500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0861.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0861.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0863.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0860.jpg"
    ],
    "badge": "",
    "description": "Authentic Janjua Tailors slate unstitched cloth photographed from the provided house catalogue, finished with made-to-measure adjustments.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "Custom"
    ],
    "colors": [
      "Slate Grey"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes"
  },
  {
    "id": "p-33",
    "slug": "classic-black-dress-pants",
    "name": "Classic Black Dress Pants",
    "category": "dress-pants",
    "status": "Published",
    "collectionSlugs": [
      "office-core",
      "minimal-line"
    ],
    "fabric": "Suiting Blend",
    "price": 6500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0869.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0869.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0982.jpg"
    ],
    "badge": "",
    "description": "Authentic Janjua Tailors classic black dress pants photographed from the provided house catalogue, finished with made-to-measure adjustments.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "Custom"
    ],
    "colors": [
      "Black"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes"
  },
  {
    "id": "p-34",
    "slug": "light-blue-dress-pants",
    "name": "Light Blue Dress Pants",
    "category": "dress-pants",
    "status": "Published",
    "collectionSlugs": [
      "office-core"
    ],
    "fabric": "Suiting Blend",
    "price": 6500,
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_1036.jpg",
    "gallery": [
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_1036.jpg",
      "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_1041.jpg"
    ],
    "badge": "",
    "description": "Authentic Janjua Tailors light blue dress pants photographed from the provided house catalogue, finished with made-to-measure adjustments.",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "Custom"
    ],
    "colors": [
      "Light Blue"
    ],
    "customizationLabel": "Fit, finish, monogram or measurement notes"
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
    "description": "Kurtas, waistcoats and ceremonial pieces photographed from the house catalogue.",
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0995.jpg",
    "productSlugs": [
      "teal-waistcoat-shalwar-kameez",
      "ivory-eid-shalwar-kameez",
      "white-formal-shalwar-kameez",
      "mint-embroidered-kurta",
      "aqua-embroidered-kurta",
      "peach-heritage-kurta",
      "powder-blue-embroidered-kurta",
      "maroon-classic-waistcoat",
      "teal-brocade-waistcoat",
      "royal-blue-mandarin-suit",
      "olive-embroidered-sherwani",
      "black-textured-sherwani",
      "red-turban-groom-sherwani"
    ],
    "active": true,
    "showInNavbar": true,
    "sortOrder": 1,
    "heroEyebrow": "Curated Page",
    "heroTitle": "Festive Edit",
    "heroCopy": "Ceremonial tailoring, embroidered kurtas and refined eastern wear for family events."
  },
  {
    "id": "c-2",
    "slug": "summer-light",
    "name": "Summer Wear",
    "navLabel": "Summer Wear",
    "description": "Breathable shalwar kameez, kurtas and cloth options for warm weather.",
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0825.jpg",
    "productSlugs": [
      "sky-blue-summer-shalwar-kameez",
      "slate-grey-classic-shalwar-kameez",
      "teal-waistcoat-shalwar-kameez",
      "sand-beige-shalwar-kameez",
      "light-blue-pocket-shalwar-kameez",
      "ivory-eid-shalwar-kameez",
      "white-formal-shalwar-kameez",
      "mint-embroidered-kurta",
      "aqua-embroidered-kurta",
      "peach-heritage-kurta",
      "powder-blue-embroidered-kurta",
      "navy-senior-shalwar-kameez",
      "premium-blue-unstitched-cloth",
      "slate-unstitched-cloth"
    ],
    "active": true,
    "showInNavbar": true,
    "sortOrder": 2,
    "heroEyebrow": "Seasonal Page",
    "heroTitle": "Summer Wear",
    "heroCopy": "Light fabrics, cleaner cuts and day-to-evening menswear."
  },
  {
    "id": "c-3",
    "slug": "minimal-line",
    "name": "Minimal Line",
    "navLabel": "Minimalism",
    "description": "Structured suiting, dress shirts and restrained wardrobe staples.",
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2876.jpg",
    "productSlugs": [
      "navy-senior-shalwar-kameez",
      "purple-office-dress-shirt",
      "charcoal-button-waistcoat",
      "black-executive-suit",
      "purple-check-business-suit",
      "slate-grey-business-suit",
      "midnight-navy-dinner-suit",
      "sky-check-blazer",
      "classic-black-dress-pants"
    ],
    "active": true,
    "showInNavbar": true,
    "sortOrder": 3,
    "heroEyebrow": "Design Page",
    "heroTitle": "Minimal Line",
    "heroCopy": "Sharper silhouettes, quieter finishing and office-ready tailoring."
  },
  {
    "id": "c-4",
    "slug": "wedding-house",
    "name": "Wedding House",
    "navLabel": "Wedding House",
    "description": "Sherwanis, formal suits and waistcoats for ceremony dressing.",
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2950.jpg",
    "productSlugs": [
      "maroon-classic-waistcoat",
      "charcoal-button-waistcoat",
      "teal-brocade-waistcoat",
      "midnight-navy-dinner-suit",
      "royal-blue-mandarin-suit",
      "navy-three-piece-suit",
      "olive-embroidered-sherwani",
      "black-textured-sherwani",
      "black-groom-sherwani",
      "red-turban-groom-sherwani"
    ],
    "active": true,
    "showInNavbar": true,
    "sortOrder": 4,
    "heroEyebrow": "Ceremony Page",
    "heroTitle": "Wedding House",
    "heroCopy": "Formal tailoring and sherwanis for wedding programs and receptions."
  },
  {
    "id": "c-5",
    "slug": "office-core",
    "name": "Office Core",
    "navLabel": "Office Core",
    "description": "Business suits, shirts and tailoring basics for daily polish.",
    "image": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2911.jpg",
    "productSlugs": [
      "sky-blue-summer-shalwar-kameez",
      "light-blue-pocket-shalwar-kameez",
      "purple-office-dress-shirt",
      "blue-detail-dress-shirt",
      "slate-detail-dress-shirt",
      "light-blue-oxford-shirt",
      "black-executive-suit",
      "purple-check-business-suit",
      "slate-grey-business-suit",
      "navy-three-piece-suit",
      "sky-check-blazer",
      "classic-black-dress-pants",
      "light-blue-dress-pants"
    ],
    "active": true,
    "showInNavbar": false,
    "sortOrder": 5,
    "heroEyebrow": "Wardrobe Page",
    "heroTitle": "Office Core",
    "heroCopy": "Dress suiting, shirts and tailored separates for polished workdays."
  }
];

export const sales: SiteSale[] = [
  {
    "id": "s-1",
    "title": "Wedding House Edit",
    "description": "Sherwanis and formal suits from the verified Janjua catalogue \u2014 select pieces reduced for the season.",
    "discountPercent": 15,
    "startDate": "2026-06-13",
    "endDate": "2026-07-13",
    "bannerImage": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_2950.jpg",
    "active": true,
    "ctaLabel": "Shop Wedding",
    "ctaHref": "/collections/wedding-house",
    "bannerTone": "dark",
    "showOnHomepage": true
  },
  {
    "id": "s-2",
    "title": "Summer Shalwar Kameez Offer",
    "description": "Lightweight shalwar kameez and kurtas with seasonal pricing.",
    "discountPercent": 20,
    "startDate": "2026-06-13",
    "endDate": "2026-06-30",
    "bannerImage": "https://ulpxxdksmxytakvrvuwj.supabase.co/storage/v1/object/public/product-images/catalog-drive/dsc_0825.jpg",
    "active": true,
    "ctaLabel": "Shop Summer",
    "ctaHref": "/collections/summer-light",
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
