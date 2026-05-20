import { Link } from "@tanstack/react-router";
import { SizeChart } from "@/components/commerce/SizeChart";
import { PageHero, PageShell, SectionCard } from "@/components/site/PageShell";
import { ContactDetails } from "@/components/site/ContactDetails";
import { SIZE_GUIDE_INTRO } from "@/lib/size-guide";

export function SizeGuideContent() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Size Guide"
        title="Find your fit before you order"
        copy={SIZE_GUIDE_INTRO.copy}
        actions={
          <Link to="/contact" className="btn-store-primary">
            Contact For Sizing Help
          </Link>
        }
      />

      <section className="store-container space-y-5 py-6 md:py-8">
        <SectionCard
          title={SIZE_GUIDE_INTRO.title}
          copy="All measurements below are finished garment measurements in inches. Swipe tables on mobile to view every size."
        >
          <div className="grid gap-3 sm:grid-cols-2">
            {SIZE_GUIDE_INTRO.steps.map((step) => {
              const [label, description] = step.split(": ");
              return (
                <div key={label} className="border border-[#e5e5e5] bg-[#fafafa] px-3 py-3 sm:px-4">
                  <div className="text-[9px] font-bold uppercase tracking-[0.14em] text-brand">{label}</div>
                  <p className="mt-1.5 text-[12px] leading-[1.6] text-[#555555]">{description}</p>
                </div>
              );
            })}
          </div>
        </SectionCard>

        <SectionCard title="Finished Garment Measurements" copy="Choose one size up if you are between sizes.">
          <SizeChart />
          <p className="mt-4 text-[12px] leading-[1.6] text-[#555555]">
            For custom sizing, contact us before placing your order.
          </p>
        </SectionCard>

        <SectionCard title="Need help with sizing?">
          <ContactDetails variant="card" />
        </SectionCard>
      </section>
    </PageShell>
  );
}
