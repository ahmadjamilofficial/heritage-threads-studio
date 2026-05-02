import { createFileRoute } from "@tanstack/react-router";
import { PageHero, PageShell, SectionCard } from "@/components/site/PageShell";
import { policyBlocs } from "@/lib/site-data";

export const Route = createFileRoute("/returns")({
  head: () => ({ meta: [{ title: "Returns | Janjua Tailors" }] }),
  component: ReturnsPage,
});

function ReturnsPage() {
  return (
    <PageShell>
      <PageHero eyebrow="Care" title="Returns and exchanges" copy="Tailoring requires different aftercare expectations than generic ecommerce, so the copy is shaped around adjustments and fit correction rather than commodity returns." />
      <section className="mx-auto max-w-[1000px] px-5 py-12 md:px-10">
        <SectionCard title="Returns policy">
          <div className="space-y-4">
            {policyBlocs.returns.map((item) => (
              <div key={item} className="rounded-[1.4rem] border border-border/80 bg-parchment px-5 py-4 text-sm leading-relaxed text-ink">
                {item}
              </div>
            ))}
          </div>
        </SectionCard>
      </section>
    </PageShell>
  );
}
