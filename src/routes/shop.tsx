import { createFileRoute } from "@tanstack/react-router";
import { ProductCard } from "@/components/commerce/ProductCard";
import { PageHero, PageShell, SectionCard } from "@/components/site/PageShell";
import { categories, products } from "@/lib/site-data";

export const Route = createFileRoute("/shop")({
  head: () => ({ meta: [{ title: "Shop | Janjua Tailors" }] }),
  component: ShopPage,
});

function ShopPage() {
  const params = typeof window === "undefined" ? new URLSearchParams() : new URLSearchParams(window.location.search);
  const cat = params.get("cat");
  const saleOnly = params.get("sale") === "1";
  const visible = products.filter((product) => {
    if (saleOnly && !product.salePrice) return false;
    if (!cat || cat === "new") return true;
    return product.category === cat;
  });

  return (
    <PageShell>
      <PageHero
        eyebrow="Collection"
        title={
          <>
            Shop tailored
            <br />
            wardrobes by category
          </>
        }
        copy="Browse the live storefront structure for ready-to-wear, ceremony pieces, and fabric-led orders. Filters map directly to the product taxonomy already present in your database schema."
      />

      <section className="mx-auto max-w-[1400px] px-5 py-12 md:px-10">
        <div className="mb-8 flex flex-wrap gap-3">
          <a href="/shop" className="rounded-full border border-border bg-card px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-ink hover:border-clay hover:text-clay">
            All
          </a>
          {categories.map((category) => (
            <a
              key={category.slug}
              href={`/shop?cat=${category.slug}`}
              className="rounded-full border border-border bg-card px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-ink hover:border-clay hover:text-clay"
            >
              {category.name}
            </a>
          ))}
          <a href="/shop?sale=1" className="rounded-full border border-border bg-card px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-ink hover:border-clay hover:text-clay">
            Sale
          </a>
        </div>

        {visible.length ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {visible.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <SectionCard
            title="Nothing matched that filter"
            copy="The filter is wired, but the current seeded assortment for that slice is empty. Add matching products in the admin catalog or switch back to the full collection."
          />
        )}
      </section>
    </PageShell>
  );
}
