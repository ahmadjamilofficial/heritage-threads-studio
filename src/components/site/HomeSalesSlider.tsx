import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type { SiteSale } from "@/lib/site-data";

export function HomeSalesSlider({
  sales,
  fallbackImage,
}: {
  sales: SiteSale[];
  fallbackImage: string;
}) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: sales.length > 1, align: "start" });
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!emblaApi || sales.length < 2) return;
    const timer = window.setInterval(() => emblaApi.scrollNext(), 5000);
    return () => window.clearInterval(timer);
  }, [emblaApi, sales.length]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setActiveIndex(emblaApi.selectedScrollSnap());
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi]);

  const slides = useMemo(
    () =>
      sales.length
        ? sales
        : [
            {
              id: "fallback-sale",
              title: "Current Collection",
              description:
                "Premium unstitched and tailored menswear crafted for modern eastern wardrobes.",
              discountPercent: 25,
              startDate: "",
              endDate: "",
              bannerImage: fallbackImage,
              active: true,
              ctaLabel: "Shop Collection",
              ctaHref: "/shop",
              bannerTone: "dark" as const,
              showOnHomepage: true,
            },
          ],
    [fallbackImage, sales],
  );

  return (
    <article className="group relative overflow-hidden bg-[#120f0c]">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {slides.map((sale) => {
            const dark = sale.bannerTone !== "light";
            return (
              <section key={sale.id} className="relative min-w-0 flex-[0_0_100%]">
                <div className="hero-frame relative">
                  <img
                    src={sale.bannerImage || fallbackImage}
                    alt={sale.title}
                    className="absolute inset-0 h-full w-full object-cover object-[68%_center] md:object-[center_center]"
                  />
                  <div
                    className={`absolute inset-0 ${
                      dark
                        ? "bg-[linear-gradient(90deg,rgba(13,10,8,0.86)_0%,rgba(13,10,8,0.36)_42%,rgba(13,10,8,0.12)_100%)]"
                        : "bg-[linear-gradient(90deg,rgba(236,226,212,0.88)_0%,rgba(236,226,212,0.4)_42%,rgba(236,226,212,0.12)_100%)]"
                    }`}
                  />
                  <div className="relative z-10 flex h-full items-center px-5 py-8 sm:px-6 md:px-10 lg:px-14 xl:px-16">
                    <div
                      className={`w-full max-w-[360px] sm:max-w-[390px] md:max-w-[420px] xl:max-w-[460px] ${dark ? "text-white" : "text-[#171411]"}`}
                    >
                      <div
                        className={`text-[9px] uppercase tracking-[0.28em] ${dark ? "text-white/65" : "text-[#5a5148]"}`}
                      >
                        Seasonal Campaign
                      </div>
                      <h1 className="mt-3 max-w-[10ch] font-sans-jt text-[2.35rem] font-bold uppercase leading-[0.88] tracking-[0.08em] sm:text-[2.55rem] md:text-[3rem] lg:text-[3.45rem] xl:text-[3.75rem]">
                        {sale.title}
                      </h1>
                      <div className="mt-3 flex items-end gap-2.5 md:gap-3">
                        <span className="text-[3.2rem] font-light leading-none sm:text-[3.5rem] md:text-[4rem] xl:text-[4.2rem]">
                          {sale.discountPercent}%
                        </span>
                        <span
                          className={`pb-2 text-[11px] uppercase tracking-[0.18em] ${dark ? "text-white/72" : "text-[#5a5148]"}`}
                        >
                          Off
                        </span>
                      </div>
                      <p
                        className={`mt-3 max-w-[32ch] text-[13px] leading-6 md:text-[13px] ${dark ? "text-white/78" : "text-[#3f372f]"}`}
                      >
                        {sale.description}
                      </p>
                      <p
                        className={`mt-3 max-w-[34ch] text-[9px] uppercase tracking-[0.14em] ${dark ? "text-white/60" : "text-[#6a6158]"}`}
                      >
                        Refined Pakistani menswear for contemporary wardrobes.
                      </p>
                      <div
                        className={`mt-4 inline-flex border px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.14em] ${dark ? "border-white/35 bg-black/15 text-white" : "border-[#8f8271] bg-white/60 text-[#171411]"}`}
                      >
                        {sale.startDate && sale.endDate
                          ? `${sale.startDate} - ${sale.endDate}`
                          : "Available now"}
                      </div>
                      <div className="mt-4">
                        <a
                          href={sale.ctaHref || "/shop?sale=1"}
                          className={`inline-flex items-center border px-4 py-2.5 text-[9px] font-semibold uppercase tracking-[0.16em] transition hover:-translate-y-[1px] ${
                            dark
                              ? "border-white bg-white text-[#120f0c] hover:bg-transparent hover:text-white"
                              : "border-[#171411] bg-[#171411] text-white hover:bg-transparent hover:text-[#171411]"
                          }`}
                        >
                          {sale.ctaLabel || "Shop Sale"}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </div>

      {slides.length > 1 ? (
        <>
          <button
            type="button"
            onClick={() => emblaApi?.scrollPrev()}
            className="absolute left-5 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#171411] opacity-0 shadow-[0_8px_24px_rgba(0,0,0,0.18)] transition-all duration-200 ease-out group-hover:opacity-100 hover:scale-105 hover:bg-white md:left-5"
            aria-label="Previous sale"
          >
            <ChevronLeft size={16} strokeWidth={1.7} />
          </button>
          <button
            type="button"
            onClick={() => emblaApi?.scrollNext()}
            className="absolute right-5 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#171411] opacity-0 shadow-[0_8px_24px_rgba(0,0,0,0.18)] transition-all duration-200 ease-out group-hover:opacity-100 hover:scale-105 hover:bg-white md:right-5"
            aria-label="Next sale"
          >
            <ChevronRight size={16} strokeWidth={1.7} />
          </button>
          <div className="pointer-events-none absolute bottom-8 left-6 z-20 flex gap-2 md:left-16">
            {slides.map((sale, index) => (
              <button
                key={sale.id}
                type="button"
                onClick={() => emblaApi?.scrollTo(index)}
                className={`pointer-events-auto h-2.5 w-10 border transition hover:bg-white/40 ${
                  activeIndex === index ? "border-white bg-white" : "border-white/40 bg-white/20"
                }`}
                aria-label={`Go to sale ${index + 1}`}
              />
            ))}
          </div>
        </>
      ) : null}
    </article>
  );
}
