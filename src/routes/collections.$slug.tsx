import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { ProductCard } from "@/components/commerce/ProductCard";
import { PageShell } from "@/components/site/PageShell";
import { readCatalogCollections, readCatalogProducts } from "@/lib/catalog-store";
import type { SiteCollection, SiteProduct } from "@/lib/site-data";

export const Route = createFileRoute("/collections/$slug")({
  head: ({ params }) => ({
    meta: [{ title: `${params.slug} | Janjua Tailors` }],
  }),
  component: CollectionPage,
});

function CollectionPage() {
  const { slug } = Route.useParams();
  const [collections, setCollections] = useState<SiteCollection[]>([]);
  const [products, setProducts] = useState<SiteProduct[]>([]);

  useEffect(() => {
    setCollections(readCatalogCollections().filter((item) => item.active));
    setProducts(readCatalogProducts().filter((product) => product.status !== "Draft" && product.status !== "Scheduled"));
  }, []);

  const collection = useMemo(
    () => collections.find((item) => item.slug === slug) ?? null,
    [collections, slug],
  );

  const assignedProducts = useMemo(() => {
    if (!collection) return [];
    return products.filter((product) => {
      const linkedByPage = collection.productSlugs.includes(product.slug);
      const linkedByProduct = product.collectionSlugs?.includes(collection.slug) ?? false;
      return linkedByPage || linkedByProduct;
    });
  }, [collection, products]);

  if (!collection) {
    return (
      <PageShell>
        <section className="mx-auto max-w-[1200px] px-5 py-16">
          <div className="border border-[#e8e2d9] bg-white px-6 py-10 text-sm text-[#5b5853]">
            That collection page does not exist or is not active.
          </div>
        </section>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <div className="bg-[#0f0d0b] text-white">
        <section className="mx-auto grid min-h-[72dvh] max-w-[1400px] gap-px px-5 py-5 md:px-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="flex flex-col justify-end bg-[#15110e] px-6 py-10 md:px-10 md:py-12">
            <div className="text-[10px] uppercase tracking-[0.3em] text-[#bca27c]">
              {collection.heroEyebrow || "Collection Page"}
            </div>
            <h1 className="mt-5 max-w-[12ch] font-display text-5xl font-semibold uppercase leading-[0.88] tracking-[-0.03em] md:text-7xl">
              {collection.heroTitle || collection.name}
            </h1>
            <p className="mt-6 max-w-[48ch] text-sm leading-7 text-white/72 md:text-base">
              {collection.heroCopy || collection.description}
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="#collection-products"
                className="inline-flex items-center gap-2 border border-white bg-white px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#0f0d0b] transition hover:-translate-y-[1px] hover:bg-transparent hover:text-white"
              >
                Explore Products
                <ArrowRight size={14} strokeWidth={1.7} />
              </a>
              <a
                href="/shop"
                className="inline-flex border border-white/25 px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/80 transition hover:border-white hover:text-white"
              >
                View Full Shop
              </a>
            </div>
          </div>
          <div className="relative min-h-[320px] overflow-hidden bg-[#201a15] md:min-h-[540px]">
            <img src={collection.image} alt={collection.name} className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,13,11,0.08)_0%,rgba(15,13,11,0.5)_100%)]" />
          </div>
        </section>
      </div>

      <section className="mx-auto max-w-[1400px] px-5 py-12 md:px-8" id="collection-products">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#e8e2d9] pb-5">
          <div>
            <div className="text-[10px] uppercase tracking-[0.22em] text-[#8b6f42]">Assigned Products</div>
            <h2 className="mt-3 font-display text-3xl font-semibold uppercase text-[#171411] md:text-5xl">
              {collection.navLabel || collection.name}
            </h2>
          </div>
          <div className="text-[11px] uppercase tracking-[0.18em] text-[#6a6259]">
            {assignedProducts.length} styles
          </div>
        </div>

        <div className="mt-8">
          {assignedProducts.length ? (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {assignedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="border border-[#e8e2d9] bg-white px-6 py-10 text-sm text-[#5b5853]">
              No products are assigned to this page yet. Add products from the admin collection editor.
            </div>
          )}
        </div>
      </section>
    </PageShell>
  );
}
