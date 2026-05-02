import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { PageShell } from "@/components/site/PageShell";
import { readCatalogCollections, readCatalogProducts, readCatalogSales } from "@/lib/catalog-store";
import { articles, collections, products, type SiteCollection, type SiteProduct, type SiteSale } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Janjua Tailors | Menswear, Customized Stitching, Formal and Ethnic Wear" },
      { name: "description", content: "Janjua Tailors menswear storefront with polos, shirts, ethnic wear, active wear, formal tailoring, and customized stitching across Pakistan." },
    ],
  }),
  component: Home,
});

function Home() {
  const [liveProducts, setLiveProducts] = useState<SiteProduct[]>(products);
  const [liveCollections, setLiveCollections] = useState<SiteCollection[]>(collections);
  const [liveSales, setLiveSales] = useState<SiteSale[]>([]);

  useEffect(() => {
    setLiveProducts(readCatalogProducts());
    setLiveCollections(readCatalogCollections().filter((item) => item.active));
    setLiveSales(readCatalogSales().filter((item) => item.active));
  }, []);

  const hero = liveProducts[0] ?? products[0];
  const featured = liveProducts.slice(0, 6);
  const featuredSales = useMemo(
    () =>
      [...liveSales]
        .filter((item) => item.showOnHomepage)
        .sort((a, b) => b.startDate.localeCompare(a.startDate)),
    [liveSales],
  );

  return (
    <PageShell>
      <div className="mx-auto max-w-[1200px] bg-white">
        {featuredSales.length ? (
          <section className="px-5 pt-6">
            <div className="grid gap-4 lg:grid-cols-2">
              {featuredSales.map((sale) => {
                const lightTone = sale.bannerTone === "light";

                return (
                  <article
                    key={sale.id}
                    className={`group relative min-h-[280px] overflow-hidden border ${lightTone ? "border-[#ddd3c3] bg-[#f4ecdf] text-[#1f1d1a]" : "border-[#d8cfbe] bg-[#1f1d1a] text-white"}`}
                  >
                    {sale.bannerImage ? (
                      <>
                        <img src={sale.bannerImage} alt={sale.title} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]" />
                        <div className={`absolute inset-0 ${lightTone ? "bg-[linear-gradient(90deg,rgba(247,241,231,0.95)_0%,rgba(247,241,231,0.8)_46%,rgba(247,241,231,0.28)_100%)]" : "bg-[linear-gradient(90deg,rgba(20,18,15,0.88)_0%,rgba(20,18,15,0.68)_44%,rgba(20,18,15,0.18)_100%)]"}`} />
                      </>
                    ) : null}
                    <div className="relative z-10 flex h-full flex-col justify-between gap-6 px-6 py-6">
                      <div className="max-w-[420px]">
                        <div className={`text-[10px] font-bold uppercase tracking-[0.2em] ${lightTone ? "text-[#9a7640]" : "text-[#c7a76b]"}`}>Sales Banner</div>
                        <div className="mt-2 font-display text-3xl font-semibold uppercase">{sale.title}</div>
                        <div className={`mt-2 text-sm ${lightTone ? "text-[#4c453d]" : "text-white/75"}`}>{sale.description}</div>
                      </div>
                      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                        <div>
                          <div className="text-4xl font-bold">{sale.discountPercent}%</div>
                          <div className={`text-[10px] uppercase tracking-[0.18em] ${lightTone ? "text-[#6d6257]" : "text-white/70"}`}>
                            {sale.startDate} to {sale.endDate}
                          </div>
                        </div>
                        <a
                          href={sale.ctaHref || "/shop?sale=1"}
                          className={`inline-block border px-5 py-3 text-[11px] font-bold uppercase tracking-[0.18em] ${lightTone ? "border-[#1f1d1a] text-[#1f1d1a] hover:bg-[#1f1d1a] hover:text-white" : "border-white text-white hover:bg-white hover:text-[#1f1d1a]"}`}
                        >
                          {sale.ctaLabel || "Shop Sale"}
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        ) : null}

        <section className="px-5 pt-6">
          <div className="relative min-h-[430px] overflow-hidden border border-[#e7e1d8] bg-[#ede4d8]">
            <img src={hero.image} alt={hero.name} className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(242,232,219,0.18)_0%,rgba(235,222,208,0.12)_38%,rgba(92,72,52,0.05)_100%)]" />
            <div className="absolute inset-x-4 top-1/2 z-10 -translate-y-1/2 text-white md:inset-x-auto md:right-[8%] md:max-w-[330px]">
              <div className="font-display text-4xl font-semibold uppercase leading-none tracking-[0.04em] md:text-5xl">{hero.name}</div>
              <div className="mt-3 text-sm tracking-[0.08em] text-white/80">Effortless menswear cut for everyday polish.</div>
              <Link to="/product/$slug" params={{ slug: hero.slug }} className="mt-6 inline-block border border-white px-6 py-3 text-[11px] font-bold uppercase tracking-[0.18em] text-white hover:bg-white hover:text-[#1f1d1a]">
                Shop Now
              </Link>
            </div>
          </div>
        </section>

        <section className="px-5 pt-6">
          <div className="grid gap-4 md:grid-cols-2">
            {products.slice(2, 4).map((product) => (
              <Link key={product.id} to="/product/$slug" params={{ slug: product.slug }} className="group relative overflow-hidden border border-[#e7e1d8] bg-[#efe8df]">
                <img src={product.image} alt={product.name} className="h-[360px] w-full object-cover transition duration-700 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/5 to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <div className="text-[12px] tracking-[0.08em]">Shop</div>
                  <div className="font-display text-4xl font-semibold">{product.category === "kurta" ? "Polos" : "Shirts"}</div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="px-5 pt-6">
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { title: "Ethnic", image: products[0].image, slug: products[0].slug },
              { title: "Active Wear", image: liveCollections[2]?.image ?? liveProducts[1]?.image ?? products[1].image, slug: liveProducts[1]?.slug ?? products[1].slug },
              { title: "Relaxed Fit", image: liveProducts[5]?.image ?? products[5].image, slug: liveProducts[5]?.slug ?? products[5].slug },
            ].map((item) => (
              <Link key={item.title} to="/product/$slug" params={{ slug: item.slug }} className="group relative overflow-hidden border border-[#e7e1d8]">
                <img src={item.image} alt={item.title} className="h-[300px] w-full object-cover transition duration-700 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                <div className="absolute bottom-5 left-5 text-white">
                  <div className="text-[12px] tracking-[0.08em]">Shop</div>
                  <div className="font-display text-4xl font-semibold">{item.title}</div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="px-5 py-8">
          <div className="flex flex-wrap items-center gap-4 text-[14px] font-semibold">
            <span className="text-[#111]">New</span>
            <span className="text-[#b9b2a8]">/</span>
            <span className="text-[#b9b2a8]">Best Seller</span>
            <span className="text-[#b9b2a8]">/</span>
            <span className="text-[#b9b2a8]">Trending</span>
          </div>
          <div className="mt-5 grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {featured.map((product) => (
              <Link key={product.id} to="/product/$slug" params={{ slug: product.slug }} className="group">
                <div className="relative overflow-hidden bg-[#f3eee7]">
                  {product.salePrice ? <div className="absolute left-0 top-0 z-10 bg-[#d4394e] px-2 py-1 text-[9px] font-bold text-white">Sale</div> : null}
                  <img src={product.image} alt={product.name} className="aspect-[3/4] w-full object-cover transition duration-700 group-hover:scale-[1.03]" />
                </div>
                <div className="mt-3 text-[10px] font-bold uppercase leading-5 tracking-[0.08em] text-[#333]">{product.name}</div>
                <div className="mt-1 text-[11px]">
                  <span className="font-bold text-[#1f1d1a]">PKR {(product.salePrice ?? product.price).toLocaleString()}</span>
                  {product.salePrice ? <span className="ml-2 text-[#a59c90] line-through">PKR {product.price.toLocaleString()}</span> : null}
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="px-5">
          <div className="grid gap-1 md:grid-cols-3">
            {[
              { title: "Customized Stitching", image: liveProducts[1]?.image ?? products[1].image, slug: liveProducts[1]?.slug ?? products[1].slug },
              { title: "Gurkha Pants", image: liveProducts[3]?.image ?? products[3].image, slug: liveProducts[3]?.slug ?? products[3].slug },
              { title: "Uniworth Black", image: liveProducts[4]?.image ?? products[4].image, slug: liveProducts[4]?.slug ?? products[4].slug },
            ].map((item) => (
              <Link key={item.title} to="/product/$slug" params={{ slug: item.slug }} className="group relative overflow-hidden">
                <img src={item.image} alt={item.title} className="h-[360px] w-full object-cover transition duration-700 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <div className="text-[12px] tracking-[0.08em]">Shop</div>
                  <div className="font-display text-[42px] font-semibold leading-none">{item.title}</div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="grid gap-8 px-5 py-14 md:grid-cols-3">
          {[
            ["Free Shipping", "Pakistan-wide delivery"],
            ["Secure Payments", "Checkout confidence"],
            ["Premium Quality", "Tailored finishing"],
          ].map(([title, copy]) => (
            <div key={title} className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#d9d2c8] text-[#706a62]">+</div>
              <div className="text-[13px] font-semibold tracking-[0.06em] text-[#222]">{title}</div>
              <div className="mt-2 text-[11px] uppercase tracking-[0.12em] text-[#8d867c]">{copy}</div>
            </div>
          ))}
        </section>

        <section className="px-5 pb-14">
          <div className="mb-6 text-center text-[13px] font-bold tracking-[0.08em] text-[#111]">@JanjuaTailors</div>
          <div className="grid gap-3 grid-cols-2 md:grid-cols-5">
            {articles.slice(0, 3).map((article) => (
              <div key={article.slug} className="overflow-hidden border border-[#e7e1d8]">
                <img src={article.image} alt={article.title} className="h-[220px] w-full object-cover" />
              </div>
            ))}
            <div className="overflow-hidden border border-[#e7e1d8]">
              <img src={products[2].image} alt={products[2].name} className="h-[220px] w-full object-cover" />
            </div>
            <div className="overflow-hidden border border-[#e7e1d8]">
              <img src={products[5].image} alt={products[5].name} className="h-[220px] w-full object-cover" />
            </div>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
