import { createFileRoute } from "@tanstack/react-router";
import { PageHero, PageShell, SectionCard } from "@/components/site/PageShell";

export const Route = createFileRoute("/bespoke")({
  head: () => ({ meta: [{ title: "Bespoke | Janjua Tailors" }] }),
  component: BespokePage,
});

function BespokePage() {
  return (
    <PageShell>
      <PageHero eyebrow="Bespoke" title="From consultation to final pressing" copy="The bespoke page now gives the atelier a proper process narrative instead of sending formalwear traffic into generic collection copy." />
      <section className="mx-auto grid max-w-[1400px] gap-6 px-5 py-12 md:grid-cols-3 md:px-10">
        {[
          ["01 Consultation", "Fabric direction, silhouette preferences, and delivery timing are settled before any cutting starts."],
          ["02 Measurement", "Measurements are saved against the account flow so repeat orders and family event commissions stay consistent."],
          ["03 Fittings", "The atelier can guide the client through trial balance, sleeve break, trouser width, and ceremonial proportion."],
        ].map(([title, copy]) => (
          <SectionCard key={title} title={title} copy={copy} />
        ))}
      </section>
    </PageShell>
  );
}
