import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { HomeProductRail } from "@/components/site/HomeProductRail";
import { HomeSalesSlider } from "@/components/site/HomeSalesSlider";
import { PageShell } from "@/components/site/PageShell";
import { SeoJsonLd } from "@/components/site/SeoJsonLd";
import { readCatalogCollections, readCatalogProducts, readCatalogSales } from "@/lib/catalog-store";
import { buildCanonicalLink, buildRobotsContent, toAbsoluteUrl } from "@/lib/seo";
import { categories, collections, products, type SiteCollection, type SiteProduct, type SiteSale } from "@/lib/site-data";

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
        .map((sale, index) => ({
          ...sale,
          bannerImage: unsplashImage(`tailored menswear editorial ${sale.title}`, 1800, 950, index + 1),
        })),
    [liveSales],
  );

  const categoryTiles = categories.slice(0, 6).map((category, index) => ({
    ...category,
    image: unsplashImage(`${category.name} menswear studio`, 900, 900, index + 11),
  }));

  const railProducts = liveProducts.slice(0, 6).map((product, index) => ({
    ...product,
    image: unsplashImage(`${product.category} mens fashion`, 900, 1200, index + 21),
  }));

  const featureCollection = liveCollections[0] ?? collections[0];
  const leftPanelCollection = liveCollections[1] ?? collections[1] ?? featureCollection;
  const rightPanelCollection = liveCollections[2] ?? collections[2] ?? featureCollection;

  const editorialBannerImage = unsplashImage("luxury tailoring editorial dark", 1800, 900, 31);
  const dualPanelLeftImage = unsplashImage("formal sherwani menswear portrait", 1200, 1200, 32);
  const dualPanelRightImage = unsplashImage("tailored suit studio portrait", 1200, 1200, 33);
  const collectionTileImages = [
    unsplashImage("menswear storefront interior", 1000, 1000, 41),
    unsplashImage("custom tailoring fabric closeup", 1000, 1000, 42),
    unsplashImage("formalwear rails boutique", 1000, 1000, 43),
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
          <HomeSalesSlider sales={featuredSales} fallbackImage={unsplashImage("tailoring campaign", 1800, 950, 2)} />
        </section>

        <section className="section-space">
          <div className="site-shell">
            <SectionHeading title="Shop By Category" ctaLabel="View All" ctaHref="/shop" />
            <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
              {categoryTiles.map((category) => (
                <a key={category.slug} href={`/shop?cat=${category.slug}`} className="group block">
                  <div className="aspect-square overflow-hidden bg-[#f5f5f5]">
                    <img src={category.image} alt={category.name} loading="lazy" className="h-full w-full object-cover transition duration-300 ease-out group-hover:scale-[1.03]" />
                  </div>
                  <div className="mt-2 text-center text-[11px] font-medium uppercase tracking-[0.1em] text-[#111111]">
                    {category.name}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="section-space">
          <div className="site-shell">
            <a href={`/collections/${featureCollection.slug}`} className="relative block h-[320px] overflow-hidden md:h-[420px]">
              <img src={editorialBannerImage} alt={featureCollection.name} loading="lazy" className="h-full w-full object-cover object-center" />
              <div className="absolute bottom-0 left-0 p-6 md:p-10">
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/72">{featureCollection.heroEyebrow ?? "Curated Page"}</p>
                <h2 className="mt-3 text-[34px] font-bold uppercase text-white md:text-[48px]">
                  {featureCollection.heroTitle ?? featureCollection.name}
                </h2>
                <p className="mt-3 max-w-[320px] text-[13px] leading-[1.7] text-white/85">
                  {featureCollection.heroCopy ?? featureCollection.description}
                </p>
                <span className="mt-4 inline-flex text-[11px] font-medium uppercase tracking-[0.15em] text-white">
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
            <div className="grid gap-0 md:grid-cols-2">
              <a href={`/collections/${leftPanelCollection.slug}`} className="relative block h-[320px] overflow-hidden md:h-[480px]">
                <img src={dualPanelLeftImage} alt={leftPanelCollection.name} loading="lazy" className="h-full w-full object-cover" />
                <div className="absolute bottom-0 left-0 p-8">
                  <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/78">{leftPanelCollection.heroEyebrow ?? "Seasonal Page"}</p>
                  <h2 className="mt-2 text-[32px] font-bold uppercase text-white md:text-[40px]">
                    {leftPanelCollection.heroTitle ?? leftPanelCollection.name}
                  </h2>
                </div>
              </a>

              <div>
                <a href={`/collections/${rightPanelCollection.slug}`} className="relative block h-[320px] overflow-hidden md:h-[480px]">
                  <img src={dualPanelRightImage} alt={rightPanelCollection.name} loading="lazy" className="h-full w-full object-cover" />
                  <div className="absolute bottom-0 left-0 p-8">
                    <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/78">{rightPanelCollection.heroEyebrow ?? "Design Page"}</p>
                    <h2 className="mt-2 text-[32px] font-bold uppercase text-white md:text-[40px]">
                      {rightPanelCollection.heroTitle ?? rightPanelCollection.name}
                    </h2>
                  </div>
                </a>
                <div className="bg-white px-0 pt-6">
                  <h3 className="text-[22px] font-bold uppercase text-[#111111]">
                    Tailoring composition shaped around image-led merchandising.
                  </h3>
                  <p className="mt-6 max-w-[400px] text-[13px] leading-[1.8] text-[#555555]">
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
                <a key={item.title} href={item.href} className="group relative block aspect-square overflow-hidden">
                  <img src={item.image} alt={item.title} loading="lazy" className="h-full w-full object-cover transition duration-300 ease-out group-hover:brightness-[0.85]" />
                  <div className="absolute bottom-0 left-0 p-5">
                    <p className="text-[10px] font-medium uppercase tracking-[0.15em] text-white/78">
                      {index === 0 ? "Visit" : index === 1 ? "Custom Order" : "Collection"}
                    </p>
                    <p className="mt-1 text-[13px] font-semibold text-white">{item.title}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="section-space">
          <div className="site-shell">
            <a href="/stores" className="flex h-[220px] flex-col items-center justify-center bg-[#1c1c1c] px-6 text-center md:h-[240px]">
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#999999]">Store Locator</p>
              <h2 className="mt-2 text-[32px] font-bold uppercase text-white md:text-[40px]">Visit The House</h2>
              <span className="mt-6 inline-flex border border-white px-8 py-[10px] text-[11px] font-medium uppercase tracking-[0.15em] text-white">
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
    <div className="flex items-end justify-between gap-4">
      <h2 className="text-[32px] font-bold uppercase text-[#111111]">{title}</h2>
      {ctaLabel && ctaHref ? (
        <a href={ctaHref} className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#111111]">
          {ctaLabel}
        </a>
      ) : null}
    </div>
  );
}

function unsplashImage(query: string, width: number, height: number, seed: number) {
  return `https://source.unsplash.com/featured/${width}x${height}/?${encodeURIComponent(query)}&sig=${seed}`;
}
