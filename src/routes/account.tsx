import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PageHero, PageShell, SectionCard } from "@/components/site/PageShell";
import { isPrivilegedAdminEmail, useAuth } from "@/contexts/AuthContext";
import { accountHighlights } from "@/lib/site-data";
import { readBrowserAccessKey, readOrdersForCustomer, type StoredOrder } from "@/lib/order-store";
import { formatPKR } from "@/lib/constants";

export const Route = createFileRoute("/account")({
  head: () => ({ meta: [{ title: "My Account | Janjua Tailors" }] }),
  component: AccountPage,
});

function AccountPage() {
  const { user, loading, signOut, isAdmin } = useAuth();
  const effectiveAdmin = isAdmin || isPrivilegedAdminEmail(user?.email);
  const nav = useNavigate();

  useEffect(() => {
    if (!loading && !user) nav({ to: "/auth" });
    if (!loading && user && effectiveAdmin) nav({ to: "/admin" });
  }, [effectiveAdmin, loading, nav, user]);

  const [orders, setOrders] = useState<StoredOrder[]>([]);

  useEffect(() => {
    const browserAccessKey = readBrowserAccessKey();
    if (!user?.email && !browserAccessKey) {
      setOrders([]);
      return;
    }
    setOrders(
      readOrdersForCustomer({
        customerEmail: user?.email,
        browserAccessKey,
      }),
    );
  }, [user?.email]);

  if (loading || !user || effectiveAdmin) {
    return <div className="flex min-h-screen items-center justify-center bg-parchment text-stone">Loading account...</div>;
  }

  return (
    <PageShell>
      <PageHero eyebrow="Account" title={`Welcome back, ${user.user_metadata.full_name ?? "client"}`} copy="Your account surface now includes order visibility, saved profile context, and the handoff into the existing admin/storefront structure." />

      <section className="mx-auto grid max-w-[1400px] gap-8 px-5 py-12 md:px-10 lg:grid-cols-[0.75fr_1.25fr]">
        <div className="space-y-6">
          <SectionCard title="Profile">
            <div className="space-y-3 text-sm text-stone">
              <div>
                <div className="text-[11px] uppercase tracking-[0.22em] text-clay">Email</div>
                <div className="mt-1 text-base text-ink">{user.email}</div>
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-[0.22em] text-clay">Saved functions</div>
                <ul className="mt-3 space-y-2">
                  {accountHighlights.map((item) => (
                    <li key={item} className="rounded-[1.2rem] border border-border/80 bg-card px-4 py-3 text-ink">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <button onClick={() => signOut()} className="inline-flex rounded-full border border-border px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-ink hover:border-clay hover:text-clay">
                Sign out
              </button>
            </div>
          </SectionCard>
        </div>

        <SectionCard title="Recent orders" copy="Orders placed through the current checkout are listed here and can be tracked individually using the same order number.">
          {orders.length ? (
            <div className="space-y-4">
              {orders.map((order) => (
                <article key={order.id} className="rounded-[1.6rem] border border-border/80 bg-parchment p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.22em] text-clay">{order.orderNumber}</p>
                      <h2 className="mt-2 text-2xl font-medium tracking-tight text-ink">{order.city}</h2>
                    </div>
                    <div className="text-right">
                      <p className="text-sm capitalize text-stone">{order.phase.replaceAll("_", " ")}</p>
                      <p className="mt-1 text-base font-medium text-ink">{formatPKR(order.total)}</p>
                    </div>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <a href={`/track?order=${encodeURIComponent(order.orderNumber)}`} className="rounded-full bg-ink px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-ivory hover:bg-clay hover:text-ink">
                      Track
                    </a>
                    <Link to="/shop" className="rounded-full border border-border px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-ink hover:border-clay hover:text-clay">
                      Reorder
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="text-stone">No local orders yet. Place one through checkout and it will appear here.</p>
          )}
        </SectionCard>
      </section>
    </PageShell>
  );
}
