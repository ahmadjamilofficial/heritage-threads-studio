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
    <section className="border-b border-[#ececec] bg-white">
      <div className="site-shell grid min-h-[220px] gap-8 px-4 py-10 md:px-8 md:py-12 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="flex flex-col justify-end">
          <div className="mb-4 inline-flex items-center gap-3">
            <span className="h-px w-12 bg-[#b38a47]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#8b6f42]">{eyebrow}</span>
          </div>
          <h1 className="max-w-4xl font-display text-[2rem] font-semibold leading-none tracking-[0.02em] text-[#1f1d1a] md:text-[3.4rem]">{title}</h1>
          <p className="mt-5 max-w-[62ch] text-[13px] leading-6 text-[#5b5853] md:text-[15px]">{copy}</p>
          {actions ? <div className="mt-7 flex flex-wrap gap-3">{actions}</div> : null}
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
    <section className="border border-[#e6e0d8] bg-white p-5 md:p-6">
      <div className="max-w-2xl">
        <h2 className="font-display text-[1.65rem] font-semibold tracking-[0.02em] text-[#1f1d1a] md:text-[2rem]">{title}</h2>
        {copy ? <p className="mt-3 text-[13px] leading-6 text-[#5b5853] md:text-[15px]">{copy}</p> : null}
      </div>
      {children ? <div className="mt-6">{children}</div> : null}
    </section>
  );
}
