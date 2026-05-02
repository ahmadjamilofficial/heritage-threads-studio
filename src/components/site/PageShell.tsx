import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </>
  );
}

export function PageHero({
  eyebrow,
  title,
  copy,
  actions,
}: {
  eyebrow: string;
  title: ReactNode;
  copy: string;
  actions?: ReactNode;
}) {
  return (
    <section className="border-b border-[#e6e0d8] bg-[#f6f1ea]">
      <div className="mx-auto grid min-h-[280px] max-w-[1200px] gap-10 px-5 py-14 md:px-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="flex flex-col justify-end">
          <div className="mb-5 inline-flex items-center gap-3">
            <span className="h-px w-12 bg-[#b38a47]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#8b6f42]">{eyebrow}</span>
          </div>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-none tracking-[0.02em] text-[#1f1d1a] md:text-6xl">{title}</h1>
          <p className="mt-6 max-w-[65ch] text-sm leading-7 text-[#5b5853] md:text-base">{copy}</p>
          {actions ? <div className="mt-10 flex flex-wrap gap-3">{actions}</div> : null}
        </div>
        <div className="hidden lg:block" />
      </div>
    </section>
  );
}

export function SectionCard({
  title,
  copy,
  children,
}: {
  title: string;
  copy?: string;
  children?: ReactNode;
}) {
  return (
    <section className="border border-[#e6e0d8] bg-white p-6 md:p-8">
      <div className="max-w-2xl">
        <h2 className="font-display text-2xl font-semibold tracking-[0.02em] text-[#1f1d1a] md:text-3xl">{title}</h2>
        {copy ? <p className="mt-3 text-sm leading-7 text-[#5b5853] md:text-base">{copy}</p> : null}
      </div>
      {children ? <div className="mt-8">{children}</div> : null}
    </section>
  );
}
