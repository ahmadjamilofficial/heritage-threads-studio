import { img } from "@/lib/img";
import productFallback from "@/assets/hero-sherwani.jpg";
import { Link } from "@tanstack/react-router";
import type { MouseEvent } from "react";
import { Heart, ShoppingBag } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { formatPKRDisplay } from "@/lib/constants";
import type { SiteProduct } from "@/lib/site-data";

export function ProductTile({ product }: { product: SiteProduct }) {
  const { add } = useCart();
  const displayPrice = product.salePrice ?? product.price;
  const labelBadge = product.salePrice ? "SALE" : product.badge?.toUpperCase() === "NEW" || product.badge === "New" ? "NEW" : product.badge;
  const hoverImage = product.gallery?.find((src) => src !== product.image) ?? product.gallery?.[0] ?? product.image;

  const handleQuickAdd = (event: MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    add({
      productId: product.id,
      name: product.name,
      price: displayPrice,
      image: product.image,
      size: product.sizes[0] ?? "M",
      color: product.colors[0] ?? "Default",
      quantity: 1,
    });
  };

  return (
    <Link to="/product/$slug" params={{ slug: product.slug }} className="product-tile group">
      <div className="product-tile__image-wrap">
        <img src={img(product.image, 700)} onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = productFallback; }} decoding="async" alt={product.name} loading="lazy" className="product-tile__image product-tile__image--primary" />
        {hoverImage !== product.image ? (
          <img src={img(hoverImage, 700)} onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = productFallback; }} decoding="async" alt="" loading="lazy" aria-hidden className="product-tile__image product-tile__image--alt" />
        ) : null}
        {labelBadge ? <span className="product-tile__badge">{labelBadge}</span> : null}
        <button
          type="button"
          className="product-tile__wishlist"
          aria-label={`Save ${product.name}`}
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();
          }}
        >
          <Heart size={16} strokeWidth={1.5} />
        </button>
        <button type="button" className="product-tile__bag" aria-label={`Add ${product.name} to bag`} onClick={handleQuickAdd}>
          <ShoppingBag size={15} strokeWidth={1.5} />
        </button>
      </div>
      <div className="product-tile__meta">
        <div className="product-tile__title">{product.name.toUpperCase()}</div>
        <div className="product-tile__price">{formatPKRDisplay(displayPrice)}</div>
      </div>
    </Link>
  );
}
