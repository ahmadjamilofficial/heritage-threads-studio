import { createFileRoute } from "@tanstack/react-router";
import { PageHero, PageShell, SectionCard } from "@/components/site/PageShell";
import { policyBlocs } from "@/lib/site-data";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [{ title: "Privacy | Janjua Tailors" }] }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <PageShell>
      <PageHero eyebrow="Privacy" title="How client information is handled" copy="The privacy page now matches the store and admin visual system while staying readable as a policy surface." />
      <section className="mx-auto max-w-[1000px] px-5 py-12 md:px-10">
        <SectionCard title="Privacy policy">
          <div className="space-y-4">
            {policyBlocs.privacy.map((item) => (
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
