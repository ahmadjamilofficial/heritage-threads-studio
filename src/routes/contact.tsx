import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { ContactDetails } from "@/components/site/ContactDetails";
import { PageHero, PageShell } from "@/components/site/PageShell";
import { buildCanonicalLink, buildSeoMeta } from "@/lib/seo";
import { STORE_CONTACT } from "@/lib/store-contact";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: buildSeoMeta({
      title: "Contact Janjua Tailors Gujranwala",
      description:
        "Call or visit Janjua Tailors in Gujranwala for bespoke suits, tailoring appointments, custom stitching, and menswear consultations.",
      path: "/contact",
    }),
    links: [...(buildCanonicalLink("/contact") ? [buildCanonicalLink("/contact")!] : [])],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Contact"
        title="Visit, call, or begin your next fitting"
        copy="The house is available for consultations, fittings, seasonal purchases, and repeat-client orders from Gujranwala."
        actions={
          <a href={STORE_CONTACT.phoneHref} className="btn-store-primary">
            Call The House
          </a>
        }
      />

      <section className="store-container py-6 md:py-8">
        <ContactDetails variant="card" />
      </section>

      <section className="store-container pb-10">
        <div className="border border-[#e5e5e5] bg-white px-5 py-6 md:px-8">
          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-brand">House Note</p>
          <h2 className="mt-2 text-[22px] font-semibold tracking-tight text-[#1a1a1a] md:text-[26px]">
            Tailoring should feel personal from the first contact
          </h2>
          <p className="mt-3 max-w-[58ch] text-[12px] leading-[1.65] text-[#555555]">
            Whether the requirement is wedding dressing, seasonal fabrics, a complete suit, or a repeat garment built from saved preferences, the conversation begins directly with the house.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <a href={STORE_CONTACT.phoneHref} className="btn-store-primary">
              Call Now
            </a>
            <Link to="/stores" className="btn-store-outline inline-flex items-center gap-2">
              Store Page
              <ArrowRight size={14} strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
