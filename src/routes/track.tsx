import { createFileRoute } from "@tanstack/react-router";
import { formatDistanceToNow } from "date-fns";
import { Check, Clock3, Search, TicketCheck } from "lucide-react";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { PageHero, PageShell, SectionCard } from "@/components/site/PageShell";
import { supabase } from "@/lib/supabase";
import { buildRobotsContent } from "@/lib/seo";
import {
  formatSuitDate,
  formatSuitDateTime,
  normalizeBarcode,
  stageIndex,
  SUIT_STAGES,
  SUIT_STATUS_LABELS,
  type SuitRecord,
} from "@/lib/suit-tracking";

export const Route = createFileRoute("/track")({
  head: () => ({
    meta: [
      { title: "Track Suit | Janjua Tailors" },
      { name: "robots", content: buildRobotsContent(false) },
    ],
  }),
  component: TrackPage,
});

function TrackPage() {
  const [lookup, setLookup] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [matches, setMatches] = useState<SuitRecord[]>([]);
  const [selectedSuitId, setSelectedSuitId] = useState<string | null>(null);
  const [lastUpdatedNow, setLastUpdatedNow] = useState(Date.now());

  const selectedSuit = useMemo(
    () => matches.find((item) => item.id === selectedSuitId) ?? matches[0] ?? null,
    [matches, selectedSuitId],
  );

  useEffect(() => {
    const params =
      typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;
    const query = params?.get("suit") ?? params?.get("order") ?? "";
    setLookup(query);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => setLastUpdatedNow(Date.now()), 60000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!selectedSuit?.id) return;

    const channel = supabase
      .channel(`suit-tracking-${selectedSuit.id}`)
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "suits",
          filter: `id=eq.${selectedSuit.id}`,
        },
        (payload) => {
          const updatedSuit = payload.new as SuitRecord;
          setMatches((current) =>
            current.map((item) => (item.id === updatedSuit.id ? updatedSuit : item)),
          );
          setLastUpdatedNow(Date.now());
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [selectedSuit?.id]);

  const lookupSuit = async (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = lookup.trim();
    if (!trimmed) {
      toast.error("Enter a suit ID or phone number first.");
      return;
    }

    setSubmitted(true);
    setLoading(true);
    setMatches([]);
    setSelectedSuitId(null);

    try {
      const query = normalizeBarcode(trimmed);
      const isSuitId = query.startsWith("SUIT-");
      const request = supabase
        .from("suits")
        .select(
          "id, customer_name, customer_phone, order_date, barcode_value, current_status, estimated_completion, updated_at",
        )
        .order("order_date", { ascending: false })
        .limit(isSuitId ? 1 : 10);

      const { data, error } = isSuitId
        ? await request.eq("barcode_value", query)
        : await request.eq("customer_phone", trimmed);

      if (error) throw error;

      const found = (data ?? []) as SuitRecord[];
      setMatches(found);
      setSelectedSuitId(found[0]?.id ?? null);
      if (!found.length) toast.error("No matching suit was found.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Lookup failed.");
    } finally {
      setLoading(false);
    }
  };

  const relativeUpdated = selectedSuit
    ? `Status last updated ${formatDistanceToNow(new Date(selectedSuit.updated_at), { addSuffix: true })}`
    : "Status last updated after lookup";

  void lastUpdatedNow;

  return (
    <PageShell>
      <PageHero
        eyebrow="Suit Tracking"
        title="Track every handoff from tailoring to pickup"
        copy="Enter the suit ID printed on your label or the phone number used at registration. The tracker updates live when the atelier scans your suit."
      />

      <section className="mx-auto grid max-w-[1400px] gap-8 px-5 py-12 md:px-10 xl:grid-cols-[0.62fr_1.38fr]">
        <SectionCard
          title="Order lookup"
          copy="Use a suit ID such as SUIT-00042, or the exact phone number on the order."
        >
          <form onSubmit={lookupSuit} className="space-y-5">
            <Field label="Suit ID or Phone Number">
              <div className="flex border border-border bg-parchment focus-within:border-clay">
                <input
                  value={lookup}
                  onChange={(event) => setLookup(event.target.value)}
                  className="min-w-0 flex-1 bg-transparent px-4 py-3 outline-none"
                  placeholder="SUIT-00042"
                />
                <button
                  disabled={loading}
                  className="inline-flex w-12 shrink-0 items-center justify-center bg-ink text-ivory transition hover:bg-clay hover:text-ink disabled:opacity-60"
                  aria-label="Track suit"
                >
                  <Search size={17} strokeWidth={1.6} />
                </button>
              </div>
            </Field>
          </form>

          {matches.length > 1 ? (
            <div className="mt-6 border-t border-border pt-5">
              <div className="mb-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-stone">
                Matching suits
              </div>
              <div className="space-y-2">
                {matches.map((item) => (
                  <button
                    type="button"
                    key={item.id}
                    onClick={() => setSelectedSuitId(item.id)}
                    className={`flex w-full items-center justify-between border px-3 py-2 text-left text-[12px] transition ${
                      selectedSuit?.id === item.id
                        ? "border-ink bg-ink text-ivory"
                        : "border-border hover:border-ink"
                    }`}
                  >
                    <span className="font-mono">{item.barcode_value}</span>
                    <span>{SUIT_STATUS_LABELS[item.current_status]}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : null}
        </SectionCard>

        {selectedSuit ? (
          <SectionCard
            title={selectedSuit.barcode_value}
            copy={`${selectedSuit.customer_name}. ${relativeUpdated}.`}
          >
            <div className="space-y-7">
              <BoardingPass suit={selectedSuit} />
              <SuitTimeline status={selectedSuit.current_status} />
              <div className="grid gap-3 text-sm md:grid-cols-2 xl:grid-cols-4">
                <Detail label="Customer" value={selectedSuit.customer_name} />
                <Detail label="Suit ID" value={selectedSuit.barcode_value} mono />
                <Detail label="Order Date" value={formatSuitDate(selectedSuit.order_date)} />
                <Detail
                  label="Estimated Completion"
                  value={formatSuitDate(selectedSuit.estimated_completion)}
                />
              </div>
              <div className="flex items-center gap-2 border-t border-border pt-4 text-[12px] text-stone">
                <Clock3 size={15} strokeWidth={1.6} />
                <span>
                  {relativeUpdated}. Exact scan time: {formatSuitDateTime(selectedSuit.updated_at)}.
                </span>
              </div>
            </div>
          </SectionCard>
        ) : (
          <SectionCard
            title={
              loading ? "Checking atelier records" : submitted ? "No suit found" : "Awaiting lookup"
            }
            copy={
              loading
                ? "Searching the suit registry."
                : submitted
                  ? "Confirm the suit ID or phone number from the printed label."
                  : "The live production tracker appears here after lookup."
            }
          >
            <div className="grid min-h-[300px] place-items-center border border-dashed border-border bg-[#fafafa] px-6 text-center text-sm text-stone">
              <div>
                <TicketCheck size={34} strokeWidth={1.4} className="mx-auto mb-4 text-ink" />
                {loading ? "Loading status..." : "Enter a suit ID or phone number to begin."}
              </div>
            </div>
          </SectionCard>
        )}
      </section>
    </PageShell>
  );
}

function BoardingPass({ suit }: { suit: SuitRecord }) {
  return (
    <div className="grid overflow-hidden border border-ink bg-[#fbfaf8] md:grid-cols-[1fr_190px]">
      <div className="p-5 md:p-6">
        <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-stone">
          Production Boarding Pass
        </div>
        <div className="mt-4 grid gap-5 md:grid-cols-[1fr_0.8fr]">
          <div>
            <div className="text-[34px] font-semibold leading-none text-ink">
              {SUIT_STATUS_LABELS[suit.current_status]}
            </div>
            <div className="mt-3 max-w-[52ch] text-sm text-stone">
              Your suit is currently at this atelier station. Keep this page open for live scan
              updates.
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 text-[12px]">
            <Detail label="Passenger" value={suit.customer_name} />
            <Detail label="Route" value="Atelier" />
            <Detail label="Phone" value={suit.customer_phone} />
            <Detail label="Updated" value={formatSuitDate(suit.updated_at)} />
          </div>
        </div>
      </div>
      <div className="flex flex-col justify-between border-t border-dashed border-ink p-5 md:border-l md:border-t-0">
        <div>
          <div className="text-[9px] font-bold uppercase tracking-[0.18em] text-stone">
            Claim Tag
          </div>
          <div className="mt-2 break-all font-mono text-[24px] font-semibold leading-tight">
            {suit.barcode_value}
          </div>
        </div>
        <div className="mt-8 text-[10px] uppercase tracking-[0.18em] text-stone">
          Live Supabase realtime
        </div>
      </div>
    </div>
  );
}

function SuitTimeline({ status }: { status: SuitRecord["current_status"] }) {
  const activeIndex = stageIndex(status);

  return (
    <div className="overflow-x-auto">
      <div className="grid min-w-[760px] grid-cols-5 border border-border">
        {SUIT_STAGES.map((stage, index) => {
          const complete = index < activeIndex;
          const active = index === activeIndex;
          return (
            <div
              key={stage}
              className={`relative min-h-[126px] border-r border-border p-4 last:border-r-0 ${
                active
                  ? "bg-ink text-ivory"
                  : complete
                    ? "bg-[#eef6ef] text-ink"
                    : "bg-white text-stone"
              }`}
            >
              <div className="flex h-8 w-8 items-center justify-center border border-current">
                {complete ? (
                  <Check size={16} strokeWidth={1.8} />
                ) : (
                  <span className="font-mono text-[12px]">{index + 1}</span>
                )}
              </div>
              <div className="mt-5 text-[10px] font-bold uppercase tracking-[0.16em]">
                {SUIT_STATUS_LABELS[stage]}
              </div>
              <div
                className={`mt-2 text-[12px] ${active ? "text-white/75" : complete ? "text-[#3f6d44]" : "text-stone"}`}
              >
                {active ? "Current station" : complete ? "Completed" : "Awaiting scan"}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Detail({ label, value, mono = false }: { label: string; value: string; mono?: boolean }) {
  return (
    <div>
      <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-stone">
        {label}
      </div>
      <div className={`mt-1 text-ink ${mono ? "font-mono" : ""}`}>{value}</div>
    </div>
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
