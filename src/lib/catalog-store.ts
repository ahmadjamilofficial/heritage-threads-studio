import {
  articles,
  collections,
  products,
  sales,
  type SiteArticle,
  type SiteCollection,
  type SiteProduct,
  type SiteSale,
} from "@/lib/site-data";

const PRODUCTS_KEY = "jt_catalog_products_v1";
const COLLECTIONS_KEY = "jt_catalog_collections_v1";
const SALES_KEY = "jt_catalog_sales_v1";
const ARTICLES_KEY = "jt_catalog_articles_v1";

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

export function readCatalogProducts(): SiteProduct[] {
  return safeRead(PRODUCTS_KEY, products);
}

export function writeCatalogProducts(next: SiteProduct[]) {
  safeWrite(PRODUCTS_KEY, next);
}

export function readCatalogCollections(): SiteCollection[] {
  return safeRead(COLLECTIONS_KEY, collections);
}

export function writeCatalogCollections(next: SiteCollection[]) {
  safeWrite(COLLECTIONS_KEY, next);
}

export function readCatalogSales(): SiteSale[] {
  return safeRead(SALES_KEY, sales);
}

export function writeCatalogSales(next: SiteSale[]) {
  safeWrite(SALES_KEY, next);
}

export function readCatalogArticles(): SiteArticle[] {
  return safeRead(ARTICLES_KEY, articles);
}

export function writeCatalogArticles(next: SiteArticle[]) {
  safeWrite(ARTICLES_KEY, next);
}

export function makeId(prefix: string) {
  return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
}
