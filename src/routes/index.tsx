import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { PageShell } from "@/components/site/PageShell";
import { readCatalogCollections, readCatalogProducts, readCatalogSales } from "@/lib/catalog-store";
import { formatPKR } from "@/lib/constants";
import { articles, categories, collections, products, type SiteCollection, type SiteProduct, type SiteSale } from "@/lib/site-data";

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
  const leadSale = featuredSales[0] ?? null;
  const categoryTiles = categories.slice(0, 6);
  const categoryLinks = [
    { label: "Unstitched", href: "/shop?cat=unstitched" },
    { label: "Ready To Wear", href: "/shop?collection=summer-light" },
    { label: "Fragrances", href: "/journal" },
    { label: "Footwear", href: "/shop?cat=footwear" },
    { label: "Bags", href: "/shop?collection=formal-core" },
  ];
  const trendTabs = ["Ready To Wear", "Unstitched", "Bags"];
  const splitFeature = [
    {
      title: "Co-ords",
      eyebrow: "Summer Collection",
      image: liveProducts[1]?.image ?? products[1].image,
      href: "/shop?collection=summer-light",
    },
    {
      title: "Lawn 3 Piece",
      eyebrow: "Unstitched",
      image: liveProducts[4]?.image ?? products[4].image,
      href: "/shop?cat=unstitched",
    },
  ];
  const lowerTiles = [
    {
      title: "Artisanal",
      image: articles[0]?.image ?? hero.image,
      href: "/journal",
      span: "md:col-span-1",
    },
    {
      title: "Kurta",
      image: liveProducts[2]?.image ?? products[2].image,
      href: "/shop?cat=kurta",
      span: "md:col-span-1",
    },
    {
      title: "Bags",
      image: liveCollections[2]?.image ?? liveProducts[5]?.image ?? products[5].image,
      href: "/shop?collection=formal-core",
      span: "md:col-span-1",
    },
  ];
  const locatorImage = articles[0]?.image ?? hero.image;

  return (
    <PageShell>
      <div className="bg-white">
        <section className="mx-auto max-w-[1280px] px-4 pt-5 md:px-6">
          <article className="relative min-h-[320px] overflow-hidden border border-border bg-[#efe8df] md:min-h-[470px]">
            <img
              src={leadSale?.bannerImage ?? hero.image}
              alt={leadSale?.title ?? hero.name}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(31,29,26,0.58)_0%,rgba(31,29,26,0.24)_42%,rgba(31,29,26,0.14)_100%)]" />
            <div className="relative z-10 flex min-h-[320px] flex-col justify-between px-5 py-6 text-white md:min-h-[470px] md:px-12 md:py-10">
              <div className="max-w-[520px]">
                <div className="text-[11px] uppercase tracking-[0.24em] text-white/70">Seasonal Campaign</div>
                <h1 className="mt-5 max-w-[500px] font-display text-4xl font-semibold uppercase leading-[0.92] tracking-[0.02em] md:text-7xl">
                  {leadSale?.title ?? "Current Collection"}
                </h1>
                <div className="mt-4 flex items-end gap-3">
                  <span className="text-5xl font-light leading-none md:text-8xl">{leadSale?.discountPercent ?? 25}%</span>
                  <span className="pb-1 text-[16px] uppercase tracking-[0.18em] text-white/80 md:text-[22px]">Off</span>
                </div>
                <p className="mt-4 max-w-[460px] text-sm leading-6 text-white/78 md:text-base">
                  {leadSale?.description ?? "Tailored dressing, formal layers, and lighter wardrobe essentials in a denser storefront rhythm."}
                </p>
                <div className="mt-5 inline-flex border border-white/40 bg-black/15 px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.12em]">
                  {leadSale ? `${leadSale.startDate} - ${leadSale.endDate}` : "Available now"}
                </div>
              </div>
              <div className="flex flex-wrap gap-2 pt-6">
                {categoryLinks.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="border border-white/60 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white hover:bg-white hover:text-ink"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          </article>
        </section>

        <section className="mx-auto max-w-[1280px] px-4 pt-6 md:px-6">
          <div className="border-t border-border pt-3">
            <div className="text-[18px] font-semibold uppercase tracking-[0.03em] text-ink">Shop By Category</div>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-px bg-border md:grid-cols-3 xl:grid-cols-6">
            {categoryTiles.map((category) => (
              <a key={category.slug} href={`/shop?cat=${category.slug}`} className="bg-white">
                <img src={category.image} alt={category.name} className="h-[190px] w-full object-cover md:h-[240px]" />
                <div className="border-t border-border px-3 py-4 text-center text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
                  {category.name}
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[1280px] px-4 pt-8 md:px-6">
          <Link
            to="/product/$slug"
            params={{ slug: liveProducts[1]?.slug ?? products[1].slug }}
            className="group relative block min-h-[300px] overflow-hidden border border-border md:min-h-[420px]"
          >
            <img
              src={liveProducts[1]?.image ?? products[1].image}
              alt={liveProducts[1]?.name ?? products[1].name}
              className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(31,29,26,0.58)_0%,rgba(31,29,26,0.16)_58%,rgba(31,29,26,0.08)_100%)]" />
            <div className="absolute bottom-0 left-0 right-0 p-5 text-white md:left-6 md:bottom-6 md:right-auto md:max-w-[360px] md:p-0">
              <div className="text-5xl font-light leading-none md:text-6xl">{liveCollections[1]?.name ?? "Ready To Wear"}</div>
              <div className="mt-3 text-[11px] uppercase tracking-[0.18em] text-white/78">Summer Collection</div>
              <span className="mt-5 inline-flex border border-white px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.18em]">
                Shop Now
              </span>
            </div>
          </Link>
        </section>

        <section className="mx-auto max-w-[1280px] px-4 pt-6 md:px-6">
          <div className="flex items-center justify-between border-t border-border pt-3">
            <div className="text-[18px] font-semibold uppercase tracking-[0.03em] text-ink">Trending</div>
            <a href="/shop" className="text-[11px] font-semibold uppercase tracking-[0.16em] text-stone hover:text-ink">
              See All
            </a>
          </div>
          <div className="mt-2 flex flex-wrap justify-center gap-5 text-[11px] uppercase tracking-[0.12em] text-stone">
            {trendTabs.map((tab, index) => (
              <span key={tab} className={index === 0 ? "text-ink" : ""}>
                {tab}
              </span>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-px bg-border md:grid-cols-3 xl:grid-cols-6">
            {featured.map((product) => (
              <Link key={product.id} to="/product/$slug" params={{ slug: product.slug }} className="group bg-white">
                <div className="relative overflow-hidden bg-[#f3eee7]">
                  {product.salePrice ? (
                    <div className="absolute left-0 top-0 z-10 bg-clay px-2 py-1 text-[9px] font-bold uppercase tracking-[0.08em] text-ink">
                      -{Math.round((1 - product.salePrice / product.price) * 100)}%
                    </div>
                  ) : null}
                  <img
                    src={product.image}
                    alt={product.name}
                    className="aspect-[0.72] w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="border-t border-border px-2 py-3">
                  <div className="min-h-[38px] text-[10px] font-semibold uppercase leading-4 tracking-[0.08em] text-ink">
                    {product.name}
                  </div>
                  <div className="mt-2 text-[11px] text-stone">
                    <span className="font-semibold text-ink">{formatPKR(product.salePrice ?? product.price)}</span>
                    {product.salePrice ? <span className="ml-2 line-through">{formatPKR(product.price)}</span> : null}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[1280px] px-4 pt-8 md:px-6">
          <div className="grid gap-px bg-border md:grid-cols-2">
            {splitFeature.map((item) => (
              <a key={item.title} href={item.href} className="group relative min-h-[360px] overflow-hidden bg-white md:min-h-[520px]">
                <img src={item.image} alt={item.title} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(31,29,26,0.05)_0%,rgba(31,29,26,0.54)_100%)]" />
                <div className="absolute bottom-0 left-0 p-5 text-white md:p-8">
                  <div className="text-4xl font-medium uppercase md:text-5xl">{item.title}</div>
                  <div className="mt-2 text-[11px] uppercase tracking-[0.16em] text-white/76">{item.eyebrow}</div>
                  <span className="mt-5 inline-flex text-[10px] font-semibold uppercase tracking-[0.16em]">Shop Now</span>
                </div>
              </a>
            ))}
          </div>
          <div className="grid gap-px bg-border pt-px md:grid-cols-3">
            {lowerTiles.map((item) => (
              <a key={item.title} href={item.href} className={`group relative min-h-[260px] overflow-hidden bg-white md:min-h-[380px] ${item.span}`}>
                <img src={item.image} alt={item.title} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(31,29,26,0.12)_0%,rgba(31,29,26,0.6)_100%)]" />
                <div className="absolute bottom-0 left-0 p-5 text-white md:p-7">
                  <div className="text-3xl font-medium uppercase md:text-4xl">{item.title}</div>
                  <span className="mt-4 inline-flex text-[10px] font-semibold uppercase tracking-[0.16em]">Shop Now</span>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[1280px] px-4 py-8 md:px-6 md:py-10">
          <div className="relative overflow-hidden border border-border">
            <img src={locatorImage} alt="Store locator" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.82)_0%,rgba(255,255,255,0.78)_100%)]" />
            <div className="relative z-10 flex min-h-[240px] flex-col items-center justify-center px-6 py-10 text-center md:min-h-[320px]">
              <div className="text-4xl font-semibold uppercase tracking-[0.01em] text-ink md:text-6xl">Store Locator</div>
              <p className="mt-3 max-w-[540px] text-sm leading-6 text-stone md:text-base">
                Visit the house in person for fittings, measurements, and current seasonal arrivals.
              </p>
              <a
                href="/stores"
                className="mt-6 inline-flex border border-ink px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink hover:bg-ink hover:text-ivory"
              >
                View Stores
              </a>
            </div>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
