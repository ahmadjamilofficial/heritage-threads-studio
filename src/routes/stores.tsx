import { createFileRoute } from "@tanstack/react-router";
import { ContactDetails } from "@/components/site/ContactDetails";
import { PageHero, PageShell } from "@/components/site/PageShell";
import { cityStores } from "@/lib/site-data";

export const Route = createFileRoute("/stores")({
  head: () => ({ meta: [{ title: "Stores | Janjua Tailors" }] }),
  component: StoresPage,
});

function StoresPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Stores"
        title="Visit the house in person"
        copy="Our flagship location on GT Road, Gondawala Chowk, Gujranwala — fittings, consultations, and in-store purchases."
      />

      <section className="store-container space-y-6 py-6 md:py-8">
        {cityStores.map((store) => (
          <article key={store.city} className="border border-[#e5e5e5] bg-white p-5 md:p-6">
            <h2 className="text-[18px] font-semibold text-[#1a1a1a]">{store.city}</h2>
            <div className="mt-4">
              <ContactDetails variant="stack" />
            </div>
          </article>
        ))}
      </section>
    </PageShell>
  );
}
