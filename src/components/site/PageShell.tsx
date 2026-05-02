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
    <section className="border-b border-border bg-gradient-to-br from-ivory via-parchment to-[#efe4d4]">
      <div className="mx-auto grid min-h-[52dvh] max-w-[1400px] gap-10 px-5 py-16 md:px-10 md:py-24 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="flex flex-col justify-end">
          <div className="mb-5 inline-flex items-center gap-3">
            <span className="h-px w-12 bg-clay" />
            <span className="eyebrow">{eyebrow}</span>
          </div>
          <h1 className="max-w-4xl text-4xl font-medium leading-none tracking-tight text-ink md:text-6xl">{title}</h1>
          <p className="mt-6 max-w-[65ch] text-base leading-relaxed text-stone md:text-lg">{copy}</p>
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
    <section className="rounded-[2rem] border border-border/80 bg-card p-6 shadow-[0_20px_40px_-28px_rgba(23,19,17,0.35)] md:p-8">
      <div className="max-w-2xl">
        <h2 className="text-2xl font-medium tracking-tight text-ink md:text-3xl">{title}</h2>
        {copy ? <p className="mt-3 text-base leading-relaxed text-stone">{copy}</p> : null}
      </div>
      {children ? <div className="mt-8">{children}</div> : null}
    </section>
  );
}
