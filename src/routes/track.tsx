import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { OrderTimeline } from "@/components/commerce/OrderTimeline";
import { PageHero, PageShell, SectionCard } from "@/components/site/PageShell";
import { formatPKR } from "@/lib/constants";
import { buildRobotsContent } from "@/lib/seo";
import {
  findStoredOrder,
  readBrowserAccessKey,
  readLastOrderNumber,
  readStoredCustomerProfile,
  type StoredOrder,
} from "@/lib/order-store";

export const Route = createFileRoute("/track")({
  head: () => ({
    meta: [
      { title: "Track Order | Janjua Tailors" },
      { name: "robots", content: buildRobotsContent(false) },
    ],
  }),
  component: TrackPage,
});

function TrackPage() {
  const [email, setEmail] = useState("");
  const [orderNumber, setOrderNumber] = useState("");
  const [browserAccessKey, setBrowserAccessKey] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [match, setMatch] = useState<StoredOrder | null>(null);

  useEffect(() => {
    const profile = readStoredCustomerProfile();
    const lastOrderNumber = readLastOrderNumber();
    const params = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;
    const queryOrder = params?.get("order") ?? "";
    setEmail(profile?.customerEmail ?? "");
    setBrowserAccessKey(readBrowserAccessKey());
    setOrderNumber(queryOrder || lastOrderNumber);
  }, []);

  const autoHint = useMemo(
    () =>
      browserAccessKey
        ? "This browser already has a saved key. You can track with order ID only."
        : "Add either your email or browser key with the order ID.",
    [browserAccessKey],
  );

  const lookupOrder = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmedOrder = orderNumber.trim();
    if (!trimmedOrder) {
      toast.error("Enter your order ID first.");
      return;
    }

    const found = findStoredOrder({
      orderNumber: trimmedOrder,
      customerEmail: email,
      browserAccessKey,
    });

    setSubmitted(true);
    setMatch(found ?? null);

    if (!found) {
      toast.error("No matching order was found.");
    }
  };

  return (
    <PageShell>
      <PageHero
        eyebrow="Tracking"
        title="Follow your order through the atelier"
        copy="Paste the order ID issued at checkout. If you saved this browser, the local browser key acts as your fast lookup layer for future visits."
      />

      <section className="mx-auto grid max-w-[1400px] gap-8 px-5 py-12 md:px-10 lg:grid-cols-[0.7fr_1.3fr]">
        <SectionCard title="Order lookup" copy={autoHint}>
          <form onSubmit={lookupOrder} className="space-y-5">
            <Field label="Order ID">
              <input value={orderNumber} onChange={(e) => setOrderNumber(e.target.value)} className="w-full rounded-[1rem] border border-border bg-parchment px-4 py-3 outline-none focus:border-clay" />
            </Field>
            <Field label="Email">
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-[1rem] border border-border bg-parchment px-4 py-3 outline-none focus:border-clay" />
            </Field>
            <Field label="Browser access key">
              <input value={browserAccessKey} onChange={(e) => setBrowserAccessKey(e.target.value.toUpperCase())} className="w-full rounded-[1rem] border border-border bg-parchment px-4 py-3 uppercase outline-none focus:border-clay" />
            </Field>
            <button className="inline-flex w-full items-center justify-center rounded-full bg-ink px-6 py-4 text-[11px] uppercase tracking-[0.24em] text-ivory btn-press hover:bg-clay hover:text-ink">
              Track order
            </button>
          </form>
        </SectionCard>

        {match ? (
          <SectionCard title={match.orderNumber} copy={`Placed for ${match.customerName} in ${match.city}. Current total ${formatPKR(match.total)}.`}>
            <div className="space-y-5">
              <OrderTimeline phase={match.phase} />
              <a
                href={`/order/${encodeURIComponent(match.orderNumber)}${browserAccessKey ? `?key=${encodeURIComponent(browserAccessKey)}` : ""}`}
                className="inline-flex border border-ink px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink transition hover:bg-ink hover:text-ivory"
              >
                Open Order Status Page
              </a>
              <div className="grid gap-3 md:grid-cols-2">
                {match.items.map((item) => (
                  <div key={item.id} className="rounded-[1.2rem] border border-border/80 bg-parchment px-4 py-3 text-sm text-ink">
                    <div>{item.productName} x {item.quantity}</div>
                    <div className="mt-1 text-stone">
                      {item.size || "Custom size pending"}
                      {item.color ? ` / ${item.color}` : ""}
                      {item.shade ? ` / ${item.shade}` : ""}
                    </div>
                    {item.customization ? <div className="mt-1 text-stone">{item.customization}</div> : null}
                  </div>
                ))}
              </div>
            </div>
          </SectionCard>
        ) : (
          <SectionCard
            title={submitted ? "No order found" : "Awaiting lookup"}
            copy={
              submitted
                ? "No local order matched that order ID with the supplied email or browser key. Confirm the details copied at checkout."
                : "Once you submit the lookup form, the current phase timeline and order details will appear here."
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
