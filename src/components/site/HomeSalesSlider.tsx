import { img } from "@/lib/img";
import saleFallback from "@/assets/heritage-craft.jpg";
import { useEffect, useMemo, useState } from "react";
import type { SiteSale } from "@/lib/site-data";

function formatSaleDateRange(startDate: string, endDate: string) {
  const formatter = new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return `${formatter.format(new Date(startDate))} - ${formatter.format(new Date(endDate))}`;
}

export function HomeSalesSlider({
  sales,
  fallbackImage,
}: {
  sales: SiteSale[];
  fallbackImage: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const slides = useMemo(
    () =>
      sales.length
        ? sales
        : [
            {
              id: "fallback-sale",
              title: "Seasonal Tailoring Event",
              description: "A limited-time campaign built around tailored menswear, ceremonial dressing, and custom fittings.",
              discountPercent: 25,
              startDate: "2026-05-01",
              endDate: "2026-05-31",
              bannerImage: fallbackImage,
              active: true,
              ctaLabel: "Explore Now",
              ctaHref: "/shop",
              bannerTone: "dark" as const,
              showOnHomepage: true,
            },
          ],
    [fallbackImage, sales],
  );

  useEffect(() => {
    if (slides.length < 2 || paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  useEffect(() => {
    if (activeIndex > slides.length - 1) {
      setActiveIndex(0);
    }
  }, [activeIndex, slides.length]);

  return (
    <article
      className="relative overflow-hidden bg-[#1a1a1a]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="hero-frame relative w-full">
        {slides.map((sale, index) => {
          const isActive = index === activeIndex;
          const isLightBanner = sale.bannerTone === "light";
          return (
            <section
              key={sale.id}
              className={`absolute inset-0 transition-opacity duration-[600ms] ease-in-out ${isActive ? "opacity-100" : "opacity-0"}`}
              aria-hidden={!isActive}
            >
              <img
                src={img(sale.bannerImage || fallbackImage, 1600)}
                alt={sale.title}
                onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = saleFallback; }}
                loading={index === 0 ? "eager" : "lazy"}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className={`absolute inset-0 ${isLightBanner ? "bg-[linear-gradient(90deg,rgba(17,17,17,0.7)_0%,rgba(17,17,17,0.5)_32%,rgba(17,17,17,0.18)_62%,rgba(17,17,17,0.12)_100%)]" : "bg-[linear-gradient(90deg,rgba(10,10,10,0.74)_0%,rgba(10,10,10,0.48)_38%,rgba(10,10,10,0.22)_68%,rgba(10,10,10,0.12)_100%)]"}`} />
              <div className="site-shell relative flex h-full items-end pb-[58px] md:items-center md:pb-0">
                <div className="max-w-[640px] px-2 text-left md:px-0">
                  <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-white/78">Campaign Event</p>
                  <h1 className="mt-4 text-[36px] font-bold uppercase leading-[0.92] text-white md:text-[64px]">
                    {sale.title}
                  </h1>
                  <p className="mt-4 max-w-[52ch] text-[13px] leading-[1.8] text-white/82 md:text-[14px]">
                    {sale.description}
                  </p>
                  <div className="mt-6 inline-flex border border-white/45 bg-black/15 px-4 py-[7px] text-[10px] font-medium uppercase tracking-[0.18em] text-white backdrop-blur-[2px]">
                    {formatSaleDateRange(sale.startDate, sale.endDate)}
                  </div>
                  <div className="mt-7">
                    <a
                      href={sale.ctaHref || "/shop?sale=1"}
                      className="inline-flex border border-white px-6 py-[11px] text-[11px] font-medium uppercase tracking-[0.16em] text-white transition duration-300 ease-out hover:bg-white hover:text-[#111111]"
                    >
                      {sale.ctaLabel || "Explore Now"}
                    </a>
                  </div>
                </div>
              </div>
            </section>
          );
        })}

        {slides.length > 1 ? (
          <div className="absolute inset-x-0 bottom-4 z-10 flex items-center justify-center gap-2 md:bottom-6">
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                aria-label={`Go to slide ${index + 1}`}
                onClick={() => setActiveIndex(index)}
                className={`h-[7px] w-[7px] rounded-full transition duration-300 ease-out ${index === activeIndex ? "bg-white" : "bg-white/45"}`}
              />
            ))}
          </div>
        ) : null}
      </div>
    </article>
  );
}
