import { createFileRoute } from "@tanstack/react-router";
import { ContactDetails } from "@/components/site/ContactDetails";
import { PageHero, PageShell } from "@/components/site/PageShell";
import { SeoJsonLd } from "@/components/site/SeoJsonLd";
import { buildCanonicalLink, buildSeoMeta, buildServiceSchema } from "@/lib/seo";
import { cityStores } from "@/lib/site-data";

export const Route = createFileRoute("/stores")({
  head: () => ({
    meta: buildSeoMeta({
      title: "Janjua Tailors Store in Gujranwala",
      description:
        "Visit Janjua Tailors on GT Road, Gondawala Chowk, Gujranwala for fittings, consultations, suit tailoring, wedding wear, and custom stitching.",
      path: "/stores",
    }),
    links: [...(buildCanonicalLink("/stores") ? [buildCanonicalLink("/stores")!] : [])],
  }),
  component: StoresPage,
});

function StoresPage() {
  return (
    <PageShell>
      <SeoJsonLd
        data={buildServiceSchema({
          name: "Janjua Tailors Gujranwala Store",
          description:
            "In-store fittings, suit tailoring, custom stitching, and menswear consultations at Janjua Tailors Gujranwala.",
          path: "/stores",
        })}
      />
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
