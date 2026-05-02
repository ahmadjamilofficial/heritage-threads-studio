import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Truck } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";
import { useCart } from "@/contexts/CartContext";
import { formatPKR } from "@/lib/constants";
import { readCatalogProducts } from "@/lib/catalog-store";
import type { SiteProduct } from "@/lib/site-data";

export const Route = createFileRoute("/product/$slug")({
  head: () => ({ meta: [{ title: "Product | Janjua Tailors" }] }),
  component: ProductDetailPage,
});

function ProductDetailPage() {
  const { slug } = Route.useParams();
  const { add } = useCart();
  const [products, setProducts] = useState<SiteProduct[]>([]);
  const [selectedImage, setSelectedImage] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [customization, setCustomization] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setProducts(readCatalogProducts());
  }, []);

  const product = useMemo(() => products.find((item) => item.slug === slug), [products, slug]);

  useEffect(() => {
    if (!product) return;
    setSelectedImage(product.image);
    setSelectedSize(product.sizes[0] ?? "");
    setSelectedColor(product.colors[0] ?? "");
    setCustomization("");
    setQuantity(1);
  }, [product]);

  if (!product) {
    return (
      <PageShell>
        <section className="mx-auto max-w-[1200px] px-5 py-24 md:px-10">
          <div className="rounded-[2rem] border border-border bg-card p-8 text-stone">This product could not be found.</div>
        </section>
      </PageShell>
    );
  }

  const displayPrice = product.salePrice ?? product.price;
  const gallery = product.gallery?.length ? product.gallery : [product.image];

  return (
    <PageShell>
      <section className="mx-auto grid max-w-[1400px] gap-10 px-5 py-14 md:px-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-4">
          <div className="overflow-hidden rounded-[2.2rem] border border-border bg-card">
            <img src={selectedImage} alt={product.name} className="aspect-[4/5] w-full object-cover" />
          </div>
          <div className="grid grid-cols-4 gap-3">
            {gallery.map((image, index) => (
              <button
                key={`${image}-${index}`}
                type="button"
                onClick={() => setSelectedImage(image)}
                className="overflow-hidden rounded-[1.2rem] border border-border bg-card"
              >
                <img src={image} alt={`${product.name} ${index + 1}`} className="aspect-square w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-[2.4rem] border border-border bg-card p-7 md:p-10">
          <p className="text-[11px] uppercase tracking-[0.24em] text-clay">
            {product.category.replaceAll("-", " ")}
          </p>
          <h1 className="mt-3 text-4xl font-medium tracking-tight text-ink md:text-6xl">{product.name}</h1>
          <p className="mt-5 max-w-[65ch] text-base leading-relaxed text-stone">{product.description}</p>
          <div className="mt-6 flex items-center gap-3">
            <span className="text-2xl font-medium text-ink">{formatPKR(displayPrice)}</span>
            {product.salePrice ? <span className="text-sm text-stone line-through">{formatPKR(product.price)}</span> : null}
          </div>

          <div className="mt-10 grid gap-8">
            <div>
              <label className="mb-3 block text-[11px] uppercase tracking-[0.22em] text-stone">Size</label>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`rounded-full border px-4 py-2 text-sm ${selectedSize === size ? "border-clay bg-clay text-ink" : "border-border bg-parchment text-ink"}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-3 block text-[11px] uppercase tracking-[0.22em] text-stone">Color</label>
              <div className="flex flex-wrap gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    className={`rounded-full border px-4 py-2 text-sm ${selectedColor === color ? "border-clay bg-clay text-ink" : "border-border bg-parchment text-ink"}`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-3 block text-[11px] uppercase tracking-[0.22em] text-stone">Quantity</label>
              <select
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="w-full max-w-[180px] rounded-[1rem] border border-border bg-parchment px-4 py-3 outline-none focus:border-clay"
              >
                {[1, 2, 3, 4, 5].map((value) => (
                  <option key={value} value={value}>
                    {value}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-3 block text-[11px] uppercase tracking-[0.22em] text-stone">
                {product.customizationLabel ?? "Customization notes"}
              </label>
              <textarea
                value={customization}
                onChange={(e) => setCustomization(e.target.value)}
                placeholder="Measurements, collar note, lining preference, event date, trouser break, or any alteration request"
                className="min-h-32 w-full rounded-[1.2rem] border border-border bg-parchment px-4 py-3 outline-none focus:border-clay"
              />
            </div>

            <div className="rounded-[1.5rem] border border-border bg-parchment p-5">
              <div className="flex items-center gap-3 text-ink">
                <Truck size={18} strokeWidth={1.5} />
                <span className="text-sm font-medium">All over Pakistan delivery available</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-stone">
                Orders can be delivered across Pakistan after finishing and quality check. Bespoke and ceremonial pieces are confirmed before dispatch.
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                add({
                  productId: product.id,
                  name: product.name,
                  price: displayPrice,
                  image: product.image,
                  size: selectedSize,
                  color: selectedColor,
                  customization,
                  quantity,
                })
              }
              className="inline-flex items-center justify-center gap-3 rounded-full bg-ink px-8 py-4 text-[11px] uppercase tracking-[0.24em] text-ivory btn-press hover:bg-clay hover:text-ink"
            >
              Add to bag <ArrowRight size={14} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
