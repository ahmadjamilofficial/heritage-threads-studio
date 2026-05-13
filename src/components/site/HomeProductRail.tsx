import { Link } from "@tanstack/react-router";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { formatPKR } from "@/lib/constants";
import type { SiteProduct } from "@/lib/site-data";

export function HomeProductRail({ products }: { products: SiteProduct[] }) {
  if (!products.length) {
    return (
      <div className="grid min-h-[320px] place-items-center border border-black/8 bg-white text-center">
        <div>
          <p className="text-[11px] uppercase tracking-[0.18em] text-black/48">Trending Products</p>
          <p className="mt-3 text-sm text-black/62">No published products are available right now.</p>
        </div>
      </div>
    );
  }

  return (
    <Swiper
      spaceBetween={8}
      slidesPerView={2.15}
      breakpoints={{
        768: { slidesPerView: 3, spaceBetween: 12 },
        1024: { slidesPerView: 6, spaceBetween: 16 },
      }}
      className="w-full"
    >
      {products.map((product) => (
        <SwiperSlide key={product.id} className="h-auto">
          <Link
            to="/product/$slug"
            params={{ slug: product.slug }}
            className="group flex h-full flex-col bg-transparent"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-[#eceae6]">
              {product.salePrice ? (
                <div className="absolute left-3 top-3 z-10 bg-white/92 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-black/78">
                  -{Math.round((1 - product.salePrice / product.price) * 100)}%
                </div>
              ) : null}
              <img
                src={product.image}
                alt={product.name}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition duration-[250ms] ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-black/0 transition duration-[250ms] ease-out group-hover:bg-black/6" />
              <div className="pointer-events-none absolute inset-x-3 bottom-3 translate-y-2 opacity-0 transition duration-[250ms] ease-out group-hover:translate-y-0 group-hover:opacity-100">
                <div className="inline-flex h-10 min-w-[132px] items-center justify-center border border-white bg-white/92 px-4 text-[10px] font-medium uppercase tracking-[0.16em] text-black/80 shadow-[0_10px_24px_rgba(0,0,0,0.08)]">
                  Quick Add
                </div>
              </div>
            </div>
            <div className="space-y-1.5 px-0 py-3">
              <h3 className="line-clamp-2 min-h-[36px] text-[11px] font-medium uppercase tracking-[0.12em] text-black/86">
                {product.name}
              </h3>
              <p className="text-[10px] uppercase tracking-[0.1em] text-black/44">{product.fabric}</p>
              <div className="flex items-center gap-2 text-[12px]">
                <span className="font-semibold text-black/88">{formatPKR(product.salePrice ?? product.price)}</span>
                {product.salePrice ? <span className="text-[11px] text-black/36 line-through">{formatPKR(product.price)}</span> : null}
              </div>
            </div>
          </Link>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
