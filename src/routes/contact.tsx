import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Phone, MapPin, Clock3, Mail } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";
import { cityStores } from "@/lib/site-data";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact | Janjua Tailors" }] }),
  component: ContactPage,
});

function ContactPage() {
  const store = cityStores[0];

  return (
    <PageShell>
      <section className="mx-auto max-w-[1200px] px-4 pt-4 md:px-5">
        <div className="grid overflow-hidden border border-border bg-[#171411] text-white lg:grid-cols-[0.92fr_1.08fr]">
          <div className="flex flex-col justify-end px-6 py-10 md:px-10 md:py-12">
            <div className="reveal text-[10px] uppercase tracking-[0.3em] text-[#bca27c]">Contact</div>
            <h1 className="reveal mt-5 max-w-[10ch] font-display text-5xl font-semibold uppercase leading-[0.88] tracking-[-0.03em] md:text-7xl" style={{ ["--reveal-delay" as string]: "80ms" }}>
              Visit, call, or begin your next fitting
            </h1>
            <p className="reveal mt-6 max-w-[52ch] text-sm leading-7 text-white/72 md:text-base" style={{ ["--reveal-delay" as string]: "160ms" }}>
              The house remains available for consultations, fittings, seasonal purchases, and repeat-client orders from Gujranwala.
            </p>
            <div className="reveal mt-8" style={{ ["--reveal-delay" as string]: "220ms" }}>
              <a href="#house-details" className="inline-flex items-center gap-2 border border-white bg-white px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#171411] transition hover:-translate-y-[1px] hover:bg-transparent hover:text-white">
                View Details
                <ArrowRight size={14} strokeWidth={1.5} />
              </a>
            </div>
          </div>
          <div className="bg-[#f8f5f0] px-6 py-8 text-[#171411] md:px-10 md:py-10" id="house-details">
            <div className="grid gap-px bg-border">
              {[
                { icon: MapPin, label: "Address", value: store.address },
                { icon: Phone, label: "Phone", value: store.phone },
                { icon: Clock3, label: "Hours", value: store.hours },
                { icon: Mail, label: "Email", value: "Janjuatailorss@gmail.com" },
              ].map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="reveal flex items-start gap-4 bg-white px-5 py-6" style={{ ["--reveal-delay" as string]: `${100 + index * 80}ms` }}>
                    <div className="flex h-10 w-10 items-center justify-center border border-border">
                      <Icon size={16} strokeWidth={1.5} />
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.22em] text-[#8b6f42]">{item.label}</div>
                      <div className="mt-2 text-sm leading-7 text-[#5b5853]">{item.value}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-4 py-6 md:px-5">
        <div className="reveal border border-border bg-white px-6 py-8 md:px-10 md:py-10" style={{ ["--reveal-delay" as string]: "120ms" }}>
          <div className="text-[10px] uppercase tracking-[0.22em] text-[#8b6f42]">House Note</div>
          <h2 className="mt-4 max-w-[15ch] font-display text-4xl font-semibold uppercase text-[#171411] md:text-5xl">
            Tailoring should feel personal from the first contact
          </h2>
          <p className="mt-5 max-w-[58ch] text-sm leading-7 text-[#5b5853] md:text-base">
            Whether the requirement is wedding dressing, seasonal fabrics, a complete suit, or a repeat garment built from saved preferences, the conversation begins directly with the house.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`tel:${store.phone.replace(/\s+/g, "")}`} className="inline-flex items-center gap-2 border border-[#171411] px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#171411] transition hover:-translate-y-[1px] hover:bg-[#171411] hover:text-white">
              Call The House
            </a>
            <Link to="/stores" className="inline-flex items-center gap-2 border border-border px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#5b5853] transition hover:border-[#171411] hover:text-[#171411]">
              Store Page
              <ArrowRight size={14} strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
