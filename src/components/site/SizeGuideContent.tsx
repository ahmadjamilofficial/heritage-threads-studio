import { Link } from "@tanstack/react-router";
import { PageHero, PageShell, SectionCard } from "@/components/site/PageShell";
import { SizeChart } from "@/components/commerce/SizeChart";
import { SIZE_GUIDE_INTRO } from "@/lib/size-guide";

export function SizeGuideContent() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Size Guide"
        title="Find your fit before you order"
        copy={SIZE_GUIDE_INTRO.copy}
        actions={(
          <Link
            to="/contact"
            className="inline-flex items-center justify-center border border-[#1f1d1a] bg-[#1f1d1a] px-5 py-3 text-[10px] font-bold uppercase tracking-[0.18em] text-white transition hover:bg-[#9c7c48] hover:border-[#9c7c48]"
          >
            Contact For Sizing Help
          </Link>
        )}
      />

      <section className="mx-auto max-w-[1160px] space-y-6 px-4 py-8 md:px-8 md:py-10">
        <SectionCard title={SIZE_GUIDE_INTRO.title} copy="All measurements below are finished garment measurements in inches and reflect the final garment, not body-only dimensions.">
          <div className="grid gap-4 md:grid-cols-2">
            {SIZE_GUIDE_INTRO.steps.map((step) => {
              const [label, description] = step.split(": ");
              return (
                <div key={label} className="border border-[#e6e0d8] bg-[#fbf8f4] px-4 py-4">
                  <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8b6f42]">{label}</div>
                  <p className="mt-2 text-[13px] leading-6 text-[#5b5853]">{description}</p>
                </div>
              );
            })}
          </div>
        </SectionCard>

        <SectionCard title="Finished Garment Measurements" copy="Choose one size up if you are between sizes. Sizes can vary slightly between collections due to fabric weight and cut.">
          <SizeChart />
          <p className="mt-5 text-[13px] leading-6 text-[#5b5853]">
            For custom sizing, please contact us before placing your order so we can guide you on the best starting size and any measurement notes worth adding.
          </p>
        </SectionCard>
      </section>
    </PageShell>
  );
}
