import { ProductTile } from "@/components/commerce/ProductTile";
import type { SiteProduct } from "@/lib/site-data";

/** @deprecated Use ProductTile — kept for imports that reference ProductCard */
export function ProductCard({ product }: { product: SiteProduct }) {
  return <ProductTile product={product} />;
}
