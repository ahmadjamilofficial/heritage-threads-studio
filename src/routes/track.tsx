import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { OrderTimeline } from "@/components/commerce/OrderTimeline";
import { PageHero, PageShell, SectionCard } from "@/components/site/PageShell";
import { formatPKR } from "@/lib/constants";
import { formatMeasurementSummary, measurementProfileHasValues } from "@/lib/measurements";
import { buildRobotsContent } from "@/lib/seo";
import {
  findStoredOrderByNumber,
  readLastOrderNumber,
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
  const [orderNumber, setOrderNumber] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [match, setMatch] = useState<StoredOrder | null>(null);

  useEffect(() => {
    const lastOrderNumber = readLastOrderNumber();
    const params = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;
    const queryOrder = params?.get("order") ?? "";
    setOrderNumber(queryOrder || lastOrderNumber);
  }, []);

  const lookupOrder = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmedOrder = orderNumber.trim();
    if (!trimmedOrder) {
      toast.error("Enter your order ID first.");
      return;
    }

    const found = findStoredOrderByNumber(trimmedOrder);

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
        copy="Paste the order ID issued at checkout to view the current atelier stage, suit progress, and order details."
      />

      <section className="mx-auto grid max-w-[1400px] gap-8 px-5 py-12 md:px-10 lg:grid-cols-[0.7fr_1.3fr]">
        <SectionCard title="Order lookup" copy="Only the order ID is required.">
          <form onSubmit={lookupOrder} className="space-y-5">
            <Field label="Order ID">
              <input value={orderNumber} onChange={(e) => setOrderNumber(e.target.value)} className="w-full rounded-[1rem] border border-border bg-parchment px-4 py-3 outline-none focus:border-clay" />
            </Field>
            <button className="inline-flex w-full items-center justify-center rounded-full bg-ink px-6 py-4 text-[11px] uppercase tracking-[0.24em] text-ivory btn-press hover:bg-clay hover:text-ink">
              Track order
            </button>
          </form>
        </SectionCard>

        {match ? (
          <SectionCard title={match.orderNumber} copy={`Placed for ${match.customerName} in ${match.city}. Current total ${match.orderType === "custom-tailoring" ? "quoted after atelier review" : formatPKR(match.total)}.`}>
            <div className="space-y-5">
              <OrderTimeline phase={match.phase} />
              {match.orderType === "custom-tailoring" ? (
                <div className="rounded-[1.2rem] border border-border/80 bg-parchment px-4 py-4 text-sm text-ink">
                  <div className="grid gap-3 md:grid-cols-2">
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.18em] text-stone">Garment</div>
                      <div className="mt-1">{match.garmentType || match.tailoringSelections?.garmentType || "Custom garment"}</div>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.18em] text-stone">Measurements</div>
                      <div className="mt-1">
                        {measurementProfileHasValues(match.measurementProfile) ? formatMeasurementSummary(match.measurementProfile) : "Awaiting atelier confirmation"}
                      </div>
                    </div>
                  </div>
                </div>
              ) : null}
              <a
                href={`/order/${encodeURIComponent(match.orderNumber)}`}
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
                ? "No local order matched that order ID. Confirm the order number copied at checkout."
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
