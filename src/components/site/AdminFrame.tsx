import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { adminModules } from "@/lib/site-data";

export function AdminFrame({
  title,
  copy,
  userEmail,
  children,
  onSignOut,
}: {
  title: string;
  copy: string;
  userEmail?: string;
  children: ReactNode;
  onSignOut?: () => void;
}) {
  return (
    <div className="min-h-screen bg-parchment">
      <header className="border-b border-border bg-ivory">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-6 px-5 py-5 md:px-10">
          <BrandLogo compact />
          <div className="flex items-center gap-6">
            {userEmail ? <span className="kicker">{userEmail}</span> : null}
            {onSignOut ? (
              <button onClick={onSignOut} className="text-[11px] uppercase tracking-[0.22em] underline-gold">
                Sign out
              </button>
            ) : null}
          </div>
        </div>
        <div className="mx-auto flex max-w-[1400px] flex-wrap gap-2 px-5 pb-5 md:px-10">
          {adminModules.map((module) => (
            <Link
              key={module.label}
              to={module.href}
              className="rounded-full border border-border bg-card px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-ink hover:border-clay hover:text-clay"
            >
              {module.label}
            </Link>
          ))}
        </div>
      </header>

      <main className="mx-auto max-w-[1400px] px-5 py-12 md:px-10">
        <div className="mb-10 max-w-3xl">
          <div className="eyebrow mb-2">Admin</div>
          <h1 className="display-md text-ink">{title}</h1>
          <p className="mt-4 text-base leading-relaxed text-stone">{copy}</p>
        </div>
        {children}
      </main>
    </div>
  );
}
