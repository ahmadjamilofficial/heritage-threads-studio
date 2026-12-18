import { img } from "@/lib/img";
import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState, type ReactNode } from "react";
import { PageShell } from "@/components/site/PageShell";
import { useCart } from "@/contexts/CartContext";
import { formatPKR } from "@/lib/constants";
import { formatMeasurementSummary, readStoredMeasurements } from "@/lib/measurements";
import { readCatalogProducts } from "@/lib/catalog-store";
import { STORE_CONTACT } from "@/lib/store-contact";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "Checkout | Janjua Tailors" }, { name: "robots", content: "noindex,nofollow" }] }),
  component: CheckoutPage,
});

function CheckoutPage() {
  const { items, subtotal } = useCart();
  const shipping = items.length ? 450 : 0;
  const total = subtotal + shipping;
  const [form, setForm] = useState({ name: "", phone: "", address: "", city: "", country: "Pakistan", notes: "" });
  const [error, setError] = useState("");
  const measurements = readStoredMeasurements();
  const measurementSummary = formatMeasurementSummary(measurements);
  const disabled = useMemo(() => !items.length || !form.name.trim() || !form.phone.trim() || !form.address.trim() || !form.city.trim(), [items.length, form]);

  const placeOrder = (event: React.FormEvent) => {
    event.preventDefault();
    if (disabled) {
      setError("Please complete your name, phone number and delivery address.");
      return;
    }
    const catalog = readCatalogProducts();
    const lines = items.map((item, index) => {
      const product = catalog.find((entry) => entry.id === item.productId);
      const productUrl = product?.slug ? `${window.location.origin}/product/${encodeURIComponent(product.slug)}` : "Product page link unavailable";
      return [
        `${index + 1}. ${item.name}`,
        `Product URL: ${productUrl}`,
        `Quantity: ${item.quantity}`,
        `Unit price: ${formatPKR(item.price)}`,
        `Size: ${item.size || "Not specified"}`,
        `Colour: ${item.color || "Not specified"}`,
        `Shade: ${item.shade || "Not specified"}`,
        `Measurements: ${item.customization || "See saved measurements below"}`,
      ].join("\\n");
    });
    const message = [
      "*JANJUA TAILORS*",
      "_Order enquiry & placement_",
      "━━━━━━━━━━━━━━━━━━━━",
      "",
      "*01  ORDER DETAILS*",
      "",
      ...lines.flatMap((line) => [line, ""]),
      "━━━━━━━━━━━━━━━━━━━━",
      "*02  CUSTOMER DETAILS*",
      `Name       : ${form.name.trim()}`,
      `Phone      : ${form.phone.trim()}`,
      "",
      "*03  DELIVERY ADDRESS*",
      `Address    : ${form.address.trim()}`,
      `City       : ${form.city.trim()}`,
      `Country    : ${form.country.trim() || "Not specified"}`,
      "",
      "*04  MEASUREMENTS & NOTES*",
      `Saved measurements : ${measurementSummary || "Not provided"}`,
      `Additional notes   : ${form.notes.trim() || "None"}`,
      "",
      "━━━━━━━━━━━━━━━━━━━━",
      "*05  PRICE SUMMARY*",
      `Subtotal   : ${formatPKR(subtotal)}`,
      `Shipping   : ${formatPKR(shipping)}`,
      `*Estimated total : ${formatPKR(total)}*`,
      "",
      "━━━━━━━━━━━━━━━━━━━━",
      "Kindly review this order and confirm product availability, final pricing and delivery arrangements.",
      "",
      "Thank you.",
      "*Janjua Tailors*",
    ].join("\\n");
    const number = STORE_CONTACT.phone.replace(/\D/g, "");
    window.location.assign(`https://wa.me/${number}?text=${encodeURIComponent(message)}`);
  };

  return (
    <PageShell>
      <section className="bg-white">
        <div className="mx-auto max-w-[1280px] px-4 pb-16 pt-10 md:px-8">
          <nav className="mb-6 text-[11px] uppercase tracking-[0.18em] text-[#888]">
            <a href="/cart" className="hover:text-[#1a1a1a]">Cart</a><span className="px-2">/</span><span className="text-[#1a1a1a]">Checkout</span>
          </nav>
          <div className="max-w-2xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9b410f]">Personal order</p>
            <h1 className="mt-2 text-[30px] font-semibold tracking-tight text-[#1a1a1a] md:text-[38px]">Complete your order</h1>
            <p className="mt-2 text-[13px] leading-6 text-[#666]">Review your selection and delivery details. Your order will open in WhatsApp as a prepared message for you to review and send.</p>
          </div>
          <form onSubmit={placeOrder} className="mt-9 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="space-y-7">
              <section className="border border-[#e8e5e1] p-5 md:p-6">
                <h2 className="mb-5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#1a1a1a]">Contact details</h2>
                <div className="grid gap-4 md:grid-cols-2">
                  <Field label="Full name *"><input required autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputCls} placeholder="Your name" /></Field>
                  <Field label="Phone number *"><input required type="tel" autoComplete="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={inputCls} placeholder="+92 3XX XXXXXXX" /></Field>
                </div>
              </section>
              <section className="border border-[#e8e5e1] p-5 md:p-6">
                <h2 className="mb-5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#1a1a1a]">Delivery address</h2>
                <div className="grid gap-4">
                  <Field label="Street address *"><textarea required autoComplete="street-address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className={`${inputCls} min-h-24`} placeholder="House number, street, area and nearby landmark" /></Field>
                  <div className="grid gap-4 md:grid-cols-2">
                    <Field label="City *"><input required autoComplete="address-level2" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className={inputCls} placeholder="City" /></Field>
                    <Field label="Country"><input autoComplete="country-name" value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} className={inputCls} /></Field>
                  </div>
                  <Field label="Additional instructions"><textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className={`${inputCls} min-h-20`} placeholder="Landmark, preferred delivery time or tailoring notes" /></Field>
                </div>
              </section>
              <section className="border border-[#e8e5e1] bg-[#faf9f7] p-5">
                <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#1a1a1a]">Saved measurements</h2>
                <p className="mt-2 text-[13px] leading-6 text-[#666]">{measurementSummary || "No saved measurements. You can include measurements in the additional instructions."}</p>
                <a href="/measurements" className="mt-3 inline-flex text-[10px] font-bold uppercase tracking-[0.16em] text-[#1a1a1a] underline underline-offset-4">Review measurements</a>
              </section>
              {error ? <p role="alert" className="text-sm text-red-700">{error}</p> : null}
            </div>
            <aside className="h-fit border border-[#e5e5e5] bg-[#faf9f7] p-5 lg:sticky lg:top-24">
              <h2 className="mb-5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#1a1a1a]">Order summary</h2>
              {items.length ? <div className="space-y-4">{items.map((item) => (
                <div key={item.id} className="flex gap-3 border-b border-[#e8e5e1] pb-4">
                  {item.image ? <img src={img(item.image, 200)} alt={item.name} className="size-[72px] object-cover" /> : null}
                  <div className="min-w-0 flex-1 text-[13px]">
                    <div className="font-medium text-[#1a1a1a]">{item.name}</div>
                    <div className="mt-1 text-[11px] leading-5 text-[#888]">Qty {item.quantity} · {[item.size, item.color, item.shade].filter(Boolean).join(" · ") || "Options to confirm"}</div>
                    {item.customization ? <div className="mt-1 text-[11px] text-[#777]">{item.customization}</div> : null}
                  </div>
                  <div className="text-[12px] font-medium text-[#1a1a1a]">{formatPKR(item.price * item.quantity)}</div>
                </div>
              ))}</div> : <p className="text-sm text-[#777]">Your bag is empty.</p>}
              <div className="mt-5 space-y-3 text-[13px] text-[#555]">
                <div className="flex justify-between"><span>Subtotal</span><span>{formatPKR(subtotal)}</span></div>
                <div className="flex justify-between"><span>Shipping</span><span>{formatPKR(shipping)}</span></div>
                <div className="flex justify-between border-t border-[#ddd] pt-4 text-[15px] font-semibold text-[#1a1a1a]"><span>Total</span><span>{formatPKR(total)}</span></div>
              </div>
              <button type="submit" disabled={disabled} className="mt-6 flex w-full items-center justify-center gap-3 bg-[#171717] px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#9b410f] disabled:cursor-not-allowed disabled:opacity-40">
                Continue to WhatsApp <span aria-hidden>→</span>
              </button>
              <p className="mt-3 text-center text-[11px] leading-5 text-[#888]">WhatsApp opens with your order details filled in. Review them and press Send to place your order.</p>
            </aside>
          </form>
        </div>
      </section>
    </PageShell>
  );
}

const inputCls = "w-full border border-[#d9d5cf] bg-white px-4 py-3 text-[14px] text-[#1a1a1a] outline-none transition focus:border-[#9b410f]";
function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="block"><span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.18em] text-[#888]">{label}</span>{children}</label>;
}
