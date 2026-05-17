import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { HomeProductRail } from "@/components/site/HomeProductRail";
import { HomeSalesSlider } from "@/components/site/HomeSalesSlider";
import { PageShell } from "@/components/site/PageShell";
import { SeoJsonLd } from "@/components/site/SeoJsonLd";
import { readCatalogCollections, readCatalogProducts, readCatalogSales } from "@/lib/catalog-store";
import { buildCanonicalLink, buildRobotsContent, toAbsoluteUrl } from "@/lib/seo";
import { brandNarrative, categories, collections, products, type SiteCollection, type SiteProduct, type SiteSale } from "@/lib/site-data";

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

  const featuredSales = useMemo(
    () =>
      [...liveSales]
        .filter((item) => item.showOnHomepage)
        .sort((a, b) => b.startDate.localeCompare(a.startDate))
        .map((sale) => ({
          ...sale,
          bannerImage: sale.bannerImage || brandNarrative.heroImage,
        })),
    [liveSales],
  );

  const categoryTiles = categories.slice(0, 6);

  const railProducts = liveProducts.slice(0, 6);

  const featureCollection = liveCollections[0] ?? collections[0];
  const leftPanelCollection = liveCollections[1] ?? collections[1] ?? featureCollection;
  const rightPanelCollection = liveCollections[2] ?? collections[2] ?? featureCollection;

  const editorialBannerImage = featureCollection.image || brandNarrative.heroImage;
  const dualPanelLeftImage = leftPanelCollection.image || brandNarrative.heritageImage;
  const dualPanelRightImage = rightPanelCollection.image || brandNarrative.heroImage;
  const collectionTileImages = [
    brandNarrative.heritageImage,
    brandNarrative.heroImage,
    collections.find((item) => item.slug === "wedding-house")?.image || brandNarrative.heroImage,
  ];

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
          <HomeSalesSlider sales={featuredSales} fallbackImage={brandNarrative.heroImage} />
        </section>

        <section className="section-space">
          <div className="site-shell">
            <SectionHeading title="Shop By Category" ctaLabel="View All" ctaHref="/shop" />
            <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
              {categoryTiles.map((category) => (
                <a key={category.slug} href={`/shop?cat=${category.slug}`} className="group block">
                  <div className="aspect-[4/5] overflow-hidden bg-[#f5f5f5]">
                    <img src={category.image} alt={category.name} loading="lazy" className="h-full w-full object-cover transition duration-300 ease-out group-hover:scale-[1.03]" />
                  </div>
                  <div className="mt-3">
                    <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#111111]">
                      {category.name}
                    </div>
                    <div className="mt-1 text-[10px] uppercase tracking-[0.16em] text-[#7a7a7a]">
                      {category.countLabel}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="section-space">
          <div className="site-shell">
            <a href={`/collections/${featureCollection.slug}`} className="relative block h-[360px] overflow-hidden md:h-[500px]">
              <img src={editorialBannerImage} alt={featureCollection.name} loading="lazy" className="h-full w-full object-cover object-center" />
              <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,10,10,0.68)_0%,rgba(10,10,10,0.36)_42%,rgba(10,10,10,0.12)_100%)]" />
              <div className="absolute bottom-0 left-0 max-w-[520px] p-6 md:p-10">
                <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/76">{featureCollection.heroEyebrow ?? "Curated Page"}</p>
                <h2 className="mt-3 text-[34px] font-bold uppercase leading-[0.95] text-white md:text-[52px]">
                  {featureCollection.heroTitle ?? featureCollection.name}
                </h2>
                <p className="mt-4 max-w-[420px] text-[13px] leading-[1.8] text-white/84 md:text-[14px]">
                  {featureCollection.heroCopy ?? featureCollection.description}
                </p>
                <span className="mt-5 inline-flex border-b border-white/50 pb-1 text-[11px] font-medium uppercase tracking-[0.15em] text-white">
                  Explore Collection {">"}
                </span>
              </div>
            </a>
          </div>
        </section>

        <section className="section-space">
          <div className="site-shell">
            <SectionHeading title="Trending Products" ctaLabel="View All" ctaHref="/shop" />
            <div className="mt-6">
              <HomeProductRail products={railProducts} />
            </div>
          </div>
        </section>

        <section className="section-space">
          <div className="site-shell">
            <div className="grid gap-4 md:grid-cols-2">
              <a href={`/collections/${leftPanelCollection.slug}`} className="relative block h-[320px] overflow-hidden md:h-[520px]">
                <img src={dualPanelLeftImage} alt={leftPanelCollection.name} loading="lazy" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,10,0.06)_0%,rgba(10,10,10,0.66)_100%)]" />
                <div className="absolute bottom-0 left-0 max-w-[360px] p-8 md:p-10">
                  <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/78">{leftPanelCollection.heroEyebrow ?? "Seasonal Page"}</p>
                  <h2 className="mt-3 text-[32px] font-bold uppercase leading-[0.95] text-white md:text-[42px]">
                    {leftPanelCollection.heroTitle ?? leftPanelCollection.name}
                  </h2>
                </div>
              </a>

              <div className="grid gap-4 md:grid-rows-[minmax(0,1fr)_auto]">
                <a href={`/collections/${rightPanelCollection.slug}`} className="relative block h-[320px] overflow-hidden md:h-[360px]">
                  <img src={dualPanelRightImage} alt={rightPanelCollection.name} loading="lazy" className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,10,0.08)_0%,rgba(10,10,10,0.68)_100%)]" />
                  <div className="absolute bottom-0 left-0 max-w-[340px] p-8 md:p-10">
                    <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/78">{rightPanelCollection.heroEyebrow ?? "Design Page"}</p>
                    <h2 className="mt-3 text-[32px] font-bold uppercase leading-[0.95] text-white md:text-[42px]">
                      {rightPanelCollection.heroTitle ?? rightPanelCollection.name}
                    </h2>
                  </div>
                </a>
                <div className="border-t border-[#e5e5e5] bg-white pt-6 md:pt-8">
                  <h3 className="max-w-[16ch] text-[24px] font-bold uppercase leading-[1.1] text-[#111111] md:text-[30px]">
                    Tailoring composition shaped around image-led merchandising.
                  </h3>
                  <p className="mt-5 max-w-[430px] text-[13px] leading-[1.8] text-[#555555] md:text-[14px]">
                    Category framing, product sequencing, and editorial hierarchy stay aligned so the catalog reads like a designed homepage rather than a utility grid.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-space">
          <div className="site-shell">
            <div className="grid gap-4 md:grid-cols-3">
              {[
                { title: "Store Experience", href: "/stores", image: collectionTileImages[0] },
                { title: "Tailor Your Own", href: "/tailor-your-own", image: collectionTileImages[1] },
                { title: "Wedding House", href: "/collections/wedding-house", image: collectionTileImages[2] },
              ].map((item, index) => (
                <a key={item.title} href={item.href} className="group relative block aspect-[4/5] overflow-hidden">
                  <img src={item.image} alt={item.title} loading="lazy" className="h-full w-full object-cover transition duration-300 ease-out group-hover:scale-[1.02]" />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,10,0.02)_28%,rgba(10,10,10,0.72)_100%)] transition duration-300 ease-out group-hover:bg-[linear-gradient(180deg,rgba(10,10,10,0.02)_16%,rgba(10,10,10,0.78)_100%)]" />
                  <div className="absolute bottom-0 left-0 p-5 md:p-6">
                    <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-white/78">
                      {index === 0 ? "Visit" : index === 1 ? "Custom Order" : "Collection"}
                    </p>
                    <p className="mt-2 text-[18px] font-semibold uppercase leading-[1.1] text-white md:text-[20px]">{item.title}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="section-space">
          <div className="site-shell">
            <a href="/stores" className="relative flex min-h-[260px] flex-col items-center justify-center overflow-hidden bg-[#1c1c1c] px-6 text-center md:min-h-[300px]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_42%),linear-gradient(180deg,rgba(36,36,36,0.95)_0%,rgba(17,17,17,1)_100%)]" />
              <div className="relative max-w-[680px]">
                <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#b8b8b8]">Store Locator</p>
                <h2 className="mt-3 text-[32px] font-bold uppercase leading-[0.95] text-white md:text-[48px]">Visit The House</h2>
                <p className="mt-4 text-[13px] leading-[1.8] text-white/72 md:text-[14px]">
                  In-store appointments, fit consultations, ceremonial guidance, and fabric selection all stay in one calmer visit.
                </p>
              </div>
              <span className="relative mt-7 inline-flex border border-white px-8 py-[10px] text-[11px] font-medium uppercase tracking-[0.15em] text-white">
                Find A Store
              </span>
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
    <div className="flex items-end justify-between gap-4 border-b border-[#ececec] pb-4">
      <h2 className="text-[28px] font-bold uppercase leading-[0.95] text-[#111111] md:text-[36px]">{title}</h2>
      {ctaLabel && ctaHref ? (
        <a href={ctaHref} className="shrink-0 text-[11px] font-medium uppercase tracking-[0.15em] text-[#111111]">
          {ctaLabel}
        </a>
      ) : null}
    </div>
  );
}
