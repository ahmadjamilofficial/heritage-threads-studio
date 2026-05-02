import { Link } from "@tanstack/react-router";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { formatPKR } from "@/lib/constants";
import type { SiteProduct } from "@/lib/site-data";

export function ProductCard({ product }: { product: SiteProduct }) {
  const { add } = useCart();
  const displayPrice = product.salePrice ?? product.price;

  return (
    <article className="group overflow-hidden rounded-[2rem] border border-border/80 bg-card shadow-[0_20px_40px_-32px_rgba(23,19,17,0.35)]">
      <Link to="/product/$slug" params={{ slug: product.slug }} className="block">
        <div className="relative aspect-[4/5] overflow-hidden bg-[#ece2d6]">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
          />
          {product.badge ? (
            <span className="absolute left-4 top-4 rounded-full border border-white/40 bg-ink/75 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-ivory backdrop-blur">
              {product.badge}
            </span>
          ) : null}
        </div>
      </Link>
      <div className="space-y-4 p-5 md:p-6">
        <div className="space-y-2">
          <p className="text-[11px] uppercase tracking-[0.24em] text-clay">{product.category.replaceAll("-", " ")}</p>
          <h3 className="text-xl font-medium tracking-tight text-ink">{product.name}</h3>
          <p className="text-sm leading-relaxed text-stone">{product.fabric}</p>
        </div>
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-lg font-medium text-ink">{formatPKR(displayPrice)}</span>
            {product.salePrice ? (
              <span className="text-sm text-stone line-through">{formatPKR(product.price)}</span>
            ) : null}
          </div>
          <button
            type="button"
            onClick={() =>
              add({
                productId: product.id,
                name: product.name,
                price: displayPrice,
                image: product.image,
                size: product.sizes[0],
                color: product.colors[0],
                customization: "",
              })
            }
            className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-ivory transition hover:bg-clay hover:text-ink active:translate-y-px active:scale-[0.98]"
          >
            <ShoppingBag size={14} strokeWidth={1.5} />
            Add
          </button>
        </div>
      </div>
    </article>
  );
}
