import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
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
  const [heroIndex, setHeroIndex] = useState(0);
  const [trendingTab, setTrendingTab] = useState<"Trending" | "Collections" | "Sale">("Trending");

  useEffect(() => {
    setLiveProducts(readCatalogProducts().filter((product) => product.status !== "Draft" && product.status !== "Scheduled"));
    setLiveCollections(
      readCatalogCollections()
        .filter((item) => item.active)
        .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0)),
    );
    setLiveSales(readCatalogSales().filter((item) => item.active));
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroIndex((current) => (current + 1) % 3);
    }, 4800);
    return () => window.clearInterval(timer);
  }, []);

  const heroSlides = useMemo(
    () => [
      {
        title: "Eid Collection",
        eyebrow: "Seasonal Edit",
        copy: "Ceremonial tailoring, lighter festive dressing, and sharper formal layers arranged into one lead story.",
        image: liveSales[0]?.bannerImage || brandNarrative.heroImage,
        href: liveSales[0]?.ctaHref || "/shop",
      },
      {
        title: liveCollections[0]?.heroTitle || liveCollections[0]?.name || "Wedding House",
        eyebrow: liveCollections[0]?.heroEyebrow || "Curated Page",
        copy: liveCollections[0]?.heroCopy || liveCollections[0]?.description || "A calmer, image-led collection layout for formalwear and occasion dressing.",
        image: liveCollections[0]?.image || brandNarrative.heritageImage,
        href: liveCollections[0] ? `/collections/${liveCollections[0].slug}` : "/shop",
      },
      {
        title: liveCollections[1]?.heroTitle || liveCollections[1]?.name || "Summer Wear",
        eyebrow: liveCollections[1]?.heroEyebrow || "Seasonal Page",
        copy: liveCollections[1]?.heroCopy || liveCollections[1]?.description || "Breathable fabrics and cleaner silhouettes composed as a second homepage story.",
        image: liveCollections[1]?.image || brandNarrative.heroImage,
        href: liveCollections[1] ? `/collections/${liveCollections[1].slug}` : "/shop",
      },
    ],
    [liveCollections, liveSales],
  );

  const categoryTiles = categories.slice(0, 6);
  const featureCollection = liveCollections[0] ?? collections[0];
  const duoCollections = [
    liveCollections[1] ?? collections[1] ?? featureCollection,
    liveCollections[2] ?? collections[2] ?? featureCollection,
  ];
  const trioItems = [
    {
      title: "Store Experience",
      href: "/stores",
      image: brandNarrative.heritageImage,
    },
    {
      title: "Tailor Your Own",
      href: "/tailor-your-own",
      image: brandNarrative.heroImage,
    },
    {
      title: "Wedding House",
      href: "/collections/wedding-house",
      image: collections.find((item) => item.slug === "wedding-house")?.image || brandNarrative.heroImage,
    },
  ];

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

        <section className="relative w-full overflow-hidden bg-[#c4b09a]">
          {heroSlides.map((slide, index) => (
            <a
              key={`${slide.title}-${index}`}
              href={slide.href}
              className={`absolute inset-0 block transition-opacity duration-700 ${index === heroIndex ? "opacity-100" : "pointer-events-none opacity-0"}`}
            >
              <img src={slide.image} alt={slide.title} className="h-[600px] w-full object-cover object-center md:object-top" />
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(0,0,0,0.45)_0%,rgba(0,0,0,0.16)_55%,rgba(0,0,0,0)_100%)]" />
            </a>
          ))}

          <div className="relative flex h-[600px] items-end px-6 pb-16 md:px-[60px]">
            <div className="max-w-[520px] text-white">
              <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-white/72">{heroSlides[heroIndex]?.eyebrow}</p>
              <h1 className="mt-4 font-display text-[58px] uppercase leading-[0.9] tracking-[0.04em] md:text-[86px]">{heroSlides[heroIndex]?.title}</h1>
              <p className="mt-5 max-w-[44ch] text-[13px] leading-[1.8] text-white/82 md:text-[14px]">{heroSlides[heroIndex]?.copy}</p>
              <span className="mt-7 inline-flex border border-white px-7 py-[11px] text-[10px] font-bold uppercase tracking-[0.22em] text-white">
                Explore Story
              </span>
            </div>
          </div>

          <div className="absolute bottom-[22px] left-1/2 flex -translate-x-1/2 gap-[9px]">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Go to slide ${index + 1}`}
                onClick={() => setHeroIndex(index)}
                className={`h-2 w-2 rounded-full transition duration-200 ${heroIndex === index ? "scale-125 bg-white" : "bg-white/40"}`}
              />
            ))}
          </div>
        </section>

        <section>
          <div className="mx-auto max-w-[1440px] px-6 pt-[30px]">
            <div className="pb-4 text-[12px] font-bold uppercase tracking-[0.22em] text-[#1a1a1a]">Shop By Category</div>
          </div>
          <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-3 px-3 pb-9 md:grid-cols-3 md:px-6 xl:grid-cols-6">
            {categoryTiles.map((category) => (
              <a key={category.slug} href={`/shop?cat=${category.slug}`} className="group block">
                <div className="overflow-hidden bg-[#ece8e3]">
                  <img src={category.image} alt={category.name} className="aspect-[3/4] w-full object-cover transition duration-500 ease-[cubic-bezier(.23,.1,.32,1)] group-hover:scale-[1.08]" />
                </div>
                <div className="px-1 pb-1 pt-[9px] text-center text-[9px] font-bold uppercase tracking-[0.15em] text-[#1a1a1a]">
                  {category.name}
                </div>
              </a>
            ))}
          </div>
        </section>

        <section>
          <a href={`/collections/${featureCollection.slug}`} className="relative block overflow-hidden">
            <img src={featureCollection.image || brandNarrative.heroImage} alt={featureCollection.name} className="h-[500px] w-full object-cover object-center md:object-top" />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.54)_0%,rgba(0,0,0,0.12)_45%,rgba(0,0,0,0)_100%)]" />
            <div className="absolute bottom-[52px] left-[52px] max-w-[420px] text-white">
              <span className="inline-block bg-[#9b410f] px-[10px] py-[3px] text-[8.5px] font-bold uppercase tracking-[0.22em]">
                {featureCollection.heroEyebrow || "Collection"}
              </span>
              <div className="mt-[10px] font-display text-[52px] uppercase leading-none tracking-[0.04em]">{featureCollection.heroTitle || featureCollection.name}</div>
              <span className="mt-[18px] inline-block border-2 border-white bg-white px-[26px] py-[11px] text-[10px] font-bold uppercase tracking-[0.22em] text-[#1a1a1a] transition duration-200 hover:bg-transparent hover:text-white">
                Shop Now
              </span>
            </div>
          </a>
        </section>

        <section>
          <div className="mx-auto flex max-w-[1440px] items-end gap-6 px-6 pt-7">
            <span className="shrink-0 text-[12px] font-bold uppercase tracking-[0.22em] text-[#1a1a1a]">Trending</span>
            <div className="flex flex-1 border-b border-[#e8e8e8]">
              {(["Trending", "Collections", "Sale"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setTrendingTab(tab)}
                  className={`mb-[-1px] border-b-2 px-4 pb-2 pt-1 text-[11px] transition-colors duration-200 ${
                    trendingTab === tab ? "border-[#1a1a1a] font-semibold text-[#1a1a1a]" : "border-transparent font-medium text-[#888888] hover:text-[#1a1a1a]"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <a href="/shop" className="hidden shrink-0 border-b border-[#1a1a1a] pb-px pt-1 text-[10px] font-bold uppercase tracking-[0.15em] text-[#1a1a1a] md:inline-flex">
              See All
            </a>
          </div>

          <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-3 px-3 pb-12 pt-[18px] md:grid-cols-3 md:gap-5 md:px-6 xl:grid-cols-6">
            {trendingProducts.map((product) => (
              <a key={product.id} href={`/product/${product.slug}`} className="group block">
                <div className="relative overflow-hidden bg-[#f2f0ee]">
                  <img src={product.image} alt={product.name} className="aspect-[3/4] w-full object-cover transition duration-500 ease-[cubic-bezier(.23,.1,.32,1)] group-hover:scale-[1.07]" />
                  {product.salePrice || product.badge ? (
                    <div className="absolute right-[10px] top-[10px] bg-[#1a1a1a] px-[7px] py-[2px] text-[8px] font-bold uppercase tracking-[0.14em] text-white">
                      {product.salePrice ? "Sale" : product.badge}
                    </div>
                  ) : null}
                  <div className="absolute inset-x-0 bottom-0 bg-[rgba(20,20,20,0.83)] py-[11px] text-center text-[9px] font-bold uppercase tracking-[0.2em] text-white opacity-0 transition duration-200 group-hover:opacity-100">
                    Quick Add
                  </div>
                </div>
                <div className="mt-[9px] text-[9.5px] font-medium uppercase leading-[1.5] tracking-[0.02em] text-[#444444]">{product.name}</div>
                <div className="mt-1 text-[11px] font-bold tracking-[0.03em] text-[#1a1a1a]">
                  PKR {(product.salePrice ?? product.price).toLocaleString()}
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2">
          {duoCollections.map((collection, index) => (
            <a key={collection.slug} href={`/collections/${collection.slug}`} className="group relative block overflow-hidden">
              <img src={collection.image || brandNarrative.heroImage} alt={collection.name} className="h-[450px] w-full object-cover brightness-[0.88] saturate-[0.9] transition duration-500 ease-[cubic-bezier(.23,.1,.32,1)] group-hover:scale-[1.04] group-hover:brightness-100 group-hover:saturate-100" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.06)_0%,rgba(0,0,0,0.58)_100%)]" />
              <div className="absolute bottom-[34px] left-[30px] text-white">
                <div className="mb-2 inline-block bg-[#9b410f] px-[9px] py-[3px] text-[8px] font-bold uppercase tracking-[0.22em]">
                  {index === 0 ? "RTW" : "Collection"}
                </div>
                <div className="mb-[14px] font-display text-[30px] uppercase tracking-[0.05em]">{collection.heroTitle || collection.name}</div>
                <span className="inline-block border border-white px-[18px] py-2 text-[9px] font-bold uppercase tracking-[0.22em] text-white transition duration-200 group-hover:bg-white group-hover:text-[#1a1a1a]">
                  Shop Now
                </span>
              </div>
            </a>
          ))}
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3">
          {trioItems.map((item) => (
            <a key={item.title} href={item.href} className="group relative block overflow-hidden">
              <img src={item.image} alt={item.title} className="h-[360px] w-full object-cover brightness-[0.86] saturate-[0.88] transition duration-500 ease-[cubic-bezier(.23,.1,.32,1)] group-hover:scale-[1.05] group-hover:brightness-100 group-hover:saturate-100" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.04)_0%,rgba(0,0,0,0.60)_100%)]" />
              <div className="absolute bottom-[26px] left-6 text-white">
                <div className="mb-[10px] font-display text-[24px] uppercase tracking-[0.05em]">{item.title}</div>
                <span className="inline-block border border-white px-[18px] py-2 text-[9px] font-bold uppercase tracking-[0.22em] text-white transition duration-200 group-hover:bg-white group-hover:text-[#1a1a1a]">
                  Shop Now
                </span>
              </div>
            </a>
          ))}
        </section>

        <section className="relative overflow-hidden px-6 py-[90px] text-center">
          <div
            className="absolute inset-0 bg-cover bg-center brightness-[0.38] saturate-[0.5]"
            style={{ backgroundImage: `url(${heroSlides[0]?.image || brandNarrative.heroImage})` }}
          />
          <div className="relative z-10">
            <div className="font-display text-[54px] uppercase tracking-[0.12em] text-white md:text-[68px]">Store Locator</div>
            <div className="mt-2 text-[11px] font-semibold uppercase tracking-[0.35em] text-white/65">Find your nearest Janjua Tailors house</div>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
