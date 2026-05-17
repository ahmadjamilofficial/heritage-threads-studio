import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { ProductCard } from "@/components/commerce/ProductCard";
import { PageShell } from "@/components/site/PageShell";
import { readCatalogCollections, readCatalogProducts, readCatalogSales } from "@/lib/catalog-store";
import { categories, type SiteCollection, type SiteProduct, type SiteSale } from "@/lib/site-data";

export const Route = createFileRoute("/shop")({
  head: () => ({ meta: [{ title: "Shop | Janjua Tailors" }] }),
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
    return product.category === cat;
  });
  const latestSale = useMemo(
    () => [...allSales].sort((a, b) => b.startDate.localeCompare(a.startDate))[0] ?? null,
    [allSales],
  );

  return (
    <PageShell>
      <div className="mx-auto max-w-[1200px] bg-white px-5 py-8">
        <section className="border border-[#ececec] bg-white px-6 py-10">
          <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8b6f42]">Shop Menswear</div>
          <h1 className="mt-3 font-display text-4xl font-semibold uppercase text-[#1f1d1a] md:text-6xl">
            {collection
              ? allCollections.find((item) => item.slug === collection)?.name ?? "Collection"
              : cat
                ? categories.find((item) => item.slug === cat)?.name ?? "Shop"
                : "Current Collection"}
          </h1>
          <p className="mt-4 max-w-[70ch] text-sm leading-7 text-[#5b5853]">
            Browse complete menswear, tailoring, and garment lines for men. Active collections created in the admin panel surface here automatically and also drive the main navbar.
          </p>
          {latestSale ? (
            <div className="mt-6 inline-flex items-center gap-3 border border-[#e5e5e5] bg-white px-4 py-3 text-[11px] uppercase tracking-[0.16em] text-[#1f1d1a]">
              <span className="font-bold text-[#b38a47]">{latestSale.title}</span>
              <span>{latestSale.discountPercent}% off</span>
            </div>
          ) : null}
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="/tailor-your-own" className="inline-flex items-center justify-center border border-[#1f1d1a] bg-[#1f1d1a] px-5 py-3 text-[10px] uppercase tracking-[0.18em] text-white transition hover:bg-[#9c7c48] hover:border-[#9c7c48]">
              Tailor your own
            </a>
            <a href="/measurements" className="inline-flex items-center justify-center border border-[#d8d1c8] bg-white px-5 py-3 text-[10px] uppercase tracking-[0.18em] text-[#1f1d1a] transition hover:border-[#9c7c48] hover:text-[#9c7c48]">
              Save measurements
            </a>
          </div>
        </section>

        <section className="mt-8 space-y-5">
          <div className="flex flex-wrap gap-3">
            <a href="/shop" className="border border-[#d8d1c8] bg-white px-4 py-2 text-[11px] uppercase tracking-[0.16em] text-[#1f1d1a] hover:bg-[#1f1d1a] hover:text-white">
              All
            </a>
            {categories.map((category) => (
              <a
                key={category.slug}
                href={`/shop?cat=${category.slug}`}
                className="border border-[#d8d1c8] bg-white px-4 py-2 text-[11px] uppercase tracking-[0.16em] text-[#1f1d1a] hover:bg-[#1f1d1a] hover:text-white"
              >
                {category.name}
              </a>
            ))}
            <a href="/shop?sale=1" className="border border-[#d8d1c8] bg-white px-4 py-2 text-[11px] uppercase tracking-[0.16em] text-[#1f1d1a] hover:bg-[#1f1d1a] hover:text-white">
              Sale
            </a>
          </div>

          <div className="flex flex-wrap gap-3">
            {allCollections.map((item) => (
              <a
                key={item.id}
                href={`/collections/${item.slug}`}
                className="border border-[#e5e5e5] bg-white px-4 py-2 text-[11px] uppercase tracking-[0.16em] text-[#6b665f] hover:border-[#b38a47] hover:text-[#1f1d1a]"
              >
                {item.navLabel || item.name}
              </a>
            ))}
          </div>
        </section>

        <section className="mt-8">
          {visible.length ? (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {visible.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="border border-[#e6e0d8] bg-white p-8 text-sm leading-7 text-[#5b5853]">
              Nothing matched that filter. Add matching products in the admin catalog or switch to another collection.
            </div>
          )}
        </section>
      </div>
    </PageShell>
  );
}
