import { createFileRoute } from "@tanstack/react-router";
import { PageHero, PageShell, SectionCard } from "@/components/site/PageShell";
import { cityStores } from "@/lib/site-data";

export const Route = createFileRoute("/stores")({
  head: () => ({ meta: [{ title: "Stores | Janjua Tailors" }] }),
  component: StoresPage,
});

function StoresPage() {
  return (
    <PageShell>
      <PageHero eyebrow="Stores" title="Visit the house in person" copy="Each location page can later be wired to richer store content, map embeds, and appointment handling. For now the structure, hierarchy, and styling are all in place." />
      <section className="mx-auto max-w-[1400px] px-5 py-12 md:px-10">
        <div className="grid gap-6 md:grid-cols-3">
          {cityStores.map((store) => (
            <SectionCard key={store.city} title={store.city} copy={store.address}>
              <div className="space-y-3 text-sm text-stone">
                <p>{store.phone}</p>
                <p>{store.hours}</p>
              </div>
            </SectionCard>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
