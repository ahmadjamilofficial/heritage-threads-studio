import {
  articles,
  collections,
  defaultTopBarSettings,
  products,
  sales,
  type SiteArticle,
  type SiteCollection,
  type SiteProduct,
  type SiteSale,
  type SiteTopBarSettings,
} from "@/lib/site-data";

const PRODUCTS_KEY = "jt_catalog_products_v11";
const COLLECTIONS_KEY = "jt_catalog_collections_v11";
const SALES_KEY = "jt_catalog_sales_v4";
const ARTICLES_KEY = "jt_catalog_articles_v2";
const TOP_BAR_KEY = "jt_site_top_bar_v1";

const defaultProductsBySlug = Object.fromEntries(products.map((item) => [item.slug, item]));
const defaultCollectionsBySlug = Object.fromEntries(collections.map((item) => [item.slug, item]));

function safeRead<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(value));
}

function normalizeTopBarSettings(item: Partial<SiteTopBarSettings>): SiteTopBarSettings {
  return {
    enabled: item.enabled ?? defaultTopBarSettings.enabled,
    message: item.message ?? defaultTopBarSettings.message,
    ctaLabel: item.ctaLabel ?? defaultTopBarSettings.ctaLabel,
    ctaHref: item.ctaHref ?? defaultTopBarSettings.ctaHref,
  };
}

function normalizeCatalogSale(item: Partial<SiteSale>): SiteSale {
  return {
    id: item.id ?? makeId("sale"),
    title: item.title ?? "",
    description: item.description ?? "",
    discountPercent: item.discountPercent ?? 0,
    startDate: item.startDate ?? "",
    endDate: item.endDate ?? "",
    bannerImage: item.bannerImage ?? "",
    active: item.active ?? true,
    ctaLabel: item.ctaLabel ?? "Shop Sale",
    ctaHref: item.ctaHref ?? "/shop?sale=1",
    bannerTone: item.bannerTone === "light" ? "light" : "dark",
    showOnHomepage: item.showOnHomepage ?? true,
  };
}

function normalizeCatalogCollection(item: Partial<SiteCollection>): SiteCollection {
  return {
    id: item.id ?? makeId("collection"),
    slug: item.slug ?? "",
    name: item.name ?? "",
    navLabel: item.navLabel ?? item.name ?? "",
    description: item.description ?? "",
    image: item.image ?? "",
    productSlugs: item.productSlugs ?? [],
    active: item.active ?? true,
    showInNavbar: item.showInNavbar ?? true,
    sortOrder: item.sortOrder ?? 0,
    heroEyebrow: item.heroEyebrow ?? "Curated Page",
    heroTitle: item.heroTitle ?? item.name ?? "",
    heroCopy: item.heroCopy ?? item.description ?? "",
  };
}

function normalizeCatalogProduct(item: Partial<SiteProduct>): SiteProduct {
  return {
    id: item.id ?? makeId("product"),
    slug: item.slug ?? "",
    name: item.name ?? "",
    category: item.category ?? "",
    status: item.status ?? "Published",
    collectionSlugs: item.collectionSlugs ?? [],
    fabric: item.fabric ?? "",
    price: item.price ?? 0,
    salePrice: item.salePrice,
    image: item.image ?? "",
    gallery: item.gallery ?? [],
    badge: item.badge ?? "",
    description: item.description ?? "",
    sizes: item.sizes ?? [],
    colors: item.colors ?? [],
    customizationLabel: item.customizationLabel ?? "",
  };
}

function mergeProductWithDefaults(item: SiteProduct): SiteProduct {
  const defaults = defaultProductsBySlug[item.slug];
  if (!defaults) return item;

  return {
    ...item,
    category: defaults.category,
    image: defaults.image,
    gallery: defaults.gallery ?? item.gallery,
    collectionSlugs: [...new Set([...(defaults.collectionSlugs ?? []), ...(item.collectionSlugs ?? [])])],
  };
}

function mergeCollectionWithDefaults(item: SiteCollection): SiteCollection {
  const defaults = defaultCollectionsBySlug[item.slug];
  if (!defaults) return item;

  return {
    ...item,
    image: defaults.image,
    productSlugs: [...new Set([...(defaults.productSlugs ?? []), ...(item.productSlugs ?? [])])],
    heroTitle: defaults.heroTitle || item.heroTitle,
    heroCopy: defaults.heroCopy || item.heroCopy,
    heroEyebrow: defaults.heroEyebrow || item.heroEyebrow,
  };
}

export function readCatalogProducts(): SiteProduct[] {
  return safeRead(PRODUCTS_KEY, products).map(normalizeCatalogProduct).map(mergeProductWithDefaults);
}

export function writeCatalogProducts(next: SiteProduct[]) {
  safeWrite(PRODUCTS_KEY, next.map(normalizeCatalogProduct));
}

export function readCatalogCollections(): SiteCollection[] {
  return safeRead(COLLECTIONS_KEY, collections).map(normalizeCatalogCollection).map(mergeCollectionWithDefaults);
}

export function writeCatalogCollections(next: SiteCollection[]) {
  safeWrite(COLLECTIONS_KEY, next.map(normalizeCatalogCollection));
}

export function readCatalogSales(): SiteSale[] {
  return safeRead(SALES_KEY, sales).map(normalizeCatalogSale);
}

export function writeCatalogSales(next: SiteSale[]) {
  safeWrite(SALES_KEY, next.map(normalizeCatalogSale));
}

export function readCatalogArticles(): SiteArticle[] {
  return safeRead(ARTICLES_KEY, articles);
}

export function writeCatalogArticles(next: SiteArticle[]) {
  safeWrite(ARTICLES_KEY, next);
}

export function readCatalogTopBarSettings(): SiteTopBarSettings {
  return normalizeTopBarSettings(safeRead(TOP_BAR_KEY, defaultTopBarSettings));
}

export function writeCatalogTopBarSettings(next: SiteTopBarSettings) {
  safeWrite(TOP_BAR_KEY, normalizeTopBarSettings(next));
}

export function makeId(prefix: string) {
  return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
}
