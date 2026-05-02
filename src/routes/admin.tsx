import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { adminModules } from "@/lib/site-data";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin | Janjua Tailors" }] }),
  component: Admin,
});

function Admin() {
  const { user, isAdmin, loading, signOut } = useAuth();
  const nav = useNavigate();

  useEffect(() => {
    if (!loading && !user) nav({ to: "/auth" });
    if (!loading && user && !isAdmin) nav({ to: "/" });
  }, [user, isAdmin, loading, nav]);

  if (loading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-parchment">
        <div className="italic text-stone">Loading atelier...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-parchment">
      <header className="flex items-center justify-between border-b border-border bg-ivory px-8 py-5">
        <BrandLogo compact />
        <div className="flex items-center gap-6">
          <span className="kicker">{user.email}</span>
          <button onClick={signOut} className="text-[11px] uppercase tracking-[0.22em] underline-gold">
            Sign out
          </button>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-8 py-12">
        <div className="eyebrow mb-2">Atelier Console</div>
        <h1 className="display-lg text-ink">Welcome back.</h1>
        <p className="mt-3 max-w-xl text-stone">
          Manage products, sales, articles, and the orders moving through your workshop.
        </p>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {adminModules.map((module) => (
            <Link key={module.label} to={module.href} className="group block rounded-[1.8rem] border border-border bg-ivory p-6 btn-press hover:border-clay">
              <div className="eyebrow mb-3">Module</div>
              <div className="font-display text-2xl text-ink">{module.label}</div>
              <div className="mt-1 text-sm text-stone">{module.note}</div>
              <div className="mt-6 inline-block text-[11px] uppercase tracking-[0.22em] text-clay underline-gold">Open →</div>
            </Link>
          ))}
        </div>

        <div className="mt-16 rounded-[2rem] bg-ink p-8 text-ivory">
          <div className="eyebrow mb-2 text-gold-soft">Operations overview</div>
          <h2 className="display-md text-ivory">Backend wired. Storefront live. Admin door open.</h2>
          <p className="mt-3 max-w-2xl text-ivory/60">
            Database, auth, and storage are provisioned. The modules linked below now have dedicated pages and a consistent admin shell so you can keep expanding each workflow without rebuilding the interface structure.
          </p>
        </div>
      </main>
    </div>
  );
}
