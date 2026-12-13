import { img } from "@/lib/img";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Truck } from "lucide-react";
import { SizeChart } from "@/components/commerce/SizeChart";
import { ImageZoom } from "@/components/commerce/ImageZoom";
import { PageShell } from "@/components/site/PageShell";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useCart } from "@/contexts/CartContext";
import { formatPKR } from "@/lib/constants";
import { STORE_CONTACT } from "@/lib/store-contact";
import { readCatalogProducts } from "@/lib/catalog-store";
import { buildCanonicalLink, buildSeoMeta, humanizeSlug } from "@/lib/seo";
import type { SiteProduct } from "@/lib/site-data";

export const Route = createFileRoute("/product/$slug")({
  head: ({ params }) => ({
    meta: buildSeoMeta({
      title: `${humanizeSlug(params.slug)} | Suits and Tailoring`,
      description: `View ${humanizeSlug(params.slug)} from Janjua Tailors in Gujranwala with custom size, color, and tailoring options.`,
      path: `/product/${params.slug}`,
    }),
    links: [...(buildCanonicalLink(`/product/${params.slug}`) ? [buildCanonicalLink(`/product/${params.slug}`)!] : [])],
  }),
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
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [orderError, setOrderError] = useState("");
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  useEffect(() => {
    setProducts(readCatalogProducts().filter((product) => product.status !== "Draft" && product.status !== "Scheduled"));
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
    setDeliveryAddress("");
    setOrderError("");
  }, [product]);

  if (!product) {
    return (
      <PageShell>
        <section className="store-container py-24">
          <div className="border border-[#e5e5e5] bg-[#fafafa] p-8 text-[#555555]">This product could not be found.</div>
        </section>
      </PageShell>
    );
  }

  const displayPrice = product.salePrice ?? product.price;
  const gallery = product.gallery?.length ? product.gallery : [product.image];
  const finalSize = customSize.trim() || selectedSize;
  const finalColor = customColor.trim() || selectedColor;

  const handleWhatsAppOrder = () => {
    const address = deliveryAddress.trim();
    if (!address) {
      setOrderError("Please enter your complete delivery address before continuing.");
      return;
    }

    const productUrl = typeof window !== "undefined" ? window.location.href : "https://janjuatailors.com/product/" + product.slug;
    const message = [
      "Assalam-o-Alaikum Janjua Tailors, I would like to place an order.",
      "",
      "Product: " + product.name,
      "Description: " + product.description,
      "Price shown: " + formatPKR(displayPrice),
      "Product link: " + productUrl,
      "",
      "Size: " + (finalSize || "Not specified"),
      "Colour: " + (finalColor || "Not specified"),
      "Shade / tone: " + (shade.trim() || "Not specified"),
      "Quantity: " + quantity,
      "Specifications / notes: " + (customization.trim() || "None"),
      "",
      "Delivery address: " + address,
      "",
      "Please confirm availability, final price, and delivery details."
    ].join("\\n");

    const phone = STORE_CONTACT.phone.replace(/\\D/g, "");
    window.location.assign("https://wa.me/" + phone + "?text=" + encodeURIComponent(message));
  };

  return (
    <PageShell>
      <section className="store-container grid gap-8 py-8 md:py-10 lg:grid-cols-2 lg:gap-12">
        <div className="space-y-3">
          <ImageZoom src={selectedImage} alt={product.name} />

          {gallery.length > 1 ? (
            <div className="grid grid-cols-4 gap-2">
              {gallery.map((image, index) => (
                <button
                  key={`${image}-${index}`}
                  type="button"
                  onClick={() => setSelectedImage(image)}
                  className={`overflow-hidden border-2 bg-white transition ${selectedImage === image ? "border-[#1a1a1a]" : "border-transparent"}`}
                >
                  <img src={img(image, 300)} loading="lazy" alt={`${product.name} ${index + 1}`} className="aspect-square w-full object-cover" />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div className="lg:pt-4">
          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-brand">{product.category.replaceAll("-", " ")}</p>
          <h1 className="mt-2 text-[26px] font-semibold leading-tight tracking-tight text-[#1a1a1a] md:text-[32px]">{product.name}</h1>
          <p className="mt-1 text-[13px] text-[#888888]">{product.fabric}</p>
          <div className="mt-5 flex items-baseline gap-3 border-b border-[#e5e5e5] pb-5">
            <span className="text-[22px] font-bold text-[#1a1a1a]">{formatPKR(displayPrice)}</span>
            {product.salePrice ? <span className="text-[14px] text-[#888888] line-through">{formatPKR(product.price)}</span> : null}
          </div>
          <p className="mt-5 max-w-[60ch] text-[13px] leading-[1.7] text-[#555555]">{product.description}</p>

          <div className="mt-10 grid gap-7">
            <div>
              <div className="mb-3 flex items-center justify-between gap-3">
                <label className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#5d594f]">Standard sizes</label>
                <Dialog open={sizeGuideOpen} onOpenChange={setSizeGuideOpen}>
                  <DialogTrigger asChild>
                    <button
                      type="button"
                      className="text-[10px] font-bold uppercase tracking-[0.14em] text-brand underline underline-offset-4 transition hover:text-[#1a1a1a]"
                    >
                      Size Guide
                    </button>
                  </DialogTrigger>
                  <DialogContent className="fixed inset-x-0 bottom-0 top-auto z-50 grid max-h-[min(92dvh,100%)] w-full max-w-none translate-x-0 translate-y-0 gap-0 overflow-hidden rounded-none border-[#e5e5e5] bg-white p-0 sm:inset-auto sm:left-1/2 sm:top-1/2 sm:max-h-[88vh] sm:max-w-[min(920px,calc(100vw-32px))] sm:-translate-x-1/2 sm:-translate-y-1/2">
                    <DialogHeader className="shrink-0 border-b border-[#e5e5e5] px-4 py-3 sm:px-5">
                      <DialogTitle className="text-xl font-semibold text-[#1a1a1a]">Size Guide</DialogTitle>
                    </DialogHeader>
                    <div className="max-h-[calc(92dvh-56px)] overflow-y-auto px-3 py-4 sm:max-h-[calc(88vh-56px)] sm:px-5 sm:py-5">
                      <SizeChart defaultCategory={product.category} compact />
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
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
                className="mt-3 w-full border border-[#d9d9d9] bg-white px-4 py-3 text-sm outline-none focus:border-brand"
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
                  className="mt-3 w-full border border-[#d9d9d9] bg-white px-4 py-3 text-sm outline-none focus:border-brand"
                />
              </div>
              <div>
                <label className="mb-3 block text-[10px] font-bold uppercase tracking-[0.18em] text-[#5d594f]">Shade or tone</label>
                <input
                  value={shade}
                  onChange={(e) => setShade(e.target.value)}
                  placeholder="Light beige, deep navy, warm ivory, etc."
                  className="w-full border border-[#d9d9d9] bg-white px-4 py-3 text-sm outline-none focus:border-brand"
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
                className="w-full max-w-[180px] border border-[#d9d9d9] bg-white px-4 py-3 text-sm outline-none focus:border-brand"
              />
            </div>

            <div>
              <label htmlFor="delivery-address" className="mb-3 block text-[10px] font-bold uppercase tracking-[0.18em] text-[#5d594f]">
                Complete delivery address *
              </label>
              <textarea
                id="delivery-address"
                required
                value={deliveryAddress}
                onChange={(e) => {
                  setDeliveryAddress(e.target.value);
                  if (orderError) setOrderError("");
                }}
                aria-invalid={Boolean(orderError)}
                placeholder="House / street, area, city, and any delivery instructions"
                className="min-h-24 w-full border border-[#d9d9d9] bg-white px-4 py-3 text-sm outline-none focus:border-brand"
              />
              {orderError ? <p role="alert" className="mt-2 text-xs text-red-700">{orderError}</p> : null}
            </div>

            <div>
              <label className="mb-3 block text-[10px] font-bold uppercase tracking-[0.18em] text-[#5d594f]">
                {product.customizationLabel ?? "Customization notes"}
              </label>
              <textarea
                value={customization}
                onChange={(e) => setCustomization(e.target.value)}
                placeholder="Collar, cuff, sleeve, fit note, event date, lining, embroidery, monogram, or any stitching modification"
                className="min-h-32 w-full border border-[#d9d9d9] bg-white px-4 py-3 text-sm outline-none focus:border-brand"
              />
            </div>

            <div className="border border-[#ececec] bg-white p-5">
              <div className="flex items-center gap-3 text-[#1f1d1a]">
                <Truck size={18} strokeWidth={1.5} />
                <span className="text-sm font-semibold uppercase tracking-[0.08em]">All over Pakistan delivery available</span>
              </div>
              <p className="mt-2 text-sm leading-7 text-[#5b5853]">
                Add your delivery address below. Your selected size, colour, specifications, product description, and address will be included in a ready-to-send WhatsApp order.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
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
                className="btn-store-primary gap-3 py-3.5"
              >
                Add to bag <ArrowRight size={14} strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={handleWhatsAppOrder}
                className="inline-flex items-center justify-center gap-2 py-3.5 text-[11px] font-bold uppercase tracking-[0.2em] text-white transition hover:opacity-90"
                style={{ backgroundColor: "#25D366" }}
              >
                Order via WhatsApp
              </button>
              <a
                href={`/tailor-your-own?garment=${encodeURIComponent(product.name)}`}
                className="btn-store-outline py-3.5"
              >
                Tailor your own
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
