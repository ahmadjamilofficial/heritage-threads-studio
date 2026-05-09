import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";
import { brandNarrative } from "@/lib/site-data";

export const Route = createFileRoute("/experience")({
  head: () => ({ meta: [{ title: "Experience | Janjua Tailors" }] }),
  component: ExperiencePage,
});

function ExperiencePage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-[1200px] px-4 pt-4 md:px-5">
        <div className="grid overflow-hidden border border-border bg-white lg:grid-cols-[1.02fr_0.98fr]">
          <div className="relative min-h-[320px] md:min-h-[620px]">
            <img src={brandNarrative.heritageImage} alt="Janjua Tailors house experience" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(23,20,17,0.1)_0%,rgba(23,20,17,0.52)_100%)]" />
          </div>
          <div className="flex flex-col justify-end bg-[#f8f5f0] px-6 py-10 md:px-10 md:py-12">
            <div className="reveal text-[10px] uppercase tracking-[0.3em] text-[#8b6f42]">Experience</div>
            <h1 className="reveal mt-5 max-w-[10ch] font-display text-5xl font-semibold uppercase leading-[0.88] tracking-[-0.03em] text-[#171411] md:text-7xl" style={{ ["--reveal-delay" as string]: "80ms" }}>
              What the client actually buys
            </h1>
            <p className="reveal mt-6 max-w-[52ch] text-sm leading-7 text-[#5b5853] md:text-base" style={{ ["--reveal-delay" as string]: "160ms" }}>
              The house experience is not transactional. It is built around being seen properly, being measured seriously, and leaving with a garment that feels socially precise. Janjua does not push volume. It builds a certain confidence around the wearer.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-4 py-6 md:px-5">
        <div className="grid gap-px bg-border md:grid-cols-2">
          {[
            {
              title: "Arrival",
              copy: "The first impression is restraint. Fabric, proportion, and purpose are discussed before any pressure to buy.",
            },
            {
              title: "Measurement",
              copy: "Measurements are treated as identity, not a checklist. The house reads posture, stance, shoulder line, and intended presence.",
            },
            {
              title: "Construction",
              copy: "The garment is shaped around the person so the result feels authored, not merely fitted.",
            },
            {
              title: "Delivery",
              copy: "When the client receives the garment, the outcome should feel like status translated into fabric and finish.",
            },
          ].map((item, index) => (
            <div key={item.title} className="reveal bg-white px-6 py-8 md:px-8" style={{ ["--reveal-delay" as string]: `${index * 90}ms` }}>
              <div className="text-[10px] uppercase tracking-[0.22em] text-[#8b6f42]">House Ritual</div>
              <h2 className="mt-4 font-display text-3xl font-semibold uppercase text-[#171411]">{item.title}</h2>
              <p className="mt-4 text-sm leading-7 text-[#5b5853]">{item.copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-4 pb-12 md:px-5 md:pb-16">
        <div className="reveal border border-border bg-[#171411] px-6 py-8 text-white md:px-10 md:py-10" style={{ ["--reveal-delay" as string]: "140ms" }}>
          <div className="text-[10px] uppercase tracking-[0.22em] text-[#bca27c]">House Positioning</div>
          <h2 className="mt-4 max-w-[16ch] font-display text-4xl font-semibold uppercase md:text-5xl">
            In Pakistan, the difference is emotional precision
          </h2>
          <p className="mt-5 max-w-[58ch] text-sm leading-7 text-white/72 md:text-base">
            Many stores sell formalwear. Fewer sell the sensation of being appropriately elevated for your moment. That difference is where Janjua lives.
          </p>
          <div className="mt-8">
            <Link to="/contact" className="inline-flex items-center gap-2 border border-white bg-white px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#171411] transition hover:-translate-y-[1px] hover:bg-transparent hover:text-white">
              Book A Visit
              <ArrowRight size={14} strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
