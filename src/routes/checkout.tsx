import { img } from "@/lib/img";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { PageShell } from "@/components/site/PageShell";
import { useCart } from "@/contexts/CartContext";
import { isPrivilegedAdminEmail, useAuth } from "@/contexts/AuthContext";
import { formatPKR } from "@/lib/constants";
import { formatMeasurementSummary, readStoredMeasurements } from "@/lib/measurements";
import { buildRobotsContent } from "@/lib/seo";
import {
  appendStoredOrder,
  buildOrderNumber,
  clearRememberedCustomer,
  readStoredCustomerProfile,
  rememberCustomerInBrowser,
} from "@/lib/order-store";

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
  const { items, subtotal, clear } = useCart();
  const { user, isAdmin, loading: authLoading } = useAuth();
  const effectiveAdmin = isAdmin || isPrivilegedAdminEmail(user?.email);
  const nav = useNavigate();
  const shipping = items.length ? 450 : 0;
  const total = subtotal + shipping;
  const [submitting, setSubmitting] = useState(false);
  const [rememberInBrowser, setRememberInBrowser] = useState(true);
  const [measurementSummary, setMeasurementSummary] = useState("No saved measurements yet.");
  const [form, setForm] = useState({
    customerName: "",
    customerEmail: user?.email ?? "",
    customerPhone: "",
    shippingAddress: "",
    city: "",
    notes: "",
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
    }));
    setMeasurementSummary(formatMeasurementSummary(savedMeasurements));
  }, [user?.email]);

  const disabled = useMemo(
    () => !items.length || !form.customerName || !form.customerEmail || !form.customerPhone || !form.shippingAddress,
    [form, items.length],
  );

  const placeOrder = async (event: React.FormEvent) => {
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
    const orderNumber = buildOrderNumber();
    const browserAccessKey = rememberInBrowser
      ? rememberCustomerInBrowser({
          customerName: form.customerName,
          customerEmail: form.customerEmail,
          customerPhone: form.customerPhone,
          shippingAddress: form.shippingAddress,
          city: form.city,
        })
      : "";

    if (!rememberInBrowser) {
      clearRememberedCustomer();
    }

    appendStoredOrder({
      id: crypto.randomUUID(),
      orderNumber,
      customerName: form.customerName,
      customerEmail: form.customerEmail,
      customerPhone: form.customerPhone,
      shippingAddress: form.shippingAddress,
      city: form.city,
      notes: form.notes,
      subtotal,
      shipping,
      total,
      browserAccessKey: browserAccessKey || undefined,
      orderType: "standard",
      measurementProfile: readStoredMeasurements() ?? undefined,
      phase: "placed",
      createdAt: new Date().toISOString(),
      items: items.map((item) => ({
        id: item.id,
        productId: item.productId,
        productName: item.name,
        quantity: item.quantity,
        unitPrice: item.price,
        size: item.size,
        color: item.color,
        shade: item.shade,
        image: item.image,
        customization: item.customization,
      })),
    });

    clear();
    setSubmitting(false);
    setForm((current) => ({ ...current, notes: "" }));
    toast.success(`Order ${orderNumber} placed`);
    window.location.assign(
      `/order/${encodeURIComponent(orderNumber)}${browserAccessKey ? `?key=${encodeURIComponent(browserAccessKey)}` : ""}`,
    );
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
          <p className="mt-1 text-[13px] text-[#666]">Delivery anywhere in Pakistan and overseas. Your details stay private.</p>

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
                    <input defaultValue="Pakistan" className={inputCls} />
                  </Field>
                  <Field label="Order notes (optional)" className="md:col-span-2">
                    <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Fit, finish, monogram or delivery instructions" className={`${inputCls} min-h-20`} />
                  </Field>
                </div>
              </section>

              <label className="flex items-start gap-3 border border-[#e5e5e5] bg-[#fafafa] px-4 py-3 text-[13px] text-[#555]">
                <input type="checkbox" checked={rememberInBrowser} onChange={(e) => setRememberInBrowser(e.target.checked)} className="mt-1 size-4 accent-[#1a1a1a]" />
                <span>
                  <span className="mb-0.5 block text-[10px] font-bold uppercase tracking-[0.2em] text-[#1a1a1a]">Remember this browser</span>
                  Save details locally so tracking and repeat orders stay attached to this device.
                </span>
              </label>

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
                {submitting ? "Placing order..." : "Place order"}
              </button>
              <p className="mt-3 text-center text-[11px] text-[#888]">Cash on delivery and bank transfer supported.</p>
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

