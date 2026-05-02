import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { OrderTimeline } from "@/components/commerce/OrderTimeline";
import { PageHero, PageShell, SectionCard } from "@/components/site/PageShell";
import { readStoredOrders } from "@/lib/order-store";
import { formatPKR } from "@/lib/constants";

export const Route = createFileRoute("/track")({
  head: () => ({ meta: [{ title: "Track Order | Janjua Tailors" }] }),
  component: TrackPage,
});

function TrackPage() {
  const [email, setEmail] = useState("");
  const [orderNumber, setOrderNumber] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [orders, setOrders] = useState<ReturnType<typeof readStoredOrders>>([]);

  useEffect(() => {
    setOrders(readStoredOrders());
  }, []);
  const match = orders.find(
    (order) =>
      order.orderNumber.toLowerCase() === orderNumber.trim().toLowerCase() &&
      order.customerEmail.toLowerCase() === email.trim().toLowerCase(),
  );

  return (
    <PageShell>
      <PageHero eyebrow="Tracking" title="Follow your order through the atelier" copy="Enter the order number and email used at checkout. This page reads from the order records created by the cart and checkout flow." />

      <section className="mx-auto grid max-w-[1400px] gap-8 px-5 py-12 md:px-10 lg:grid-cols-[0.7fr_1.3fr]">
        <SectionCard title="Order lookup">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="space-y-5"
          >
            <Field label="Order number">
              <input value={orderNumber} onChange={(e) => setOrderNumber(e.target.value)} className="w-full rounded-[1rem] border border-border bg-parchment px-4 py-3 outline-none focus:border-clay" />
            </Field>
            <Field label="Email">
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-[1rem] border border-border bg-parchment px-4 py-3 outline-none focus:border-clay" />
            </Field>
            <button className="inline-flex w-full items-center justify-center rounded-full bg-ink px-6 py-4 text-[11px] uppercase tracking-[0.24em] text-ivory btn-press hover:bg-clay hover:text-ink">
              Track order
            </button>
          </form>
        </SectionCard>

        {match ? (
          <SectionCard title={match.orderNumber} copy={`Placed for ${match.customerName} in ${match.city}. Current total ${formatPKR(match.total)}.`}>
            <OrderTimeline phase={match.phase} />
          </SectionCard>
        ) : (
          <SectionCard
            title={submitted ? "No order found" : "Awaiting lookup"}
            copy={
              submitted
                ? "No local order matched that email and order number. Place an order through checkout first or confirm the details."
                : "Once you submit the lookup form, the current phase timeline will appear here."
            }
          />
        )}
      </section>
    </PageShell>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-[11px] uppercase tracking-[0.22em] text-stone">{label}</span>
      {children}
    </label>
  );
}
