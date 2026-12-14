import { img } from "@/lib/img";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, Trash2 } from "lucide-react";
import { PageHero, PageShell, SectionCard } from "@/components/site/PageShell";
import { useCart } from "@/contexts/CartContext";
import { formatPKR } from "@/lib/constants";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "Cart | Janjua Tailors" }] }),
  component: CartPage,
});

function CartPage() {
  const { items, remove, setQty, subtotal } = useCart();
  const shipping = items.length ? 450 : 0;
  const total = subtotal + shipping;

  return (
    <PageShell>
      <PageHero
        eyebrow="Bag"
        title="Review the current order"
        copy="Review your selected garments and options here. Continue to checkout to send the complete order enquiry through WhatsApp."
        actions={(
          <a
            href="/tailor-your-own"
            className="inline-flex items-center justify-center rounded-full border border-ink bg-ink px-5 py-3 text-[10px] uppercase tracking-[0.2em] text-ivory transition hover:bg-clay hover:border-clay hover:text-ink"
          >
            Tailor your own
          </a>
        )}
      />

      <section className="mx-auto grid max-w-[1320px] gap-6 px-4 py-8 md:px-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          {items.length ? (
            <div className="space-y-4">
              {items.map((item) => (
                <article key={item.id} className="grid gap-4 rounded-[1.4rem] border border-border/80 bg-card p-4 md:grid-cols-[136px_1fr]">
                  <img src={img(item.image, 400)} alt={item.name} className="aspect-[4/5] w-full rounded-[1rem] object-cover" />
                  <div className="flex flex-col justify-between gap-5">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.22em] text-clay">{item.size} · {item.color}{item.shade ? ` · ${item.shade}` : ""}</p>
                      <h2 className="mt-2 text-xl font-medium tracking-tight text-ink">{item.name}</h2>
                      {item.customization ? <p className="mt-2 text-sm text-stone">{item.customization}</p> : null}
                      <p className="mt-2 text-sm text-stone">{formatPKR(item.price)} each</p>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="inline-flex items-center gap-3 rounded-full border border-border bg-parchment px-3 py-2">
                        <button onClick={() => setQty(item.id, item.quantity - 1)} aria-label="Decrease quantity">
                          <Minus size={14} strokeWidth={1.5} />
                        </button>
                        <span className="min-w-6 text-center text-sm">{item.quantity}</span>
                        <button onClick={() => setQty(item.id, item.quantity + 1)} aria-label="Increase quantity">
                          <Plus size={14} strokeWidth={1.5} />
                        </button>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-lg font-medium text-ink">{formatPKR(item.quantity * item.price)}</div>
                        <button onClick={() => remove(item.id)} className="text-stone hover:text-destructive" aria-label="Remove item">
                          <Trash2 size={16} strokeWidth={1.5} />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <SectionCard title="Your bag is empty" copy="Add a garment from the shop and it will appear here with its selected size, colour, and customisation." />
          )}
        </div>

        <SectionCard title="Order summary" copy="Your estimated total is shown below. Confirm delivery details with our team on WhatsApp before the order is accepted.">
          <div className="space-y-4 text-sm text-stone">
            <div className="flex items-center justify-between">
              <span>Subtotal</span>
              <span>{formatPKR(subtotal)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Shipping</span>
              <span>{formatPKR(shipping)}</span>
            </div>
            <div className="flex items-center justify-between border-t border-border pt-4 text-base font-medium text-ink">
              <span>Total</span>
              <span>{formatPKR(total)}</span>
            </div>
            <Link to="/checkout" className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-ink px-6 py-4 text-[11px] uppercase tracking-[0.24em] text-ivory btn-press hover:bg-clay hover:text-ink">
              Continue to checkout
            </Link>
          </div>
        </SectionCard>
      </section>
    </PageShell>
  );
}
