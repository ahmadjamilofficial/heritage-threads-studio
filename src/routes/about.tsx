import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHero, PageShell, SectionCard } from "@/components/site/PageShell";
import { atelierFacts, brandNarrative, serviceBullets } from "@/lib/site-data";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About | Janjua Tailors" }] }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <PageShell>
      <PageHero eyebrow="About the house" title="A tailoring business built on repetition, patience, and finish" copy="The about page now speaks in the same brand voice as the storefront and can be expanded directly from the heritage material and journal system." />
      <section className="mx-auto grid max-w-[1400px] gap-8 px-5 py-12 md:px-10 lg:grid-cols-[1fr_0.9fr]">
        <SectionCard title="What Janjua does differently" copy="The workshop does not chase scale through generic output. It leans into better pattern balance, more disciplined finishing, and clearer order visibility.">
          <div className="grid gap-4 md:grid-cols-2">
            {serviceBullets.map((item) => (
              <div key={item} className="rounded-[1.5rem] border border-border/80 bg-parchment p-5 text-sm leading-relaxed text-ink">
                {item}
              </div>
            ))}
          </div>
        </SectionCard>
        <div className="overflow-hidden rounded-[2.2rem] border border-border/80">
          <img src={brandNarrative.heritageImage} alt="Tailoring craft at the Janjua atelier" className="h-full w-full object-cover" />
        </div>
      </section>
      <section className="mx-auto grid max-w-[1400px] grid-cols-2 gap-4 px-5 pb-24 md:grid-cols-4 md:px-10">
        {atelierFacts.map((fact) => (
          <div key={fact.value} className="rounded-[1.8rem] border border-border/80 bg-card p-6">
            <div className="text-4xl font-medium text-clay">{fact.value}</div>
            <div className="mt-2 text-sm text-stone">{fact.label}</div>
          </div>
        ))}
      </section>
      <div className="mx-auto max-w-[1400px] px-5 pb-24 md:px-10">
        <Link to="/bespoke" className="inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3 text-[11px] uppercase tracking-[0.22em] text-ivory btn-press hover:bg-clay hover:text-ink">
          Explore bespoke <ArrowRight size={14} strokeWidth={1.5} />
        </Link>
      </div>
    </PageShell>
  );
}
