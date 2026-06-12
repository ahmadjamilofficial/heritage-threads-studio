import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";
import { buildCanonicalLink, buildSeoMeta } from "@/lib/seo";
import { brandNarrative, cityStores } from "@/lib/site-data";
import fiazCeoAsset from "@/assets/team/fiaz-janjua-ceo.png.asset.json";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: buildSeoMeta({
      title: "About Janjua Tailors Gujranwala",
      description:
        "Learn about Janjua Tailors, the Gujranwala tailoring house known for bespoke suits, custom stitching, ceremonial menswear, and multi-generation craftsmanship.",
      path: "/about",
    }),
    links: [...(buildCanonicalLink("/about") ? [buildCanonicalLink("/about")!] : [])],
  }),
  component: AboutPage,
});

function AboutPage() {
  const store = cityStores[0];

  return (
    <PageShell>
      <section className="mx-auto max-w-[1200px] px-4 pt-4 md:px-5">
        <div className="grid overflow-hidden border border-border bg-[#120f0c] text-white lg:grid-cols-[0.9fr_1.1fr]">
          <div className="flex flex-col justify-end px-6 py-10 md:px-10 md:py-12">
            <div className="reveal text-[10px] uppercase tracking-[0.3em] text-[#bca27c]">About The House</div>
            <h1 className="reveal mt-5 max-w-[10ch] text-[32px] font-semibold leading-tight tracking-tight text-white md:text-[48px]" style={{ ["--reveal-delay" as string]: "80ms" }}>
              Three generations of inherited discipline
            </h1>
            <p className="reveal mt-6 max-w-[52ch] text-sm leading-7 text-white/72 md:text-base" style={{ ["--reveal-delay" as string]: "160ms" }}>
              Janjua Tailors began in the early 1900s with Hafiz Ahmad Janjua, continued under Fiaz Janjua as CEO, and now carries forward through Umair Fiaz Janjua as COO. The house does not only sell suits. It sells status, memory, and the feeling of something made with you in mind.
            </p>
            <div className="reveal mt-8 flex flex-wrap gap-3" style={{ ["--reveal-delay" as string]: "240ms" }}>
              <Link to="/experience" className="inline-flex items-center gap-2 border border-white bg-white px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#120f0c] transition hover:-translate-y-[1px] hover:bg-transparent hover:text-white">
                Brand Experience
                <ArrowRight size={14} strokeWidth={1.5} />
              </Link>
              <Link to="/vision" className="inline-flex border border-white/25 px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/80 transition hover:border-white hover:text-white">
                House Vision
              </Link>
            </div>
          </div>
          <div className="relative min-h-[320px] md:min-h-[620px]">
            <img src={brandNarrative.heroImage} alt="Janjua Tailors ceremonial craft" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,15,12,0.08)_0%,rgba(18,15,12,0.52)_100%)]" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-4 py-6 md:px-5 md:py-8">
        <div className="grid gap-px bg-border lg:grid-cols-3">
          {[
            {
              title: "Founding Generation",
              copy: "Hafiz Ahmad Janjua established the house in the early 1900s with tailoring built on trust, fit, and personal reputation.",
            },
            {
              title: "Second Generation",
              copy: "Fiaz Janjua, now CEO, sharpened the brand into a recognizable menswear house where craft and status work together.",
            },
            {
              title: "Third Generation",
              copy: "Umair Fiaz Janjua, COO, carries the house forward with a more modern luxury language without breaking lineage.",
            },
          ].map((item, index) => (
            <div key={item.title} className="reveal bg-white px-6 py-8" style={{ ["--reveal-delay" as string]: `${index * 100}ms` }}>
              <div className="text-[10px] uppercase tracking-[0.22em] text-[#8b6f42]">Legacy</div>
              <h2 className="mt-4 text-[22px] font-semibold text-[#1a1a1a]">{item.title}</h2>
              <p className="mt-4 text-sm leading-7 text-[#5b5853]">{item.copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-4 pb-8 md:px-5">
        <div className="grid gap-0 overflow-hidden border border-border bg-white lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative flex items-center justify-center bg-[#f4eee3] p-6 lg:p-8">
            <img
              src={fiazCeoAsset.url}
              alt="Fiaz Janjua, Chief Executive Officer of Janjua Tailors"
              loading="eager"
              className="block h-auto max-h-[640px] w-full max-w-[460px] object-contain"
            />
          </div>
          <div className="flex flex-col justify-center px-6 py-10 md:px-10 md:py-14">
            <div className="text-[10px] uppercase tracking-[0.3em] text-[#8b6f42]">Leadership</div>
            <h2 className="mt-4 text-[28px] font-semibold leading-tight text-[#1a1a1a] md:text-[40px]">
              Fiaz Janjua
            </h2>
            <p className="mt-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#8b6f42]">
              Chief Executive Officer · Janjua Tailors
            </p>
            <p className="mt-6 max-w-[58ch] text-sm leading-7 text-[#5b5853] md:text-base">
              The second generation steward of the house. Fiaz Janjua sharpened the brand from a respected
              neighbourhood tailoring shop into a recognisable Pakistani menswear name — one where craft,
              fit, and presence work together. Every measured silhouette, ceremonial sherwani, and pent-coat
              that leaves the atelier is signed off under his quiet, exacting standard.
            </p>
            <p className="mt-4 max-w-[58ch] text-sm leading-7 text-[#5b5853] md:text-base">
              Under his leadership the house continues to serve clients across Pakistan from its flagship on
              GT Road, Gondawala Chowk, Gujranwala.
            </p>
          </div>
        </div>
      </section>


      <section className="mx-auto grid max-w-[1200px] gap-6 px-4 pb-8 md:px-5 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="reveal border border-border bg-white px-6 py-8" style={{ ["--reveal-delay" as string]: "120ms" }}>
          <div className="text-[10px] uppercase tracking-[0.22em] text-[#8b6f42]">Differentiator</div>
          <h2 className="mt-4 text-[28px] font-semibold text-[#1a1a1a] md:text-[36px]">
            The house sells more than clothing
          </h2>
          <p className="mt-5 max-w-[60ch] text-sm leading-7 text-[#5b5853] md:text-base">
            In Pakistan, the difference is not only fabric or cut. It is what the garment lets the client feel. Janjua garments are built to communicate presence. They hold memory around weddings, gatherings, promotions, family obligations, and personal arrival.
          </p>
          <p className="mt-4 max-w-[60ch] text-sm leading-7 text-[#5b5853] md:text-base">
            That is why the house remains relevant across three generations. Men do not come only to buy a suit. They come for something that feels specifically theirs.
          </p>
        </div>
        <div className="reveal grid gap-px bg-border" style={{ ["--reveal-delay" as string]: "220ms" }}>
          {[
            { value: "3", label: "Generations carrying the house forward" },
            { value: "1900s", label: "Legacy beginning in the early twentieth century" },
            { value: "1", label: "Clear house promise: built for you specifically" },
          ].map((item) => (
            <div key={item.label} className="bg-[#f8f5f0] px-6 py-7">
              <div className="font-display text-4xl text-[#171411]">{item.value}</div>
              <div className="mt-2 text-sm leading-6 text-[#6b6560]">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-4 pb-12 md:px-5 md:pb-16">
        <div className="reveal border border-border bg-[#171411] px-6 py-8 text-white md:px-10 md:py-10" style={{ ["--reveal-delay" as string]: "140ms" }}>
          <div className="text-[10px] uppercase tracking-[0.22em] text-[#bca27c]">Visit The House</div>
          <div className="mt-4 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <h2 className="text-[28px] font-semibold text-white md:text-[36px]">{store.address}</h2>
              <p className="mt-4 text-sm leading-7 text-white/70">
                House appointments, fittings, and private consultations continue from the Gujranwala location.
              </p>
            </div>
            <Link to="/contact" className="inline-flex items-center gap-2 border border-white bg-white px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#171411] transition hover:-translate-y-[1px] hover:bg-transparent hover:text-white">
              Contact The House
              <ArrowRight size={14} strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
