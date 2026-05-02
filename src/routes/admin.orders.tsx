import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AdminFrame } from "@/components/site/AdminFrame";
import { isPrivilegedAdminEmail, useAuth } from "@/contexts/AuthContext";
import { deleteStoredOrder, readStoredOrders, updateStoredOrder, type StoredOrder } from "@/lib/order-store";
import { formatPKR } from "@/lib/constants";

export const Route = createFileRoute("/admin/orders")({
  head: () => ({ meta: [{ title: "Admin Orders | Janjua Tailors" }] }),
  component: AdminOrdersPage,
});

function AdminOrdersPage() {
  const { user, isAdmin, loading, signOut } = useAuth();
  const effectiveAdmin = isAdmin || isPrivilegedAdminEmail(user?.email);
  const nav = useNavigate();
  const [orders, setOrders] = useState<StoredOrder[]>([]);

  useEffect(() => {
    if (!loading && !user) nav({ to: "/auth" });
    if (!loading && user && !effectiveAdmin) nav({ to: "/" });
  }, [effectiveAdmin, loading, nav, user]);

  useEffect(() => {
    setOrders(readStoredOrders());
  }, []);

  if (loading || !user || !effectiveAdmin) return null;

  return (
    <AdminFrame title="Order board" copy="Review, update, and remove locally stored orders while testing the full storefront workflow." userEmail={user.email} onSignOut={signOut}>
      <div className="space-y-4">
        {orders.length ? (
          orders.map((order) => (
            <div key={order.id} className="rounded-[1.6rem] border border-border bg-card p-5">
              <div className="grid gap-4 md:grid-cols-[1fr_auto_auto] md:items-center">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-clay">{order.orderNumber}</p>
                  <h2 className="mt-2 text-2xl font-medium tracking-tight text-ink">{order.customerName}</h2>
                  <p className="mt-2 text-sm text-stone">{order.city} / {order.customerEmail}</p>
                  <p className="mt-1 text-sm text-stone">{order.shippingAddress}</p>
                  {order.browserAccessKey ? <p className="mt-1 text-xs uppercase tracking-[0.18em] text-clay">Browser key {order.browserAccessKey}</p> : null}
                </div>
                <div className="text-sm font-medium text-ink">{formatPKR(order.total)}</div>
                <select
                  value={order.phase}
                  onChange={(e) => {
                    const phase = e.target.value as StoredOrder["phase"];
                    updateStoredOrder(order.id, (current) => ({ ...current, phase }));
                    setOrders(readStoredOrders());
                  }}
                  className="rounded-full border border-border bg-parchment px-4 py-2 text-sm text-ink outline-none focus:border-clay"
                >
                  <option value="placed">Placed</option>
                  <option value="fabric_cutting">Fabric cutting</option>
                  <option value="sewing">Sewing</option>
                  <option value="washing">Washing</option>
                  <option value="quality_check">Quality check</option>
                  <option value="out_for_delivery">Out for delivery</option>
                  <option value="delivered">Delivered</option>
                </select>
              </div>
              <div className="mt-5 grid gap-3 md:grid-cols-2">
                {order.items.map((item) => (
                  <div key={item.id} className="rounded-[1.2rem] border border-border/80 bg-parchment px-4 py-3 text-sm text-ink">
                    <div>{item.productName} x {item.quantity}</div>
                    <div className="mt-1 text-stone">
                      {item.size || "Custom size"}
                      {item.color ? ` / ${item.color}` : ""}
                      {item.shade ? ` / ${item.shade}` : ""}
                      {item.customization ? ` / ${item.customization}` : ""}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex gap-3">
                <button
                  type="button"
                  onClick={() => {
                    deleteStoredOrder(order.id);
                    setOrders(readStoredOrders());
                  }}
                  className="rounded-full border border-destructive/30 px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-destructive"
                >
                  Delete order
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="rounded-[1.6rem] border border-border bg-card p-6 text-stone">No local orders yet. Place one through checkout to populate the admin board.</div>
        )}
      </div>
    </AdminFrame>
  );
}
