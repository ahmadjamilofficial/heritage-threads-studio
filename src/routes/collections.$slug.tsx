import { img } from "@/lib/img";
import collectionFallback from "@/assets/heritage-craft.jpg";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { ProductTile } from "@/components/commerce/ProductTile";
import { PageShell } from "@/components/site/PageShell";
import { readCatalogCollections, readCatalogProducts } from "@/lib/catalog-store";
import { buildCanonicalLink, buildSeoMeta, humanizeSlug } from "@/lib/seo";
import type { SiteCollection, SiteProduct } from "@/lib/site-data";

export const Route = createFileRoute("/collections/$slug")({
  head: ({ params }) => ({
    meta: buildSeoMeta({
      title: `${humanizeSlug(params.slug)} Collection in Gujranwala`,
      description: `Explore ${humanizeSlug(params.slug)} suits, tailoring styles, and menswear selections from Janjua Tailors in Gujranwala.`,
      path: `/collections/${params.slug}`,
    }),
    links: [...(buildCanonicalLink(`/collections/${params.slug}`) ? [buildCanonicalLink(`/collections/${params.slug}`)!] : [])],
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
        <section className="store-container py-16">
          <div className="border border-[#e5e5e5] bg-[#fafafa] px-6 py-10 text-[13px] text-[#555555]">
            That collection page does not exist or is not active.
          </div>
        </section>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <div className="bg-white">
        <section className="relative w-full overflow-hidden" style={{ height: "min(100vh, 720px)" }}>
          <img
            src={img(collection.image, 1600)}
            alt={collection.name}
            onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = collectionFallback; }}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.6)_0%,rgba(0,0,0,0.2)_55%,rgba(0,0,0,0)_100%)]" />
          <div className="absolute bottom-0 left-0 max-w-[560px] px-6 pb-10 md:px-12 md:pb-14">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/80">
              {collection.heroEyebrow || "Collection"}
            </p>
            <h1 className="mt-2 text-[26px] font-semibold leading-tight tracking-tight text-white md:text-[36px]">
              {collection.heroTitle || collection.name}
            </h1>
            <p className="mt-4 max-w-[48ch] text-[13px] leading-[1.7] text-white/85 md:text-[14px]">
              {collection.heroCopy || collection.description}
            </p>
            <a href="#collection-products" className="btn-store-outline mt-6 border-white text-white hover:bg-white hover:text-[#1a1a1a]">
              Shop Collection
            </a>
          </div>
        </section>

        <section className="store-container py-10 md:py-12" id="collection-products">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#e5e5e5] pb-5">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-brand">Products</p>
              <h2 className="mt-2 text-[24px] font-semibold tracking-tight text-[#1a1a1a] md:text-[28px]">
                {collection.navLabel || collection.name}
              </h2>
            </div>
            <p className="text-[12px] text-[#888888]">{assignedProducts.length} styles</p>
          </div>

          <div className="mt-8">
            {assignedProducts.length ? (
              <div className="product-grid md:grid-cols-3 lg:grid-cols-4">
                {assignedProducts.map((product) => (
                  <ProductTile key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="border border-[#e5e5e5] bg-[#fafafa] px-6 py-10 text-[13px] text-[#555555]">
                No products are assigned to this collection yet.
              </div>
            )}
          </div>
        </section>
      </div>
    </PageShell>
  );
}
