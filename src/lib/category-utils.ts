const CATEGORY_ALIASES: Record<string, string> = {
  sherwani: "sherwanis",
  sherwanis: "sherwanis",
  "shalwar-kameez": "shalwar-kameez",
  "shalwar kameez": "shalwar-kameez",
  suits: "suits",
  "dress-shirts": "dress-shirts",
  "dress shirts": "dress-shirts",
  unstitched: "unstitched",
  "dress-pants": "dress-pants",
  "dress pants": "dress-pants",
  waistcoats: "waistcoats",
  kurta: "kurta",
};

export function normalizeCategorySlug(slug: string | null | undefined): string | null {
  if (!slug) return null;
  const key = slug.trim().toLowerCase();
  return CATEGORY_ALIASES[key] ?? key;
}

export function productMatchesCategory(productCategory: string, filterSlug: string | null): boolean {
  if (!filterSlug || filterSlug === "new") return true;
  return normalizeCategorySlug(productCategory) === normalizeCategorySlug(filterSlug);
}
