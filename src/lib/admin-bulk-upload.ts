import { supabase } from "@/integrations/supabase/client";
import { makeId, readCatalogCollections, readCatalogProducts, writeCatalogCollections, writeCatalogProducts } from "@/lib/catalog-store";
import { resolveCategorySlug, type SizeGuideCategory } from "@/lib/size-guide";
import type { TablesInsert } from "@/integrations/supabase/types";
import type { SiteCollection, SiteProduct } from "@/lib/site-data";

export const BULK_UPLOAD_MAX_FILES = 5000;
export const BULK_UPLOAD_MAX_FILE_SIZE = 10 * 1024 * 1024;
export const BULK_UPLOAD_ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

export type BulkUploadStatus = "Draft" | "Published" | "Scheduled";

export type BulkUploadSharedMetadata = {
  category: SizeGuideCategory;
  collection: string;
  sizes: string[];
  status: BulkUploadStatus;
};

export type BulkUploadResult = {
  productId: string;
  imageUrl: string;
  slug: string;
  name: string;
};

type UploadedAsset = {
  publicUrl: string;
  storagePath: string;
};

export function slugify(input: string) {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function fileNameWithoutExtension(fileName: string) {
  return fileName.replace(/\.[^.]+$/, "");
}

export function validateUploadFile(file: File) {
  if (!BULK_UPLOAD_ALLOWED_TYPES.includes(file.type)) {
    return "Only JPG, PNG, and WEBP files are allowed.";
  }

  if (file.size > BULK_UPLOAD_MAX_FILE_SIZE) {
    return "Each file must be 10MB or smaller.";
  }

  return null;
}

export async function uploadBulkProductFile(
  file: File,
  metadata: BulkUploadSharedMetadata,
  onProgress?: (value: number) => void,
): Promise<BulkUploadResult> {
  onProgress?.(10);

  const baseName = fileNameWithoutExtension(file.name).trim() || "product";
  const localProducts = readCatalogProducts();
  const slug = ensureUniqueSlug(slugify(baseName), new Set(localProducts.map((item) => item.slug)));

  onProgress?.(25);
  const asset = await uploadImageAsset(file, slug);

  onProgress?.(70);
  const remoteProductId = await createRemoteProduct({
    name: humanizeName(baseName),
    slug,
    imageUrl: asset.publicUrl,
    metadata,
  });

  onProgress?.(90);
  syncLocalCatalog({
    id: remoteProductId || makeId("product"),
    slug,
    name: humanizeName(baseName),
    imageUrl: asset.publicUrl,
    metadata,
  });

  onProgress?.(100);

  return {
    productId: remoteProductId || slug,
    imageUrl: asset.publicUrl,
    slug,
    name: humanizeName(baseName),
  };
}

async function uploadImageAsset(file: File, slug: string): Promise<UploadedAsset> {
  const extension = file.name.split(".").pop()?.toLowerCase() ?? "jpg";
  const storagePath = `bulk/${new Date().toISOString().slice(0, 10)}/${slug}-${crypto.randomUUID()}.${extension}`;
  const upload = await supabase.storage.from("product-images").upload(storagePath, file, {
    cacheControl: "3600",
    upsert: false,
  });

  if (upload.error) {
    throw new Error(upload.error.message);
  }

  const { data } = supabase.storage.from("product-images").getPublicUrl(storagePath);
  return { publicUrl: data.publicUrl, storagePath };
}

async function createRemoteProduct({
  name,
  slug,
  imageUrl,
  metadata,
}: {
  name: string;
  slug: string;
  imageUrl: string;
  metadata: BulkUploadSharedMetadata;
}) {
  const categorySlug = resolveCategorySlug(metadata.category);
  const categoryLookup = await supabase.from("categories").select("id, slug");

  if (categoryLookup.error) {
    throw new Error(categoryLookup.error.message);
  }

  const categoryId = categoryLookup.data.find((item) => item.slug === categorySlug)?.id ?? null;

  const productInsert: TablesInsert<"products"> & {
    collection_name?: string | null;
    sizes?: string[];
    status?: "draft" | "published" | "scheduled";
  } = {
    name,
    slug,
    description: "",
    category_id: categoryId,
    price: 0,
    fabric: metadata.collection || null,
    hero_image: imageUrl,
    gallery: [imageUrl],
    active: metadata.status === "Published",
    featured: false,
    collection_name: metadata.collection || null,
    sizes: metadata.sizes,
    status: metadata.status.toLowerCase() as "draft" | "published" | "scheduled",
  };

  const { data: product, error } = await supabase.from("products").insert(productInsert as never).select("id").single();

  if (error) {
    throw new Error(error.message);
  }

  if (metadata.sizes.length) {
    const variants: TablesInsert<"product_variants">[] = metadata.sizes.map((size) => ({
      product_id: product.id,
      size,
      stock: 0,
    }));

    const { error: variantsError } = await supabase.from("product_variants").insert(variants);
    if (variantsError) {
      throw new Error(variantsError.message);
    }
  }

  return product.id;
}

function syncLocalCatalog({
  id,
  slug,
  name,
  imageUrl,
  metadata,
}: {
  id: string;
  slug: string;
  name: string;
  imageUrl: string;
  metadata: BulkUploadSharedMetadata;
}) {
  const nextProducts = readCatalogProducts();
  const nextCollections = readCatalogCollections();
  const collectionSlug = metadata.collection ? ensureCollection(nextCollections, metadata.collection, slug) : null;

  const product: SiteProduct = {
    id,
    slug,
    name,
    category: resolveCategorySlug(metadata.category),
    status: metadata.status,
    collectionSlugs: collectionSlug ? [collectionSlug] : [],
    fabric: metadata.collection || "",
    price: 0,
    image: imageUrl,
    gallery: [imageUrl],
    badge: metadata.status === "Published" ? "" : metadata.status,
    description: "",
    sizes: metadata.sizes,
    colors: [],
    customizationLabel: "",
  };

  writeCatalogProducts([product, ...nextProducts]);
  writeCatalogCollections(nextCollections);
}

function ensureCollection(collections: SiteCollection[], collectionName: string, productSlug: string) {
  const slug = slugify(collectionName);
  const existing = collections.find((item) => item.slug === slug);

  if (existing) {
    if (!existing.productSlugs.includes(productSlug)) {
      existing.productSlugs = [productSlug, ...existing.productSlugs];
    }
    return existing.slug;
  }

  collections.unshift({
    id: makeId("collection"),
    slug,
    name: collectionName,
    navLabel: collectionName,
    description: `${collectionName} collection`,
    image: "",
    productSlugs: [productSlug],
    active: true,
    showInNavbar: false,
    sortOrder: 99,
    heroEyebrow: "Curated Page",
    heroTitle: collectionName,
    heroCopy: `${collectionName} collection products.`,
  });

  return slug;
}

function ensureUniqueSlug(baseSlug: string, existingSlugs: Set<string>) {
  let nextSlug = baseSlug || "product";
  let counter = 2;

  while (existingSlugs.has(nextSlug)) {
    nextSlug = `${baseSlug || "product"}-${counter}`;
    counter += 1;
  }

  return nextSlug;
}

function humanizeName(value: string) {
  return value
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}
