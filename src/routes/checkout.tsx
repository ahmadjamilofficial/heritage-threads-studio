import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMemo, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { PageHero, PageShell, SectionCard } from "@/components/site/PageShell";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import { CITIES, formatPKR } from "@/lib/constants";
import { appendStoredOrder, buildOrderNumber } from "@/lib/order-store";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "Checkout | Janjua Tailors" }] }),
  component: CheckoutPage,
});

function CheckoutPage() {
  const { items, subtotal, clear } = useCart();
  const { user } = useAuth();
  const nav = useNavigate();
  const shipping = items.length ? 450 : 0;
  const total = subtotal + shipping;
  const [loading, setLoading] = useState(false);
  const initialEmail = user?.email ?? "";
  const [form, setForm] = useState({
    customerName: "",
    customerEmail: initialEmail,
    customerPhone: "",
    shippingAddress: "",
    city: CITIES[0],
    notes: "",
  });

  const disabled = useMemo(() => !items.length || !form.customerName || !form.customerEmail || !form.customerPhone || !form.shippingAddress, [form, items.length]);

  const placeOrder = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!items.length) {
      toast.error("Your cart is empty.");
      return;
    }
    setLoading(true);
    const orderNumber = buildOrderNumber();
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
    setLoading(false);
    toast.success(`Order ${orderNumber} placed`);
    nav({ to: "/track" });
  };

  return (
    <PageShell>
      <PageHero eyebrow="Checkout" title="Client details and delivery" copy="This checkout writes a local order record so the storefront, account, and admin pages can all demonstrate the complete flow immediately." />

      <form onSubmit={placeOrder} className="mx-auto grid max-w-[1400px] gap-8 px-5 py-12 md:px-10 lg:grid-cols-[1.1fr_0.9fr]">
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
          </div>
        </SectionCard>

        <SectionCard title="Summary">
          <div className="space-y-3">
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
              disabled={disabled || loading}
              className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-ink px-6 py-4 text-[11px] uppercase tracking-[0.24em] text-ivory btn-press hover:bg-clay hover:text-ink disabled:opacity-50"
            >
              {loading ? "Placing order..." : "Place order"}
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
