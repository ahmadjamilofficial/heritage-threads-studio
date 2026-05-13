import useEmblaCarousel from "embla-carousel-react";
import { useEffect, useMemo } from "react";
import type { SiteSale } from "@/lib/site-data";

export function HomeSalesSlider({
  sales,
  fallbackImage,
}: {
  sales: SiteSale[];
  fallbackImage: string;
}) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: sales.length > 1, align: "start", watchDrag: true });

  useEffect(() => {
    if (!emblaApi || sales.length < 2) return;
    const timer = window.setInterval(() => emblaApi.scrollNext(), 10000);
    return () => window.clearInterval(timer);
  }, [emblaApi, sales.length]);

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
    <article className="group relative overflow-hidden bg-[#11100f] cursor-grab active:cursor-grabbing select-none">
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
                    loading="eager"
                    className="absolute inset-0 h-full w-full object-cover object-center"
                  />
                  <div
                    className={`absolute inset-0 ${
                      dark
                        ? "bg-[linear-gradient(180deg,rgba(12,12,11,0.32)_0%,rgba(12,12,11,0.38)_38%,rgba(12,12,11,0.68)_100%)]"
                        : "bg-[linear-gradient(180deg,rgba(246,243,238,0.1)_0%,rgba(246,243,238,0.18)_38%,rgba(246,243,238,0.48)_100%)]"
                    }`}
                  />
                  <div className="relative z-10 flex h-full items-center justify-center px-4 py-8 sm:px-6 md:px-8">
                    <div
                      className={`w-full max-w-[780px] text-center ${dark ? "text-white" : "text-[#171411]"}`}
                    >
                      <div
                        className={`text-[11px] uppercase tracking-[0.18em] ${dark ? "text-white/68" : "text-[#5a5148]"}`}
                      >
                        Seasonal Campaign
                      </div>
                      <h1 className="mx-auto mt-4 max-w-[12ch] font-sans-jt text-[2.1rem] font-bold uppercase leading-[0.9] tracking-[-0.05em] sm:text-[2.7rem] md:text-[3.3rem] lg:text-[4.5rem]">
                        {sale.title}
                      </h1>
                      <div className={`mt-4 text-[15px] uppercase tracking-[0.16em] md:text-[18px] ${dark ? "text-white/76" : "text-[#3f372f]"}`}>
                        {sale.discountPercent}% Off
                      </div>
                      <p className={`mx-auto mt-4 max-w-[46ch] text-[13px] leading-6 md:text-[14px] ${dark ? "text-white/78" : "text-[#3f372f]"}`}>
                        {sale.description}
                      </p>
                      <div
                        className={`mt-5 inline-flex border px-3 py-2 text-[10px] uppercase tracking-[0.14em] ${dark ? "border-white/26 bg-black/12 text-white/82" : "border-[#8f8271] bg-white/60 text-[#171411]"}`}
                      >
                        {sale.startDate && sale.endDate
                          ? `${sale.startDate} - ${sale.endDate}`
                          : "Available now"}
                      </div>
                      <div className="mt-5 flex justify-center">
                        <a
                          href={sale.ctaHref || "/shop?sale=1"}
                          className={`inline-flex h-11 w-[140px] items-center justify-center border text-[10px] font-medium uppercase tracking-[0.18em] transition duration-[250ms] ease-out hover:-translate-y-[1px] ${
                            dark
                              ? "border-white bg-transparent text-white hover:bg-white hover:text-[#120f0c]"
                              : "border-[#171411] bg-transparent text-[#171411] hover:bg-[#171411] hover:text-white"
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

    </article>
  );
}
