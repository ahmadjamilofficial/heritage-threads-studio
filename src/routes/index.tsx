import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { SeoJsonLd } from "@/components/site/SeoJsonLd";
import { HomeSalesSlider } from "@/components/site/HomeSalesSlider";
import { PageShell } from "@/components/site/PageShell";
import { readCatalogCollections, readCatalogProducts, readCatalogSales } from "@/lib/catalog-store";
import { formatPKR } from "@/lib/constants";
import { buildCanonicalLink, buildRobotsContent, toAbsoluteUrl } from "@/lib/seo";
import { articles, categories, collections, products, type SiteCollection, type SiteProduct, type SiteSale } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Janjua Tailors | Menswear, Customized Stitching, Formal and Ethnic Wear" },
      {
        name: "description",
        content:
          "Janjua Tailors menswear storefront with suits, dress shirts, dress pants, unstitched cloth, eastern wear, and customized tailoring across Pakistan.",
      },
      { name: "robots", content: buildRobotsContent(true) },
      { property: "og:title", content: "Janjua Tailors | Menswear, Customized Stitching, Formal and Ethnic Wear" },
      {
        property: "og:description",
        content:
          "Pakistani menswear storefront with suits, sherwanis, kurtas, dress shirts, and bespoke tailoring across Pakistan.",
      },
      ...(toAbsoluteUrl("/")
        ? [{ property: "og:url", content: toAbsoluteUrl("/") }, { property: "og:image", content: toAbsoluteUrl("/janjua%20tailors%20vc.JPG.jpeg") }]
        : []),
    ],
    links: [...(buildCanonicalLink("/") ? [buildCanonicalLink("/")!] : [])],
  }),
  component: Home,
});

