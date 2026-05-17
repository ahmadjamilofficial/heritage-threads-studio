import { useEffect, useMemo, useState } from "react";
import type { SiteSale } from "@/lib/site-data";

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
          return (
            <section
              key={sale.id}
              className={`absolute inset-0 transition-opacity duration-[600ms] ease-in-out ${isActive ? "opacity-100" : "opacity-0"}`}
              aria-hidden={!isActive}
            >
              <img
                src={sale.bannerImage || fallbackImage}
                alt={sale.title}
                loading={index === 0 ? "eager" : "lazy"}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-black/18" />
              <div className="site-shell relative flex h-full items-end justify-center pb-[52px] text-center md:pb-[80px]">
                <div className="max-w-[760px] px-4">
                  <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/72">Campaign Event</p>
                  <h1 className="mt-3 text-[34px] font-bold uppercase leading-[0.95] text-white md:text-[56px]">
                    {sale.title}
                  </h1>
                  <div className="mt-5 inline-flex border border-white px-4 py-[6px] text-[11px] font-medium uppercase tracking-[0.15em] text-white">
                    {sale.startDate} - {sale.endDate}
                  </div>
                  <div className="mt-6">
                    <a
                      href={sale.ctaHref || "/shop?sale=1"}
                      className="inline-flex border border-white px-6 py-[10px] text-[11px] font-medium uppercase tracking-[0.15em] text-white transition duration-300 ease-out hover:bg-white hover:text-[#111111]"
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
                className={`h-[6px] w-[6px] rounded-full transition duration-300 ease-out ${index === activeIndex ? "bg-[#111111]" : "bg-[#cccccc]"}`}
              />
            ))}
          </div>
        ) : null}
      </div>
    </article>
  );
}
