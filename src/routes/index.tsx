import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { HomeProductRail } from "@/components/site/HomeProductRail";
import { HomeSalesSlider } from "@/components/site/HomeSalesSlider";
import { PageShell } from "@/components/site/PageShell";
import { SeoJsonLd } from "@/components/site/SeoJsonLd";
import { readCatalogCollections, readCatalogProducts, readCatalogSales } from "@/lib/catalog-store";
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
    setLiveProducts(readCatalogProducts().filter((product) => product.status !== "Draft" && product.status !== "Scheduled"));
    setLiveCollections(
      readCatalogCollections()
        .filter((item) => item.active)
        .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0)),
    );
    setLiveSales(readCatalogSales().filter((item) => item.active));
  }, []);

  const heroProduct = liveProducts[0] ?? products[0];
  const categoryTiles = categories.slice(0, 6);
  const featuredSales = useMemo(
    () =>
      [...liveSales]
        .filter((item) => item.showOnHomepage)
        .sort((a, b) => b.startDate.localeCompare(a.startDate)),
    [liveSales],
  );
  const featureCollection = liveCollections[0] ?? collections[0];
  const railProducts = liveProducts.slice(0, 8);
  const editorialCards = [
    {
      title: liveCollections[1]?.heroTitle ?? "Summer Wear",
      eyebrow: liveCollections[1]?.heroEyebrow ?? "Seasonal Edit",
      image: liveProducts[4]?.image ?? products[4].image,
      href: liveCollections[1] ? `/collections/${liveCollections[1].slug}` : "/shop?cat=unstitched",
    },
    {
      title: liveCollections[2]?.heroTitle ?? "Minimal Line",
      eyebrow: liveCollections[2]?.heroEyebrow ?? "Tailored Wardrobe",
      image: liveProducts[1]?.image ?? products[1].image,
      href: liveCollections[2] ? `/collections/${liveCollections[2].slug}` : "/shop?cat=suits",
    },
  ];
  const mosaicCards = [
    {
      title: "Artisanal Craft",
      cta: "Read Journal",
      image: articles[0]?.image ?? heroProduct.image,
      href: "/journal",
    },
    {
      title: "Dress Shirts",
      cta: "Shop Now",
      image: liveProducts[2]?.image ?? products[2].image,
      href: "/shop?cat=dress-shirts",
    },
    {
      title: "Eastern Wear",
      cta: "Explore Edit",
      image: liveProducts[5]?.image ?? products[5].image,
      href: "/shop?cat=kurta",
    },
  ];
  const locatorImage = articles[0]?.image ?? heroProduct.image;

  return (
    <PageShell>
      <div className="bg-[#f7f7f7]">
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

        <section className="reveal w-full" style={{ ["--reveal-delay" as string]: "0ms" }}>
          <HomeSalesSlider sales={featuredSales} fallbackImage={heroProduct.image} />
        </section>

        <section className="section-space">
          <div className="site-shell px-4 md:px-0">
            <SectionHeading title="Shop By Category" ctaLabel="View All" ctaHref="/shop" />
            <div className="mt-6 grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-3 xl:grid-cols-6 xl:gap-4">
              {categoryTiles.map((category, index) => (
                <a
                  key={category.slug}
                  href={`/shop?cat=${category.slug}`}
                  className="group reveal block"
                  style={{ ["--reveal-delay" as string]: `${index * 70}ms` }}
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-white">
                    <img src={category.image} alt={category.name} loading="lazy" className="h-full w-full object-cover transition duration-[250ms] ease-out group-hover:scale-[1.05]" />
                    <div className="absolute inset-0 bg-black/8 transition duration-[250ms] ease-out group-hover:bg-black/18" />
                  </div>
                  <div className="px-2 pb-3 pt-3 text-center">
                    <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-black/84">{category.name}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="section-space">
          <div className="site-shell px-4 md:px-0">
            <a href={`/collections/${featureCollection.slug}`} className="group reveal relative block h-[320px] overflow-hidden md:h-[420px] lg:h-[520px]" style={{ ["--reveal-delay" as string]: "90ms" }}>
              <img src={featureCollection.image || heroProduct.image} alt={featureCollection.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-[250ms] ease-out group-hover:scale-[1.03]" />
              <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(12,12,11,0.64)_0%,rgba(12,12,11,0.3)_42%,rgba(12,12,11,0.12)_100%)]" />
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-10 lg:p-12">
                <div className="max-w-[460px]">
                  <p className="text-[14px] uppercase tracking-[0.14em] text-white/72">{featureCollection.heroEyebrow ?? "Feature Collection"}</p>
                  <h2 className="mt-4 text-[34px] font-semibold uppercase tracking-[-0.04em] text-white md:text-[42px] lg:text-[48px]">
                    {featureCollection.heroTitle ?? featureCollection.name}
                  </h2>
                  <p className="mt-4 max-w-[38ch] text-[14px] leading-6 text-white/76">
                    {featureCollection.heroCopy ?? featureCollection.description}
                  </p>
                  <span className="mt-6 inline-flex text-[12px] uppercase tracking-[0.16em] text-white/86 transition duration-[250ms] ease-out group-hover:translate-x-1">
                    Discover Collection
                  </span>
                </div>
              </div>
            </a>
          </div>
        </section>

        <section className="section-space">
          <div className="site-shell px-4 md:px-0">
            <SectionHeading title="Trending Products" ctaLabel="See All" ctaHref="/shop" />
            <div className="mt-6 reveal" style={{ ["--reveal-delay" as string]: "120ms" }}>
              <HomeProductRail products={railProducts} />
            </div>
          </div>
        </section>

        <section className="section-space">
          <div className="site-shell px-4 md:px-0">
            <div className="grid gap-2 md:grid-cols-[1.5fr_1fr] md:gap-3 lg:h-[600px] lg:gap-4">
              <a href={editorialCards[0].href} className="group reveal relative min-h-[280px] overflow-hidden md:min-h-[420px]" style={{ ["--reveal-delay" as string]: "150ms" }}>
                <img src={editorialCards[0].image} alt={editorialCards[0].title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-[250ms] ease-out group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,14,13,0.06)_0%,rgba(14,14,13,0.58)_100%)]" />
                <div className="absolute bottom-0 left-0 p-6 md:p-8 lg:p-10">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-white/72">{editorialCards[0].eyebrow}</p>
                  <h2 className="mt-4 max-w-[12ch] text-[36px] font-semibold uppercase tracking-[-0.04em] text-white md:text-[44px] lg:text-[54px]">
                    {editorialCards[0].title}
                  </h2>
                </div>
              </a>

              <div className="grid gap-2 md:grid-rows-2 md:gap-3 lg:gap-4">
                <a href={editorialCards[1].href} className="group reveal relative min-h-[240px] overflow-hidden" style={{ ["--reveal-delay" as string]: "220ms" }}>
                  <img src={editorialCards[1].image} alt={editorialCards[1].title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-[250ms] ease-out group-hover:scale-[1.03]" />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,14,13,0.08)_0%,rgba(14,14,13,0.64)_100%)]" />
                  <div className="absolute bottom-0 left-0 p-6 md:p-8">
                    <p className="text-[11px] uppercase tracking-[0.16em] text-white/70">{editorialCards[1].eyebrow}</p>
                    <h2 className="mt-4 max-w-[10ch] text-[28px] font-semibold uppercase tracking-[-0.04em] text-white md:text-[36px]">
                      {editorialCards[1].title}
                    </h2>
                  </div>
                </a>
                <div className="reveal grid place-items-center border border-black/8 bg-white px-6 py-10 text-center" style={{ ["--reveal-delay" as string]: "290ms" }}>
                  <div className="max-w-[24rem]">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-black/46">Editorial Commerce</p>
                    <h2 className="mt-4 text-[24px] font-semibold uppercase tracking-[-0.04em] text-black/86 md:text-[28px]">
                      Spacious hierarchy built around campaign imagery.
                    </h2>
                    <p className="mt-4 text-[14px] leading-6 text-black/56">
                      Product discovery stays secondary to image-led composition, then tightens into clean commerce rails below.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-space">
          <div className="site-shell px-4 md:px-0">
            <div className="grid gap-2 md:grid-cols-3 md:gap-3 lg:gap-4">
              {mosaicCards.map((item, index) => (
                <a
                  key={item.title}
                  href={item.href}
                  className="group reveal relative h-[260px] overflow-hidden md:h-[360px] lg:h-[420px]"
                  style={{ ["--reveal-delay" as string]: `${120 + index * 70}ms` }}
                >
                  <img src={item.image} alt={item.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-[250ms] ease-out group-hover:scale-[1.03]" />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,14,13,0.08)_0%,rgba(14,14,13,0.58)_100%)]" />
                  <div className="absolute bottom-0 left-0 p-6 md:p-8">
                    <p className="text-[11px] uppercase tracking-[0.14em] text-white/74">{item.title}</p>
                    <span className="mt-3 inline-flex text-[10px] uppercase tracking-[0.18em] text-white/82 transition duration-[250ms] ease-out group-hover:translate-x-1">
                      {item.cta}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="section-space">
          <div className="site-shell px-4 md:px-0">
            <a href="/stores" className="group reveal relative block h-[260px] overflow-hidden" style={{ ["--reveal-delay" as string]: "140ms" }}>
              <img src={locatorImage} alt="Store Locator" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,14,13,0.36)_0%,rgba(14,14,13,0.5)_100%)] backdrop-blur-[1px]" />
              <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-white">
                <p className="text-[11px] uppercase tracking-[0.18em] text-white/72">Store Locator</p>
                <h2 className="mt-4 text-[30px] font-semibold uppercase tracking-[-0.04em] md:text-[44px]">Visit The House</h2>
                <span className="mt-6 inline-flex h-11 min-w-[160px] items-center justify-center border border-white px-5 text-[11px] uppercase tracking-[0.16em] transition duration-[250ms] ease-out group-hover:bg-white group-hover:text-black">
                  Find A Store
                </span>
              </div>
            </a>
          </div>
        </section>
      </div>
    </PageShell>
  );
}

function SectionHeading({
  title,
  ctaLabel,
  ctaHref,
}: {
  title: string;
  ctaLabel?: string;
  ctaHref?: string;
}) {
  return (
    <div className="flex items-end justify-between gap-4 border-b border-black/8 pb-4">
      <h2 className="text-[16px] font-medium uppercase tracking-[0.12em] text-black/84">{title}</h2>
      {ctaLabel && ctaHref ? (
        <a href={ctaHref} className="text-[11px] uppercase tracking-[0.16em] text-black/46 transition duration-[250ms] ease-out hover:text-black/84">
          {ctaLabel}
        </a>
      ) : null}
    </div>
  );
}
