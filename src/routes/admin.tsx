import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin — Janjua Tailors" }] }),
  component: Admin,
});

function Admin() {
  const { user, isAdmin, loading, signOut } = useAuth();
  const nav = useNavigate();

  useEffect(() => {
    if (!loading && !user) nav({ to: "/auth" });
    if (!loading && user && !isAdmin) nav({ to: "/" });
  }, [user, isAdmin, loading, nav]);

  if (loading || !user) return <div className="min-h-screen flex items-center justify-center bg-parchment"><div className="font-serif-jt italic text-stone">Loading atelier…</div></div>;

  return (
    <div className="min-h-screen bg-parchment">
      <header className="border-b border-border bg-ivory px-8 py-5 flex items-center justify-between">
        <Link to="/" className="font-display text-2xl text-ink">Janjua · Atelier</Link>
        <div className="flex items-center gap-6">
          <span className="kicker">{user.email}</span>
          <button onClick={signOut} className="text-[11px] tracking-[0.22em] uppercase underline-gold">Sign out</button>
        </div>
      </header>
      <main className="px-8 py-12 max-w-6xl mx-auto">
        <div className="eyebrow mb-2">Atelier Console</div>
        <h1 className="display-lg text-ink">Welcome back.</h1>
        <p className="font-serif-jt italic text-stone mt-3 max-w-xl">
          Manage products, sales, articles and the orders moving through your workshop.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
          {[
            ["Products", "Catalog · variants · imagery", "/admin/products"],
            ["Orders", "Phase tracking · history", "/admin/orders"],
            ["Sales", "Promotions · campaigns", "/admin/sales"],
            ["Journal", "Articles · news", "/admin/articles"],
          ].map(([t, d, href]) => (
            <Link key={t} to={href} className="group block p-6 bg-ivory border border-border hover:border-gold btn-press">
              <div className="eyebrow mb-3">Module</div>
              <div className="font-display text-2xl text-ink">{t}</div>
              <div className="font-serif-jt italic text-stone text-sm mt-1">{d}</div>
              <div className="mt-6 text-[11px] tracking-[0.22em] uppercase text-gold underline-gold inline-block">Open →</div>
            </Link>
          ))}
        </div>

        <div className="mt-16 p-8 bg-ink text-ivory">
          <div className="eyebrow text-gold-soft mb-2">Phase one delivered</div>
          <h2 className="display-md text-ivory">Backend wired. Storefront live. Admin door open.</h2>
          <p className="font-serif-jt italic text-ivory/60 mt-3 max-w-2xl">
            Database, auth and storage are provisioned. The remaining modules — product CRUD with image upload, sales banners, article editor, orders board with phase updates, full cart & checkout, and the customer order-tracking timeline — will come in the next iteration so each can be reviewed properly.
          </p>
        </div>
      </main>
    </div>
  );
}
