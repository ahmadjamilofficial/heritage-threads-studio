import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { ProductTile } from "@/components/commerce/ProductTile";
import { HeroVideoBackground } from "@/components/site/HeroVideoBackground";
import { PageShell } from "@/components/site/PageShell";
import { PromoBanner } from "@/components/site/PromoBanner";
import { SeoJsonLd } from "@/components/site/SeoJsonLd";
import { readCatalogCollections, readCatalogProducts } from "@/lib/catalog-store";
import { buildCanonicalLink, buildRobotsContent, toAbsoluteUrl } from "@/lib/seo";
import { stockImages } from "@/lib/stock-images";
import { categories, collections, products, type SiteCollection, type SiteProduct } from "@/lib/site-data";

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
  const [trendingTab, setTrendingTab] = useState<"Trending" | "Collections" | "Sale">("Trending");

  useEffect(() => {
    setLiveProducts(readCatalogProducts().filter((product) => product.status !== "Draft" && product.status !== "Scheduled"));
    setLiveCollections(
      readCatalogCollections()
        .filter((item) => item.active)
        .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0)),
    );
  }, []);

  const categoryTiles = categories.slice(0, 6);
  const summerCollection = liveCollections.find((c) => c.slug === "summer-light") ?? collections.find((c) => c.slug === "summer-light")!;
  const minimalCollection = liveCollections.find((c) => c.slug === "minimal-line") ?? collections.find((c) => c.slug === "minimal-line")!;

  const trendingProducts = useMemo(() => {
    if (trendingTab === "Collections") {
      const collectionProductSlugs = liveCollections.flatMap((collection) => collection.productSlugs);
      return liveProducts.filter((product) => collectionProductSlugs.includes(product.slug)).slice(0, 6);
    }
    if (trendingTab === "Sale") {
      return liveProducts.filter((product) => product.salePrice).slice(0, 6);
    }
    return liveProducts.slice(0, 6);
  }, [liveCollections, liveProducts, trendingTab]);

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

        <section className="hero-fullscreen relative w-full overflow-hidden">
          <HeroVideoBackground />
          <div className="absolute inset-0 z-[1] bg-[linear-gradient(180deg,rgba(0,0,0,0.42)_0%,rgba(0,0,0,0.55)_100%)]" />
          <div className="absolute inset-0 z-10 flex items-end px-4 pb-12 md:px-10 md:pb-16">
            <div className="max-w-[480px] text-white">
              <h1 className="text-[28px] font-medium leading-[1.08] tracking-tight text-white md:text-[40px]">Festive Edit</h1>
              <p className="mt-3 max-w-[48ch] text-[12px] font-normal leading-[1.7] text-white md:text-[13px]">
                Ceremonial tailoring and event-led pieces arranged as a dedicated editorial page, not just a filter.
              </p>
              <Link
                to="/collections/festive-edit"
                className="mt-6 inline-block text-[10px] font-normal uppercase tracking-[0.2em] text-white underline underline-offset-[5px] transition hover:opacity-80"
              >
                Shop Now
              </Link>
            </div>
          </div>
        </section>

        <section className="border-t border-[#e5e5e5] bg-white">
          <div className="store-container py-8 md:py-10">
            <div className="section-label mb-4">Shop By Category</div>
            <div className="grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-3 xl:grid-cols-6">
              {categoryTiles.map((category) => (
                <a key={category.slug} href={`/shop?cat=${category.slug}`} className="group block">
                  <div className="aspect-[3/4] overflow-hidden bg-[#ece8e3]">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="h-full w-full object-cover transition duration-500 ease-[cubic-bezier(.23,.1,.32,1)] group-hover:scale-[1.06]"
                    />
                  </div>
                  <div className="pt-2 text-center text-[9px] font-medium uppercase tracking-[0.15em] text-[#1a1a1a]">
                    {category.name}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-[#e5e5e5] bg-white">
          <div className="store-container py-8 md:py-10">
            <div className="mb-4 flex items-end gap-4">
              <span className="section-label shrink-0">Trending</span>
              <div className="flex flex-1 border-b border-[#e8e8e8]">
                {(["Trending", "Collections", "Sale"] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setTrendingTab(tab)}
                    className={`mb-[-1px] border-b-2 px-3 pb-2 pt-1 text-[11px] transition-colors duration-200 ${
                      trendingTab === tab
                        ? "border-[#1a1a1a] font-medium text-[#1a1a1a]"
                        : "border-transparent font-normal text-[#888888] hover:text-[#1a1a1a]"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <Link to="/shop" className="hidden shrink-0 text-[10px] font-medium uppercase tracking-[0.15em] text-[#1a1a1a] md:inline-flex">
                See All
              </Link>
            </div>
            <div className="product-grid product-grid--6">
              {trendingProducts.map((product) => (
                <ProductTile key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        <section className="grid min-h-[100dvh] grid-cols-1 md:grid-cols-2">
          <PromoBanner
            href={`/collections/${summerCollection.slug}`}
            image={summerCollection.image}
            imageAlt={summerCollection.name}
            title={summerCollection.heroTitle || summerCollection.name}
            eyebrow="RTW"
            size="duo"
          />
          <PromoBanner
            href={`/collections/${minimalCollection.slug}`}
            image={minimalCollection.image}
            imageAlt={minimalCollection.name}
            title={minimalCollection.heroTitle || minimalCollection.name}
            eyebrow="Collection"
            size="duo"
          />
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3">
          <PromoBanner
            href="/stores"
            image={stockImages.greenShirtOutdoor}
            imageAlt="Store Experience"
            title="Store Experience"
            size="half"
          />
          <PromoBanner
            href="/tailor-your-own"
            image={stockImages.sleevesRollUp}
            imageAlt="Tailor Your Own"
            title="Tailor Your Own"
            size="half"
          />
          <PromoBanner
            href="/collections/wedding-house"
            image={stockImages.sherwaniTraditional}
            imageAlt="Wedding House"
            title="Wedding House"
            size="half"
          />
        </section>

        <section className="hero-fullscreen relative w-full overflow-hidden">
          <img
            src={stockImages.suitBlueStanding}
            alt=""
            className="absolute inset-0 h-full w-full object-cover brightness-[0.55] saturate-[0.85]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.35)_0%,rgba(0,0,0,0.65)_100%)]" />
          <div className="relative z-10 flex h-full min-h-[100dvh] flex-col items-center justify-center px-4 py-16 text-center">
            <h2 className="text-[26px] font-medium tracking-tight text-white md:text-[36px]">Store Locator</h2>
            <p className="mt-2 text-[12px] font-normal uppercase tracking-[0.2em] text-white/85">
              Find your nearest Janjua Tailors house
            </p>
            <Link
              to="/stores"
              className="mt-5 inline-block text-[10px] font-normal uppercase tracking-[0.2em] text-white underline underline-offset-4"
            >
              View Store Details
            </Link>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
