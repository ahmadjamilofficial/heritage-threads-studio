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
    <section className="border-b border-[#e5e5e5] bg-white">
      <div className="store-container grid min-h-[180px] gap-6 py-8 md:py-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="flex flex-col justify-end">
          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-brand">{eyebrow}</p>
          <h1 className="mt-2 max-w-4xl text-[22px] font-medium leading-tight tracking-tight text-[#1a1a1a] md:text-[28px]">
            {title}
          </h1>
          <p className="mt-4 max-w-[62ch] text-[13px] leading-[1.7] text-[#555555] md:text-[14px]">{copy}</p>
          {actions ? <div className="mt-6 flex flex-wrap gap-3">{actions}</div> : null}
        </div>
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
    <section className="border border-[#e5e5e5] bg-white p-5 md:p-6">
      <div className="max-w-2xl">
        <h2 className="text-[22px] font-medium tracking-tight text-[#1a1a1a] md:text-[26px]">{title}</h2>
        {copy ? <p className="mt-3 text-[13px] leading-[1.7] text-[#555555] md:text-[14px]">{copy}</p> : null}
      </div>
      {children ? <div className="mt-6">{children}</div> : null}
    </section>
  );
}
