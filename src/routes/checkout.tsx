import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { PageHero, PageShell, SectionCard } from "@/components/site/PageShell";
import { useCart } from "@/contexts/CartContext";
import { isPrivilegedAdminEmail, useAuth } from "@/contexts/AuthContext";
import { CITIES, formatPKR } from "@/lib/constants";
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
    city: CITIES[0],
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
      city: profile?.city || current.city || CITIES[0],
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
      <PageHero
        eyebrow="Checkout"
        title="Client details and delivery"
        copy="Orders are saved with a trackable order ID and an optional browser key so this device can reopen your saved order history without a fresh login."
        actions={(
          <>
            <a
              href="/measurements"
              className="inline-flex items-center justify-center rounded-full border border-ink bg-ink px-5 py-3 text-[10px] uppercase tracking-[0.2em] text-ivory transition hover:bg-clay hover:border-clay hover:text-ink"
            >
              Add measurements
            </a>
            <a
              href="/tailor-your-own"
              className="inline-flex items-center justify-center rounded-full border border-border px-5 py-3 text-[10px] uppercase tracking-[0.2em] text-ink transition hover:border-clay hover:text-clay"
            >
              Tailor your own
            </a>
          </>
        )}
      />

      <form onSubmit={placeOrder} className="mx-auto grid max-w-[1320px] gap-6 px-4 py-8 md:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        <SectionCard title="Shipping details">
          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Full name">
              <input value={form.customerName} onChange={(e) => setForm({ ...form, customerName: e.target.value })} className="w-full rounded-[1rem] border border-border bg-parchment px-4 py-3 outline-none focus:border-clay" />
            </Field>
            <Field label="Email">
              <input type="email" value={form.customerEmail} onChange={(e) => setForm({ ...form, customerEmail: e.target.value })} className="w-full rounded-[1rem] border border-border bg-parchment px-4 py-3 outline-none focus:border-clay" />
            </Field>
            <Field label="Phone">
              <input value={form.customerPhone} onChange={(e) => setForm({ ...form, customerPhone: e.target.value })} className="w-full rounded-[1rem] border border-border bg-parchment px-4 py-3 outline-none focus:border-clay" />
            </Field>
            <Field label="City">
              <select value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="w-full rounded-[1rem] border border-border bg-parchment px-4 py-3 outline-none focus:border-clay">
                {CITIES.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Shipping address" className="md:col-span-2">
              <textarea value={form.shippingAddress} onChange={(e) => setForm({ ...form, shippingAddress: e.target.value })} className="min-h-28 w-full rounded-[1rem] border border-border bg-parchment px-4 py-3 outline-none focus:border-clay" />
            </Field>
            <Field label="Notes" className="md:col-span-2">
              <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="min-h-24 w-full rounded-[1rem] border border-border bg-parchment px-4 py-3 outline-none focus:border-clay" />
            </Field>
            <label className="md:col-span-2 flex items-start gap-3 rounded-[1.2rem] border border-border/80 bg-card px-4 py-4 text-sm text-stone">
              <input
                type="checkbox"
                checked={rememberInBrowser}
                onChange={(e) => setRememberInBrowser(e.target.checked)}
                className="mt-1 size-4 accent-[#1f1d1a]"
              />
              <span>
                <span className="mb-1 block text-[11px] uppercase tracking-[0.22em] text-ink">Remember this browser</span>
                Save your details and browser access key locally so tracking and repeat orders stay attached to this device.
              </span>
            </label>
            <div className="md:col-span-2 rounded-[1rem] border border-border/80 bg-parchment px-4 py-4 text-sm text-stone">
              <div className="mb-1 text-[10px] uppercase tracking-[0.18em] text-clay">Saved measurements</div>
              <div>{measurementSummary}</div>
              <a href="/measurements" className="mt-3 inline-flex text-[10px] uppercase tracking-[0.18em] text-ink underline underline-offset-4">
                Review measurement page
              </a>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Summary">
          <div className="space-y-4">
            {items.map((item) => (
              <div key={item.id} className="flex items-center justify-between gap-4 rounded-[1.2rem] border border-border/70 bg-parchment px-4 py-3 text-sm">
                <span className="text-ink">
                  {item.name} x {item.quantity}
                  {item.customization ? <span className="block text-xs text-stone">{item.customization}</span> : null}
                </span>
                <span className="text-stone">{formatPKR(item.price * item.quantity)}</span>
              </div>
            ))}
            <div className="flex items-center justify-between pt-4 text-sm text-stone">
              <span>Subtotal</span>
              <span>{formatPKR(subtotal)}</span>
            </div>
            <div className="flex items-center justify-between text-sm text-stone">
              <span>Shipping</span>
              <span>{formatPKR(shipping)}</span>
            </div>
            <div className="flex items-center justify-between border-t border-border pt-4 text-base font-medium text-ink">
              <span>Total</span>
              <span>{formatPKR(total)}</span>
            </div>
            <button
              type="submit"
              disabled={disabled || submitting}
              className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-ink px-6 py-4 text-[11px] uppercase tracking-[0.24em] text-ivory btn-press hover:bg-clay hover:text-ink disabled:opacity-50"
            >
              {submitting ? "Placing order..." : "Place order"}
            </button>
          </div>
        </SectionCard>
      </form>
    </PageShell>
  );
}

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
      <span className="mb-2 block text-[11px] uppercase tracking-[0.22em] text-stone">{label}</span>
      {children}
    </label>
  );
}
