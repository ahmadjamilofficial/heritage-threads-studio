import { img } from "@/lib/img";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { PageShell } from "@/components/site/PageShell";
import { useCart } from "@/contexts/CartContext";
import { isPrivilegedAdminEmail, useAuth } from "@/contexts/AuthContext";
import { formatPKR } from "@/lib/constants";
import { formatMeasurementSummary, readStoredMeasurements } from "@/lib/measurements";
import { readCatalogProducts } from "@/lib/catalog-store";
import { STORE_CONTACT } from "@/lib/store-contact";
import { buildRobotsContent } from "@/lib/seo";
import { readStoredCustomerProfile } from "@/lib/order-store";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout | Janjua Tailors" },
      { name: "robots", content: buildRobotsContent(false) },
    ],
  }),
  component: CheckoutPage,
});

function CheckoutPage() {
  const { items, subtotal } = useCart();
  const { user, isAdmin, loading: authLoading } = useAuth();
  const effectiveAdmin = isAdmin || isPrivilegedAdminEmail(user?.email);
  const nav = useNavigate();
  const shipping = items.length ? 450 : 0;
  const total = subtotal + shipping;
  const [submitting, setSubmitting] = useState(false);
  const [measurementSummary, setMeasurementSummary] = useState("No saved measurements yet.");
  const [form, setForm] = useState({
    customerName: "",
    customerEmail: user?.email ?? "",
    customerPhone: "",
    shippingAddress: "",
    city: "",
    notes: "",
    country: "Pakistan",
  });

  useEffect(() => {
    if (!authLoading && effectiveAdmin) nav({ to: "/admin" });
  }, [authLoading, effectiveAdmin, nav]);

  useEffect(() => {
    const profile = readStoredCustomerProfile();
    const savedMeasurements = readStoredMeasurements();
    setForm((current) => ({
      customerName: current.customerName || profile?.customerName || "",
      customerEmail: current.customerEmail || user?.email || profile?.customerEmail || "",
      customerPhone: current.customerPhone || profile?.customerPhone || "",
      shippingAddress: current.shippingAddress || profile?.shippingAddress || "",
      city: profile?.city || current.city || "",
      notes: current.notes,
      country: current.country || "Pakistan",
    }));
    setMeasurementSummary(formatMeasurementSummary(savedMeasurements));
  }, [user?.email]);

  const disabled = useMemo(
    () => !items.length || !form.customerName.trim() || !form.customerPhone.trim() || !form.shippingAddress.trim(),
    [form, items.length],
  );

  const placeOrder = (event: React.FormEvent) => {
    event.preventDefault();
    if (effectiveAdmin) {
      toast.error("Admin accounts cannot place storefront orders.");
      nav({ to: "/admin" });
      return;
    }
    if (!items.length) {
      toast.error("Your cart is empty.");
      return;
    }

    setSubmitting(true);

    const catalog = readCatalogProducts();
    const lines = items.map((item, index) => {
      const product = catalog.find((entry) => entry.id === item.productId);
      const productUrl = product?.slug
        ? window.location.origin + "/product/" + encodeURIComponent(product.slug)
        : window.location.origin + "/shop";
      return [
        (index + 1) + ". " + item.name,
        "Product link: " + productUrl,
        "Unit price: " + formatPKR(item.price),
        "Quantity: " + item.quantity,
        "Dress / selected options: Size " + (item.size || "Not specified") + "; Colour " + (item.color || "Not specified") + "; Shade " + (item.shade || "Not specified"),
        "Custom stitching / notes: " + (item.customization?.trim() || "None"),
        "Line total: " + formatPKR(item.price * item.quantity),
      ].join("\n");
    });

    const message = [
      "Assalam-o-Alaikum Janjua Tailors. I would like to enquire about placing this order.",
      "",
      "CUSTOMER DETAILS",
      "Name: " + form.customerName.trim(),
      "Phone: " + form.customerPhone.trim(),
      "Email: " + (form.customerEmail.trim() || "Not provided"),
      "",
      "ORDER ITEMS",
      ...lines,
      "",
      "DELIVERY DETAILS",
      "Address: " + form.shippingAddress.trim(),
      "City: " + (form.city.trim() || "Not provided"),
      "Country: " + (form.country.trim() || "Pakistan"),
      "Order notes: " + (form.notes.trim() || "None"),
      "",
      "Subtotal: " + formatPKR(subtotal),
      "Estimated shipping: " + formatPKR(shipping),
      "Estimated total: " + formatPKR(total),
      "",
      "Please confirm availability, final pricing, measurements, and delivery arrangements.",
    ].join("\n");

    const phone = STORE_CONTACT.phone.replace(/\D/g, "");
    window.location.assign("https://wa.me/" + phone + "?text=" + encodeURIComponent(message));
  };

  if (!authLoading && effectiveAdmin) return null;

  return (
    <PageShell>
      <section className="bg-white">
        <div className="mx-auto max-w-[1280px] px-4 pb-16 pt-10 md:px-8">
          <nav className="mb-6 text-[11px] uppercase tracking-[0.18em] text-[#888]">
            <a href="/cart" className="hover:text-[#1a1a1a]">Cart</a>
            <span className="px-2">/</span>
            <span className="text-[#1a1a1a]">Checkout</span>
          </nav>

          <h1 className="text-[26px] font-semibold tracking-tight text-[#1a1a1a] md:text-[32px]">Checkout</h1>
          <p className="mt-1 text-[13px] text-[#666]">Review your selected garments and delivery details, then continue to WhatsApp to send your enquiry.</p>

          <form onSubmit={placeOrder} className="mt-8 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-8">
              <section>
                <h2 className="mb-4 text-[11px] font-bold uppercase tracking-[0.2em] text-[#1a1a1a]">Contact</h2>
                <div className="grid gap-4 md:grid-cols-2">
                  <Field label="Full name">
                    <input value={form.customerName} onChange={(e) => setForm({ ...form, customerName: e.target.value })} className={inputCls} />
                  </Field>
                  <Field label="Phone">
                    <input value={form.customerPhone} onChange={(e) => setForm({ ...form, customerPhone: e.target.value })} className={inputCls} />
                  </Field>
                  <Field label="Email" className="md:col-span-2">
                    <input type="email" value={form.customerEmail} onChange={(e) => setForm({ ...form, customerEmail: e.target.value })} className={inputCls} />
                  </Field>
                </div>
              </section>

              <section>
                <h2 className="mb-4 text-[11px] font-bold uppercase tracking-[0.2em] text-[#1a1a1a]">Shipping address</h2>
                <div className="grid gap-4 md:grid-cols-2">
                  <Field label="Address" className="md:col-span-2">
                    <textarea value={form.shippingAddress} onChange={(e) => setForm({ ...form, shippingAddress: e.target.value })} className={`${inputCls} min-h-24`} />
                  </Field>
                  <Field label="City">
                    <input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder="Lahore, Karachi, Gujranwala, Dubai…" className={inputCls} />
                  </Field>
                  <Field label="Country">
                    <input value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} className={inputCls} />
                  </Field>
                  <Field label="Order notes (optional)" className="md:col-span-2">
                    <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Fit, finish, monogram or delivery instructions" className={`${inputCls} min-h-20`} />
                  </Field>
                </div>
              </section>

              <div className="border border-[#e5e5e5] bg-[#fafafa] px-4 py-3 text-[13px] text-[#555]">Your order details will be pre-filled in WhatsApp. Review the message and press Send to contact Janjua Tailors.</div>

              <div className="border border-[#e5e5e5] bg-white px-4 py-3 text-[13px] text-[#555]">
                <div className="mb-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#1a1a1a]">Saved measurements</div>
                <div>{measurementSummary}</div>
                <a href="/measurements" className="mt-2 inline-flex text-[10px] font-bold uppercase tracking-[0.18em] text-[#1a1a1a] underline underline-offset-4">Review measurements</a>
              </div>
            </div>

            <aside className="h-fit border border-[#e5e5e5] bg-[#fafafa] p-5 lg:sticky lg:top-24">
              <h2 className="mb-4 text-[11px] font-bold uppercase tracking-[0.2em] text-[#1a1a1a]">Order summary</h2>
              <div className="space-y-3">
                {items.map((item) => (
                  <div key={item.id} className="flex items-start gap-3 border-b border-[#ececec] pb-3">
                    {item.image ? <img src={img(item.image, 200)} alt={item.name} className="size-16 object-cover" /> : null}
                    <div className="flex-1 text-[13px] text-[#1a1a1a]">
                      <div className="font-medium">{item.name}</div>
                      <div className="text-[12px] text-[#888]">Qty {item.quantity}{item.size ? ` · ${item.size}` : ""}{item.color ? ` · ${item.color}` : ""}</div>
                    </div>
                    <div className="text-[13px] font-medium text-[#1a1a1a]">{formatPKR(item.price * item.quantity)}</div>
                  </div>
                ))}
              </div>
              <div className="mt-4 space-y-2 text-[13px] text-[#555]">
                <div className="flex justify-between"><span>Subtotal</span><span>{formatPKR(subtotal)}</span></div>
                <div className="flex justify-between"><span>Shipping</span><span>{formatPKR(shipping)}</span></div>
              </div>
              <div className="mt-3 flex items-baseline justify-between border-t border-[#d8d8d8] pt-3 text-[15px] font-semibold text-[#1a1a1a]">
                <span>Total</span><span>{formatPKR(total)}</span>
              </div>
              <button
                type="submit"
                disabled={disabled || submitting}
                className="mt-5 w-full bg-[#1a1a1a] py-4 text-[11px] font-bold uppercase tracking-[0.24em] text-white transition hover:bg-[#000] disabled:opacity-50"
              >
                {submitting ? "Opening WhatsApp..." : "Continue to WhatsApp"}
              </button>
              <p className="mt-3 text-center text-[11px] text-[#888]">WhatsApp opens with your selected products, dress details, and delivery address pre-filled.</p>
            </aside>
          </form>
        </div>
      </section>
    </PageShell>
  );
}

const inputCls = "w-full border border-[#d9d9d9] bg-white px-4 py-3 text-[14px] text-[#1a1a1a] outline-none transition focus:border-[#1a1a1a]";

function Field({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <label className={className}>
      <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.2em] text-[#888]">{label}</span>
      {children}
    </label>
  );
}

