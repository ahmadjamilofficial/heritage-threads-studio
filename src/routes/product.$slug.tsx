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
  const [customSize, setCustomSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [customColor, setCustomColor] = useState("");
  const [shade, setShade] = useState("");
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
    setCustomSize("");
    setSelectedColor(product.colors[0] ?? "");
    setCustomColor("");
    setShade("");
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
  const finalSize = customSize.trim() || selectedSize;
  const finalColor = customColor.trim() || selectedColor;

  return (
    <PageShell>
      <section className="mx-auto grid max-w-[1240px] gap-10 px-5 py-10 md:px-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="space-y-4">
          <div className="overflow-hidden border border-[#ddd6cc] bg-[#f4efe8]">
            <img src={selectedImage} alt={product.name} className="aspect-[4/5] w-full object-cover" />
          </div>
          <div className="grid grid-cols-4 gap-3">
            {gallery.map((image, index) => (
              <button
                key={`${image}-${index}`}
                type="button"
                onClick={() => setSelectedImage(image)}
                className="overflow-hidden border border-[#ddd6cc] bg-white"
              >
                <img src={image} alt={`${product.name} ${index + 1}`} className="aspect-square w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div className="border border-[#ddd6cc] bg-white p-6 md:p-10">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#9c7c48]">{product.category.replaceAll("-", " ")}</p>
          <h1 className="mt-3 font-display text-4xl font-semibold uppercase tracking-[0.04em] text-[#1f1d1a] md:text-5xl">{product.name}</h1>
          <p className="mt-4 max-w-[60ch] text-sm leading-7 text-[#5b5853]">{product.description}</p>
          <div className="mt-6 flex items-center gap-3">
            <span className="text-2xl font-bold text-[#1f1d1a]">{formatPKR(displayPrice)}</span>
            {product.salePrice ? <span className="text-sm text-[#9b958c] line-through">{formatPKR(product.price)}</span> : null}
          </div>

          <div className="mt-10 grid gap-7">
            <div>
              <label className="mb-3 block text-[10px] font-bold uppercase tracking-[0.18em] text-[#5d594f]">Standard sizes</label>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`border px-4 py-2 text-sm ${selectedSize === size ? "border-[#1f1d1a] bg-[#1f1d1a] text-white" : "border-[#d8d1c8] bg-white text-[#1f1d1a]"}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
              <input
                value={customSize}
                onChange={(e) => setCustomSize(e.target.value)}
                placeholder="Or type any custom size or measurement set"
                className="mt-3 w-full border border-[#d8d1c8] bg-[#faf8f4] px-4 py-3 text-sm outline-none focus:border-[#9c7c48]"
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="mb-3 block text-[10px] font-bold uppercase tracking-[0.18em] text-[#5d594f]">Base color</label>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setSelectedColor(color)}
                      className={`border px-4 py-2 text-sm ${selectedColor === color ? "border-[#1f1d1a] bg-[#1f1d1a] text-white" : "border-[#d8d1c8] bg-white text-[#1f1d1a]"}`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
                <input
                  value={customColor}
                  onChange={(e) => setCustomColor(e.target.value)}
                  placeholder="Or type any color"
                  className="mt-3 w-full border border-[#d8d1c8] bg-[#faf8f4] px-4 py-3 text-sm outline-none focus:border-[#9c7c48]"
                />
              </div>
              <div>
                <label className="mb-3 block text-[10px] font-bold uppercase tracking-[0.18em] text-[#5d594f]">Shade or tone</label>
                <input
                  value={shade}
                  onChange={(e) => setShade(e.target.value)}
                  placeholder="Light beige, deep navy, warm ivory, etc."
                  className="w-full border border-[#d8d1c8] bg-[#faf8f4] px-4 py-3 text-sm outline-none focus:border-[#9c7c48]"
                />
              </div>
            </div>

            <div>
              <label className="mb-3 block text-[10px] font-bold uppercase tracking-[0.18em] text-[#5d594f]">Quantity</label>
              <input
                type="number"
                min={1}
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                className="w-full max-w-[180px] border border-[#d8d1c8] bg-[#faf8f4] px-4 py-3 text-sm outline-none focus:border-[#9c7c48]"
              />
            </div>

            <div>
              <label className="mb-3 block text-[10px] font-bold uppercase tracking-[0.18em] text-[#5d594f]">
                {product.customizationLabel ?? "Customization notes"}
              </label>
              <textarea
                value={customization}
                onChange={(e) => setCustomization(e.target.value)}
                placeholder="Collar, cuff, sleeve, fit note, event date, lining, embroidery, monogram, or any stitching modification"
                className="min-h-32 w-full border border-[#d8d1c8] bg-[#faf8f4] px-4 py-3 text-sm outline-none focus:border-[#9c7c48]"
              />
            </div>

            <div className="border border-[#ddd6cc] bg-[#faf8f4] p-5">
              <div className="flex items-center gap-3 text-[#1f1d1a]">
                <Truck size={18} strokeWidth={1.5} />
                <span className="text-sm font-semibold uppercase tracking-[0.08em]">All over Pakistan delivery available</span>
              </div>
              <p className="mt-2 text-sm leading-7 text-[#5b5853]">
                Clients can request any color, any shade, and any size. Order notes travel through cart, checkout, and admin order review.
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
                  size: finalSize,
                  color: finalColor,
                  shade: shade.trim(),
                  customization,
                  quantity,
                })
              }
              className="inline-flex items-center justify-center gap-3 bg-[#1f1d1a] px-8 py-4 text-[11px] font-bold uppercase tracking-[0.22em] text-white btn-press hover:bg-[#9c7c48]"
            >
              Add to bag <ArrowRight size={14} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
