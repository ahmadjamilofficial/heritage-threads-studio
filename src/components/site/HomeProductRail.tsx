import { img } from "@/lib/img";
import productFallback from "@/assets/hero-sherwani.jpg";
import { Link } from "@tanstack/react-router";
import { formatPKR } from "@/lib/constants";
import type { SiteProduct } from "@/lib/site-data";

export function HomeProductRail({ products }: { products: SiteProduct[] }) {
  if (!products.length) {
    return (
      <div className="grid min-h-[320px] place-items-center border border-[#e5e5e5] bg-white text-center">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#999999]">Curated Products</p>
          <p className="mt-3 text-[13px] leading-[1.7] text-[#333333]">No published products are available right now.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
      {products.map((product) => {
        const isOnSale = typeof product.salePrice === "number";
        const discount = isOnSale ? Math.round((1 - product.salePrice! / product.price) * 100) : null;

        return (
          <Link
            key={product.id}
            to="/product/$slug"
            params={{ slug: product.slug }}
            className="group block transition duration-300 ease-out hover:-translate-y-[2px] hover:shadow-[0_4px_20px_rgba(0,0,0,0.08)]"
          >
            <div className="relative aspect-[3/4] overflow-hidden bg-[#f5f5f5]">
              {isOnSale ? (
                <span className="absolute left-1 top-1 z-10 inline-flex rounded-[2px] bg-[#cc0000] px-2 py-[3px] text-[10px] font-medium uppercase tracking-[0.12em] text-white">
                  Sale {discount}%
                </span>
              ) : null}
              <img
                src={img(product.image, 700)}
                alt={product.name}
                onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = productFallback; }}
                loading="lazy"
                className="h-full w-full object-cover transition duration-300 ease-out group-hover:scale-[1.02]"
              />
            </div>
            <div className="pt-[10px]">
              <h3 className="text-[13px] font-semibold text-[#111111]">{product.name}</h3>
              <p className="mt-[2px] text-[11px] text-[#999999]">{product.fabric}</p>
              <div className="mt-[6px] flex items-center gap-2">
                <span className="text-[13px] font-bold text-[#111111]">{formatPKR(product.salePrice ?? product.price)}</span>
                {isOnSale ? <span className="text-[11px] text-[#999999] line-through">{formatPKR(product.price)}</span> : null}
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
