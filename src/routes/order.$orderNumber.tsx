import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { OrderTimeline } from "@/components/commerce/OrderTimeline";
import { PageHero, PageShell, SectionCard } from "@/components/site/PageShell";
import { formatPKR } from "@/lib/constants";
import { formatMeasurementSummary, measurementProfileHasValues } from "@/lib/measurements";
import { buildRobotsContent } from "@/lib/seo";
import {
  findStoredOrder,
  findStoredOrderByNumber,
  readBrowserAccessKey,
  readStoredCustomerProfile,
  type StoredOrder,
} from "@/lib/order-store";

export const Route = createFileRoute("/order/$orderNumber")({
  head: ({ params }) => ({
    meta: [
      { title: `Order ${params.orderNumber} | Janjua Tailors` },
      { name: "robots", content: buildRobotsContent(false) },
    ],
  }),
  component: OrderDetailsPage,
});

function OrderDetailsPage() {
  const { orderNumber } = Route.useParams();
  const [order, setOrder] = useState<StoredOrder | null>(null);
  const [browserAccessKey, setBrowserAccessKey] = useState("");

  useEffect(() => {
    const profile = readStoredCustomerProfile();
    const params = new URLSearchParams(window.location.search);
    const keyFromQuery = params.get("key")?.trim().toUpperCase() ?? "";
    const browserKey = keyFromQuery || readBrowserAccessKey();

    setBrowserAccessKey(browserKey);

    const resolveOrder = () => {
      const matched =
        findStoredOrder({
          orderNumber,
          customerEmail: profile?.customerEmail,
          browserAccessKey: browserKey,
        }) ?? findStoredOrderByNumber(orderNumber);
      setOrder(matched);
    };

    resolveOrder();
    window.addEventListener("storage", resolveOrder);
    return () => window.removeEventListener("storage", resolveOrder);
  }, [orderNumber]);

  const phaseCopy = useMemo(() => {
    if (!order) return "";
    switch (order.phase) {
      case "placed":
        return "Your order is confirmed and queued for atelier intake.";
      case "fabric_cutting":
        return "Your cloth is being measured and cut for the selected silhouette.";
      case "sewing":
        return "The workshop is stitching the garment and shaping the structure.";
      case "washing":
        return "Finishing and washing are underway before final pressing.";
      case "quality_check":
        return "The garment is in final inspection and measurement review.";
      case "out_for_delivery":
        return "The order has left the atelier and is on its way.";
      case "delivered":
        return "The order has been delivered.";
      default:
        return "";
    }
  }, [order]);

  const copyValue = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      toast.success(`${label} copied`);
    } catch {
      toast.error(`Could not copy ${label.toLowerCase()}`);
    }
  };

  return (
    <PageShell>
      <PageHero
        eyebrow="Order Status"
        title={order ? order.orderNumber : "Order details"}
        copy={
          order
            ? "Track the live progress of your garment through the atelier workflow. This page reflects the current order phase set from the admin dashboard."
            : "We could not load that order from this browser. Use the tracking page with your order ID and browser key or email."
        }
      />

      <section className="mx-auto grid max-w-[1400px] gap-8 px-5 py-12 md:px-10 lg:grid-cols-[0.82fr_1.18fr]">
        <SectionCard title="Tracking details" copy="Keep this order ID to reopen the status page anytime.">
          <div className="space-y-4">
            <CopyRow label="Order ID" value={orderNumber} onCopy={() => copyValue(orderNumber, "Order ID")} />
            {browserAccessKey ? (
              <CopyRow label="Browser key" value={browserAccessKey} onCopy={() => copyValue(browserAccessKey, "Browser key")} />
            ) : null}
            <a
              href={`/track?order=${encodeURIComponent(orderNumber)}`}
              className="inline-flex border border-ink px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink transition hover:bg-ink hover:text-ivory"
            >
              Open Tracking Page
            </a>
          </div>
        </SectionCard>

        {order ? (
          <SectionCard title="Current atelier process" copy={phaseCopy}>
            <div className="space-y-6">
              <OrderTimeline phase={order.phase} />
              <div className="rounded-[1.2rem] border border-border/80 bg-parchment px-4 py-4 text-sm text-ink">
                <div className="grid gap-3 md:grid-cols-3">
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.18em] text-stone">Customer</div>
                    <div className="mt-1">{order.customerName}</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.18em] text-stone">City</div>
                    <div className="mt-1">{order.city}</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.18em] text-stone">Total</div>
                    <div className="mt-1">{order.orderType === "custom-tailoring" ? "Quoted after atelier review" : formatPKR(order.total)}</div>
                  </div>
                </div>
              </div>
              {order.orderType === "custom-tailoring" ? (
                <div className="rounded-[1.2rem] border border-border/80 bg-parchment px-4 py-4 text-sm text-ink">
                  <div className="grid gap-3 md:grid-cols-2">
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.18em] text-stone">Garment</div>
                      <div className="mt-1">{order.garmentType || order.tailoringSelections?.garmentType || "Custom garment"}</div>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.18em] text-stone">Appointment</div>
                      <div className="mt-1">{order.tailoringSelections?.appointmentDate || "Pending confirmation"}</div>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.18em] text-stone">Tailoring selections</div>
                      <div className="mt-1">
                        {[order.tailoringSelections?.color, order.tailoringSelections?.pockets, order.tailoringSelections?.collar, order.tailoringSelections?.sleeves, order.tailoringSelections?.buttons]
                          .filter(Boolean)
                          .join(" / ")}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.18em] text-stone">Measurements</div>
                      <div className="mt-1">
                        {measurementProfileHasValues(order.measurementProfile) ? formatMeasurementSummary(order.measurementProfile) : "Awaiting atelier confirmation"}
                      </div>
                    </div>
                  </div>
                </div>
              ) : null}
              <div className="grid gap-3 md:grid-cols-2">
                {order.items.map((item) => (
                  <div key={item.id} className="rounded-[1.2rem] border border-border/80 bg-parchment px-4 py-3 text-sm text-ink">
                    <div>
                      {item.productName} x {item.quantity}
                    </div>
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
            title="Order unavailable"
            copy="This browser does not currently have enough information to open that order directly. Use the track page with the order ID plus the saved browser key or customer email."
          />
        )}
      </section>
    </PageShell>
  );
}

function CopyRow({
  label,
  value,
  onCopy,
}: {
  label: string;
  value: string;
  onCopy: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-[1.2rem] border border-[#e5e5e5] bg-white px-4 py-3">
      <div>
        <p className="text-[10px] uppercase tracking-[0.2em] text-[#8b6f42]">{label}</p>
        <p className="mt-1 font-medium tracking-[0.08em] text-ink">{value}</p>
      </div>
      <button type="button" onClick={onCopy} className="rounded-full border border-[#d9d9d9] px-4 py-2 text-[10px] uppercase tracking-[0.2em] text-ink hover:border-clay hover:text-clay">
        Copy
      </button>
    </div>
  );
}
