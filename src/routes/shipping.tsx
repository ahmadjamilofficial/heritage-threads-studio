import { createFileRoute } from "@tanstack/react-router";
import { PageHero, PageShell, SectionCard } from "@/components/site/PageShell";
import { policyBlocs } from "@/lib/site-data";

export const Route = createFileRoute("/shipping")({
  head: () => ({ meta: [{ title: "Shipping | Janjua Tailors" }] }),
  component: ShippingPage,
});

function ShippingPage() {
  return (
    <PolicyPage title="Shipping policy" eyebrow="Care" items={policyBlocs.shipping} />
  );
}

function PolicyPage({ title, eyebrow, items }: { title: string; eyebrow: string; items: string[] }) {
  return (
    <PageShell>
      <PageHero eyebrow={eyebrow} title={title} copy="Site-policy pages now share the same high-end structure instead of falling back to default text pages." />
      <section className="mx-auto max-w-[1000px] px-5 py-12 md:px-10">
        <SectionCard title={title}>
          <div className="space-y-4">
            {items.map((item) => (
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
