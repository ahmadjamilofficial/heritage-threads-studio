import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";
import { brandNarrative } from "@/lib/site-data";

export const Route = createFileRoute("/vision")({
  head: () => ({ meta: [{ title: "Vision | Janjua Tailors" }] }),
  component: VisionPage,
});

function VisionPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-[1200px] px-4 pt-4 md:px-5">
        <div className="relative overflow-hidden border border-border">
          <img src={brandNarrative.heroImage} alt="Janjua Tailors future vision" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(15,13,11,0.84)_0%,rgba(15,13,11,0.4)_46%,rgba(15,13,11,0.14)_100%)]" />
          <div className="relative z-10 px-6 py-12 text-white md:px-10 md:py-16">
            <div className="reveal text-[10px] uppercase tracking-[0.3em] text-[#bca27c]">Vision</div>
            <h1 className="reveal mt-5 max-w-[10ch] font-display text-5xl font-semibold uppercase leading-[0.88] tracking-[-0.03em] md:text-7xl" style={{ ["--reveal-delay" as string]: "80ms" }}>
              Carry the house forward without losing its hand
            </h1>
            <p className="reveal mt-6 max-w-[54ch] text-sm leading-7 text-white/74 md:text-base" style={{ ["--reveal-delay" as string]: "160ms" }}>
              The vision under Umair Fiaz Janjua is not to erase heritage in the name of scale. It is to refine the house into a stronger luxury brand where legacy, tailoring, design discipline, and cultural relevance continue together.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-4 py-6 md:px-5">
        <div className="grid gap-6 lg:grid-cols-[0.88fr_1.12fr]">
          <div className="reveal border border-border bg-[#f8f5f0] px-6 py-8" style={{ ["--reveal-delay" as string]: "80ms" }}>
            <div className="text-[10px] uppercase tracking-[0.22em] text-[#8b6f42]">Future Direction</div>
            <h2 className="mt-4 font-display text-4xl font-semibold uppercase text-[#171411] md:text-5xl">
              A luxury house with a local soul
            </h2>
            <p className="mt-5 text-sm leading-7 text-[#5b5853] md:text-base">
              Janjua can grow without becoming generic. The future lies in stronger collection language, clearer house storytelling, and a more deliberate presentation of menswear as identity rather than inventory.
            </p>
          </div>
          <div className="grid gap-px bg-border">
            {[
              "Preserve the authority of custom tailoring while modernizing presentation.",
              "Build seasonal pages and campaign storytelling that feel like a luxury house, not a catalog wall.",
              "Keep intergenerational trust central so the brand remains personal across families.",
              "Position Janjua as a Pakistani menswear house with stature, not just a local tailoring shop.",
            ].map((item, index) => (
              <div key={item} className="reveal bg-white px-6 py-6 text-sm leading-7 text-[#5b5853]" style={{ ["--reveal-delay" as string]: `${120 + index * 80}ms` }}>
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-4 pb-12 md:px-5 md:pb-16">
        <div className="reveal grid gap-px border border-border bg-border md:grid-cols-3" style={{ ["--reveal-delay" as string]: "150ms" }}>
          {[
            { title: "Heritage", copy: "Keep the founding spirit of Hafiz Ahmad Janjua visible in every generation." },
            { title: "Authority", copy: "Let Fiaz Janjua's stewardship continue to define trust, seriousness, and social weight." },
            { title: "Progress", copy: "Use Umair Fiaz Janjua's direction to modernize the house without flattening its character." },
          ].map((item) => (
            <div key={item.title} className="bg-white px-6 py-8">
              <div className="text-[10px] uppercase tracking-[0.22em] text-[#8b6f42]">{item.title}</div>
              <p className="mt-4 text-sm leading-7 text-[#5b5853]">{item.copy}</p>
            </div>
          ))}
        </div>
        <div className="mt-8">
          <Link to="/about" className="inline-flex items-center gap-2 border border-[#171411] px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#171411] transition hover:-translate-y-[1px] hover:bg-[#171411] hover:text-white">
            Return To Legacy
            <ArrowRight size={14} strokeWidth={1.5} />
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