function Home() {
  const [liveProducts, setLiveProducts] = useState<SiteProduct[]>(products);
  const [liveCollections, setLiveCollections] = useState<SiteCollection[]>(collections);
  const [liveSales, setLiveSales] = useState<SiteSale[]>([]);

  useEffect(() => {
    setLiveProducts(
      readCatalogProducts().filter((product) => product.status !== "Draft" && product.status !== "Scheduled"),
    );
    setLiveCollections(
      readCatalogCollections()
        .filter((item) => item.active)
        .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0)),
    );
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
  const categoryTiles = categories.slice(0, 6);
  const readyToWearProduct = liveProducts[1] ?? products[1];
  const splitFeature = [
    {
      title: liveCollections[0]?.heroTitle ?? liveCollections[0]?.name ?? "Festive Edit",
      eyebrow: liveCollections[0]?.heroEyebrow ?? "Curated Page",
      image: liveProducts[1]?.image ?? products[1].image,
      href: liveCollections[0] ? `/collections/${liveCollections[0].slug}` : "/shop?cat=suits",
    },
    {
      title: liveCollections[1]?.heroTitle ?? liveCollections[1]?.name ?? "Summer Wear",
      eyebrow: liveCollections[1]?.heroEyebrow ?? "Seasonal Page",
      image: liveProducts[4]?.image ?? products[4].image,
      href: liveCollections[1] ? `/collections/${liveCollections[1].slug}` : "/shop?cat=unstitched",
    },
  ];
  const lowerTiles = [
    {
      title: "Artisanal",
      eyebrow: "GT Road Heritage",
      image: articles[0]?.image ?? hero.image,
      href: "/journal",
    },
    {
      title: "Dress Shirts",
      eyebrow: "Premium Cotton & Poplin",
      image: liveProducts[2]?.image ?? products[2].image,
      href: "/shop?cat=dress-shirts",
    },
    {
      title: "Kurtas",
      eyebrow: "Eastern Heritage",
      image: liveProducts[5]?.image ?? products[5].image,
      href: "/shop?cat=kurta",
    },
  ];
  const trendTabs = ["Complete Suits", "Unstitched", "Dress Shirts"];
  const locatorImage = articles[0]?.image ?? hero.image;

  return (
    <PageShell>
      <div className="bg-white">
        <SeoJsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Janjua Tailors Home",
            description:
              "Pakistani menswear storefront with suits, sherwanis, kurtas, dress shirts, and bespoke tailoring across Pakistan.",
            ...(toAbsoluteUrl("/") ? { url: toAbsoluteUrl("/") } : {}),
          }}
        />
        <section className="w-full">
          <HomeSalesSlider sales={featuredSales} fallbackImage={hero.image} />
        </section>

        <section className="site-shell px-4 py-8 md:px-6 md:py-10 lg:px-10">
          <div className="flex items-center justify-between border-b border-border pb-4">
            <div>
              <div className="eyebrow">Shop By Category</div>
              <h2 className="mt-2 text-3xl font-semibold text-ink md:text-4xl">Core departments</h2>
            </div>
            <a href="/shop" className="hidden text-[10px] font-semibold uppercase tracking-[0.16em] text-stone hover:text-ink md:inline-flex">
              View All
            </a>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-px bg-border md:grid-cols-3 xl:grid-cols-6">
            {categoryTiles.map((category, index) => (
              <a
                key={category.slug}
                href={`/shop?cat=${category.slug}`}
                className="group relative overflow-hidden bg-white"
                style={{ ["--reveal-delay" as string]: `${index * 70}ms` }}
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(31,29,26,0.08)_0%,rgba(31,29,26,0.6)_100%)]" />
                  <div className="absolute inset-x-0 bottom-0 p-3 text-center text-white">
                    <div className="text-[10px] font-semibold uppercase tracking-[0.16em]">{category.name}</div>
                    <div className="mt-1 text-[9px] uppercase tracking-[0.12em] text-white/70">{category.countLabel}</div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="site-shell px-4 pb-8 md:px-6 md:pb-10 lg:px-10">
          <Link
            to="/product/$slug"
            params={{ slug: readyToWearProduct.slug }}
            className="group relative block min-h-[300px] overflow-hidden border border-border md:min-h-[420px]"
          >
            <img
              src={readyToWearProduct.image}
              alt={readyToWearProduct.name}
              className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(18,15,12,0.92)_0%,rgba(18,15,12,0.5)_42%,rgba(18,15,12,0.15)_100%)]" />
            <div className="relative z-10 flex min-h-[300px] items-center px-5 py-10 md:min-h-[420px] md:px-10">
              <div className="max-w-[420px] text-white">
                <div className="eyebrow !text-white/70">Ready To Wear</div>
                <h2 className="mt-3 text-4xl font-semibold leading-none md:text-6xl">
                  {liveCollections[0]?.heroTitle ?? "Seasonal tailoring"}
                </h2>
                <p className="mt-4 text-sm leading-6 text-white/78 md:text-base">
                  {liveCollections[0]?.heroCopy ??
                    "Ceremonial menswear and refined tailoring arranged into a cleaner seasonal landing experience."}
                </p>
                <span className="mt-6 inline-flex border border-white px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em]">
                  Shop Now
                </span>
              </div>
            </div>
          </Link>
        </section>

        <section className="site-shell px-4 pb-8 md:px-6 md:pb-10 lg:px-10">
          <div className="flex flex-col gap-4 border-b border-border pb-4 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="eyebrow">Trending</div>
              <h2 className="mt-2 text-3xl font-semibold text-ink md:text-4xl">Current selection</h2>
            </div>
            <div className="flex flex-wrap gap-4 text-[10px] uppercase tracking-[0.14em] text-stone">
              {trendTabs.map((tab, index) => (
                <span key={tab} className={index === 0 ? "font-semibold text-ink" : ""}>
                  {tab}
                </span>
              ))}
            </div>
            <a href="/shop" className="text-[10px] font-semibold uppercase tracking-[0.16em] text-stone hover:text-ink">
              See All
            </a>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-px bg-border md:grid-cols-3 xl:grid-cols-6">
            {featured.map((product) => (
              <Link key={product.id} to="/product/$slug" params={{ slug: product.slug }} className="group bg-white">
                <div className="relative overflow-hidden bg-[#f3eee7]">
                  {product.salePrice ? (
                    <div className="absolute left-3 top-3 z-10 bg-clay px-2 py-1 text-[9px] font-bold uppercase tracking-[0.08em] text-ink">
                      -{Math.round((1 - product.salePrice / product.price) * 100)}%
                    </div>
                  ) : product.badge ? (
                    <div className="absolute left-3 top-3 z-10 bg-ink px-2 py-1 text-[9px] font-bold uppercase tracking-[0.08em] text-ivory">
                      {product.badge}
                    </div>
                  ) : null}
                  <img
                    src={product.image}
                    alt={product.name}
                    className="aspect-[0.72] w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="border-t border-border px-3 py-3">
                  <div className="min-h-[34px] text-[9px] font-semibold uppercase leading-4 tracking-[0.08em] text-ink">
                    {product.name}
                  </div>
                  <div className="mt-1 text-[9px] uppercase tracking-[0.08em] text-stone">{product.fabric}</div>
                  <div className="mt-2 text-[10px] text-stone">
                    <span className="font-semibold text-ink">{formatPKR(product.salePrice ?? product.price)}</span>
                    {product.salePrice ? <span className="ml-2 line-through">{formatPKR(product.price)}</span> : null}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="site-shell px-4 pb-8 md:px-6 md:pb-10 lg:px-10">
          <div className="grid gap-px bg-border md:grid-cols-2">
            {splitFeature.map((item) => (
              <a key={item.title} href={item.href} className="group relative min-h-[320px] overflow-hidden bg-white md:min-h-[460px]">
                <img src={item.image} alt={item.title} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(31,29,26,0.04)_0%,rgba(31,29,26,0.68)_100%)]" />
                <div className="absolute bottom-0 left-0 p-5 text-white md:p-8">
                  <div className="eyebrow !text-white/75">{item.eyebrow}</div>
                  <div className="mt-3 text-4xl font-semibold leading-none md:text-5xl">{item.title}</div>
                  <span className="mt-5 inline-flex border border-white px-4 py-2.5 text-[9px] font-semibold uppercase tracking-[0.16em]">
                    Shop Now
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="site-shell px-4 pb-8 md:px-6 md:pb-10 lg:px-10">
          <div className="grid gap-px bg-border md:grid-cols-3">
            {lowerTiles.map((item) => (
              <a key={item.title} href={item.href} className="group relative min-h-[260px] overflow-hidden bg-white md:min-h-[360px]">
                <img src={item.image} alt={item.title} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(31,29,26,0.12)_0%,rgba(31,29,26,0.72)_100%)]" />
                <div className="absolute bottom-0 left-0 p-5 text-white md:p-7">
                  <div className="eyebrow !text-white/72">{item.eyebrow}</div>
                  <div className="mt-3 text-3xl font-semibold leading-none md:text-4xl">{item.title}</div>
                  <span className="mt-5 inline-flex border border-white px-4 py-2.5 text-[9px] font-semibold uppercase tracking-[0.16em]">
                    Shop Now
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="site-shell px-4 pb-10 md:px-6 md:pb-14 lg:px-10">
          <div className="relative overflow-hidden border border-border">
            <img src={locatorImage} alt="Store locator" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,15,12,0.8)_0%,rgba(18,15,12,0.72)_100%)]" />
            <div className="relative z-10 flex min-h-[260px] flex-col items-center justify-center px-5 py-10 text-center text-white md:min-h-[340px]">
              <div className="eyebrow !text-white/72">Visit Us In Person</div>
              <div className="mt-3 text-4xl font-semibold uppercase tracking-[0.04em] md:text-6xl">Store Locator</div>
              <p className="mt-4 max-w-[560px] text-sm leading-6 text-white/76 md:text-base">
                GT Road, Gondawala Chowk, Gujranwala. Visit for fittings, measurements, and current seasonal arrivals.
              </p>
              <a
                href="/stores"
                className="mt-6 inline-flex border border-white px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-white hover:text-ink"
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
