import { ORDER_PHASES } from "@/lib/constants";

export function OrderTimeline({ phase }: { phase: string }) {
  const activeIndex = ORDER_PHASES.findIndex((entry) => entry.key === phase);

  return (
    <div className="grid gap-4 md:grid-cols-7">
      {ORDER_PHASES.map((entry, index) => {
        const complete = activeIndex >= index;

        return (
          <div key={entry.key} className="relative rounded-[1.5rem] border border-border/80 bg-card px-4 py-4">
            <div className={`mb-3 h-2 w-16 rounded-full ${complete ? "bg-clay" : "bg-border"}`} />
            <p className="text-[11px] uppercase tracking-[0.24em] text-stone">
              {String(index + 1).padStart(2, "0")}
            </p>
            <p className="mt-2 text-sm font-medium text-ink">{entry.label}</p>
          </div>
        );
      })}
    </div>
  );
}
