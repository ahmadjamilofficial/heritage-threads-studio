import { createFileRoute } from "@tanstack/react-router";
import { PageHero, PageShell, SectionCard } from "@/components/site/PageShell";
import { policyBlocs } from "@/lib/site-data";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [{ title: "Terms | Janjua Tailors" }] }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <PageShell>
      <PageHero eyebrow="Terms" title="Terms of service" copy="These terms are framed for a tailoring business with seasonal lead times, hand-finished variations, and custom-order constraints." />
      <section className="mx-auto max-w-[1000px] px-5 py-12 md:px-10">
        <SectionCard title="Terms">
          <div className="space-y-4">
            {policyBlocs.terms.map((item) => (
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
