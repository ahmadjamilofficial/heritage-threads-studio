import { Outlet, createFileRoute, Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";
import { isPrivilegedAdminEmail, useAuth } from "@/contexts/AuthContext";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { adminModules } from "@/lib/site-data";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin | Janjua Tailors" }] }),
  component: Admin,
});

function Admin() {
  const { user, isAdmin, loading, signOut } = useAuth();
  const effectiveAdmin = isAdmin || isPrivilegedAdminEmail(user?.email);
  const nav = useNavigate();
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    if (!loading && !user) nav({ to: "/auth" });
    if (!loading && user && !effectiveAdmin) nav({ to: "/" });
  }, [user, effectiveAdmin, loading, nav]);

  if (loading || !user || !effectiveAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-parchment">
        <div className="italic text-stone">Loading atelier...</div>
      </div>
    );
  }

  if (pathname !== "/admin") {
    return <Outlet />;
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
          Manage products, collections, sales, articles, and the orders moving through your workshop.
        </p>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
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
          <h2 className="display-md text-ivory">Admin routes are now mounted correctly.</h2>
          <p className="mt-3 max-w-2xl text-ivory/60">
            The admin route now behaves as a layout gate for nested pages, so product, collection, sales, journal, and order modules can render instead of failing to open.
          </p>
        </div>
      </main>
    </div>
  );
}
