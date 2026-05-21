import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { ProductTile } from "@/components/commerce/ProductTile";
import { PageShell } from "@/components/site/PageShell";
import { readCatalogCollections, readCatalogProducts, readCatalogSales } from "@/lib/catalog-store";
import { productMatchesCategory } from "@/lib/category-utils";
import { buildCanonicalLink, buildSeoMeta } from "@/lib/seo";
import { categories, type SiteCollection, type SiteProduct, type SiteSale } from "@/lib/site-data";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: buildSeoMeta({
      title: "Shop Suits and Tailoring in Gujranwala",
      description:
        "Browse suits, sherwanis, kurtas, shalwar kameez, fabrics, and tailoring selections from Janjua Tailors in Gujranwala.",
      path: "/shop",
    }),
    links: [...(buildCanonicalLink("/shop") ? [buildCanonicalLink("/shop")!] : [])],
  }),
  component: ShopPage,
});

function ShopPage() {
  const [allProducts, setAllProducts] = useState<SiteProduct[]>([]);
  const [allCollections, setAllCollections] = useState<SiteCollection[]>([]);
  const [allSales, setAllSales] = useState<SiteSale[]>([]);

  useEffect(() => {
    setAllProducts(readCatalogProducts().filter((product) => product.status !== "Draft" && product.status !== "Scheduled"));
    setAllCollections(readCatalogCollections().filter((collection) => collection.active));
    setAllSales(readCatalogSales().filter((sale) => sale.active));
  }, []);

  const params = typeof window === "undefined" ? new URLSearchParams() : new URLSearchParams(window.location.search);
  const cat = params.get("cat");
  const saleOnly = params.get("sale") === "1";
  const collection = params.get("collection");
  const collectionRecord = collection ? allCollections.find((item) => item.slug === collection) : null;
  const visible = allProducts.filter((product) => {
    if (saleOnly && !product.salePrice) return false;
    if (collection) {
      const linkedByProduct = product.collectionSlugs?.includes(collection) ?? false;
      const linkedByCollection = collectionRecord?.productSlugs.includes(product.slug) ?? false;
      if (!linkedByProduct && !linkedByCollection) return false;
    }
    if (!cat || cat === "new") return true;
    return productMatchesCategory(product.category, cat);
  });
  const latestSale = useMemo(
    () => [...allSales].sort((a, b) => b.startDate.localeCompare(a.startDate))[0] ?? null,
    [allSales],
  );

  const pageTitle = collection
    ? (allCollections.find((item) => item.slug === collection)?.name ?? "Collection")
    : cat
      ? (categories.find((item) => item.slug === cat)?.name ?? "Shop")
      : "All Products";

  return (
    <PageShell>
      <div className="bg-white">
        <div className="store-container border-b border-[#e5e5e5] py-8 md:py-10">
          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-brand">Shop Menswear</p>
          <h1 className="mt-2 text-[28px] font-medium tracking-tight text-[#1a1a1a] md:text-[36px]">{pageTitle}</h1>
          <p className="mt-3 max-w-[60ch] text-[13px] leading-[1.7] text-[#555555]">
            Suits, sherwanis, shalwar kameez, kurta, and unstitched — filter by category or collection.
          </p>
          {latestSale ? (
            <a
              href="/shop?sale=1"
              className="mt-5 inline-flex items-center gap-2 border border-[#e5e5e5] px-4 py-2 text-[11px] font-semibold text-[#1a1a1a] transition hover:border-brand hover:text-brand"
            >
              <span className="text-brand">{latestSale.title}</span>
              <span>{latestSale.discountPercent}% off</span>
            </a>
          ) : null}
        </div>

        <div className="store-container border-b border-[#e5e5e5] py-4">
          <div className="flex flex-wrap gap-2">
            <FilterChip href="/shop" active={!cat && !saleOnly && !collection}>
              All
            </FilterChip>
            {categories.map((category) => (
              <FilterChip key={category.slug} href={`/shop?cat=${category.slug}`} active={cat === category.slug}>
                {category.name}
              </FilterChip>
            ))}
            <FilterChip href="/shop?sale=1" active={saleOnly}>
              Sale
            </FilterChip>
          </div>
          {allCollections.length ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {allCollections.map((item) => (
                <FilterChip key={item.id} href={`/collections/${item.slug}`} active={false} subtle>
                  {item.navLabel || item.name}
                </FilterChip>
              ))}
            </div>
          ) : null}
        </div>

        <div className="store-container py-8 md:py-10">
          <p className="mb-6 text-[12px] text-[#888888]">
            {visible.length} {visible.length === 1 ? "product" : "products"}
          </p>
          {visible.length ? (
            <div className="product-grid md:grid-cols-3 lg:grid-cols-4">
              {visible.map((product) => (
                <ProductTile key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="border border-[#e5e5e5] bg-[#fafafa] px-6 py-16 text-center text-[13px] text-[#555555]">
              Nothing matched that filter. Try another category or browse all products.
            </div>
          )}
        </div>
      </div>
    </PageShell>
  );
}

function FilterChip({
  href,
  active,
  subtle,
  children,
}: {
  href: string;
  active: boolean;
  subtle?: boolean;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className={`inline-flex px-4 py-2 text-[11px] font-medium uppercase tracking-[0.08em] transition ${
        active
          ? "bg-[#1a1a1a] text-white"
          : subtle
            ? "border border-[#e5e5e5] text-[#666666] hover:border-[#1a1a1a] hover:text-[#1a1a1a]"
            : "border border-[#e5e5e5] text-[#1a1a1a] hover:border-brand hover:text-brand"
      }`}
    >
      {children}
    </a>
  );
}
