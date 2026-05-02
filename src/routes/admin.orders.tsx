import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AdminFrame } from "@/components/site/AdminFrame";
import { useAuth } from "@/contexts/AuthContext";
import { readStoredOrders } from "@/lib/order-store";
import { formatPKR } from "@/lib/constants";

export const Route = createFileRoute("/admin/orders")({
  head: () => ({ meta: [{ title: "Admin Orders | Janjua Tailors" }] }),
  component: AdminOrdersPage,
});

function AdminOrdersPage() {
  const { user, isAdmin, loading, signOut } = useAuth();
  const nav = useNavigate();

  useEffect(() => {
    if (!loading && !user) nav({ to: "/auth" });
    if (!loading && user && !isAdmin) nav({ to: "/" });
  }, [isAdmin, loading, nav, user]);

  const [orders, setOrders] = useState<ReturnType<typeof readStoredOrders>>([]);

  useEffect(() => {
    setOrders(readStoredOrders());
  }, []);

  if (loading || !user || !isAdmin) return null;

  return (
    <AdminFrame title="Order board" copy="Orders placed through the live cart and checkout flow appear here, giving the admin side a working phase-view foundation immediately." userEmail={user.email} onSignOut={signOut}>
      <div className="space-y-4">
        {orders.length ? (
          orders.map((order) => (
            <div key={order.id} className="grid gap-4 rounded-[1.6rem] border border-border bg-card p-5 md:grid-cols-[1fr_auto_auto] md:items-center">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-clay">{order.orderNumber}</p>
                <h2 className="mt-2 text-2xl font-medium tracking-tight text-ink">{order.customerName}</h2>
                <p className="mt-2 text-sm text-stone">{order.city} · {order.customerEmail}</p>
              </div>
              <div className="text-sm capitalize text-stone">{order.phase.replaceAll("_", " ")}</div>
              <div className="text-sm font-medium text-ink">{formatPKR(order.total)}</div>
            </div>
          ))
        ) : (
          <div className="rounded-[1.6rem] border border-border bg-card p-6 text-stone">No local orders yet. Place one through checkout to populate the admin board.</div>
        )}
      </div>
    </AdminFrame>
  );
}
