import { createFileRoute } from "@tanstack/react-router";
import { PageHero, PageShell, SectionCard } from "@/components/site/PageShell";
import { policyBlocs } from "@/lib/site-data";

export const Route = createFileRoute("/sizing")({
  head: () => ({ meta: [{ title: "Sizing | Janjua Tailors" }] }),
  component: SizingPage,
});

function SizingPage() {
  return (
    <PageShell>
      <PageHero eyebrow="Sizing" title="Fit guidance before you order" copy="This page prepares the customer for a smoother first order and can be expanded later with measurement visuals or saved profile data." />
      <section className="mx-auto max-w-[1000px] px-5 py-12 md:px-10">
        <SectionCard title="Sizing guide">
          <div className="space-y-4">
            {policyBlocs.sizing.map((item) => (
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
