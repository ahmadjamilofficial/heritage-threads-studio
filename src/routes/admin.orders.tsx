import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  AdminBadge,
  AdminDangerButton,
  AdminFrame,
  AdminImageCell,
  AdminPanel,
  AdminSectionHeader,
  AdminSelect,
} from "@/components/site/AdminFrame";
import { isPrivilegedAdminEmail, useAuth } from "@/contexts/AuthContext";
import { formatPKR } from "@/lib/constants";
import { buildRobotsContent } from "@/lib/seo";
import { deleteStoredOrder, readStoredOrders, updateStoredOrder, type StoredOrder } from "@/lib/order-store";

export const Route = createFileRoute("/admin/orders")({
  head: () => ({
    meta: [
      { title: "Admin Orders | Janjua Tailors" },
      { name: "robots", content: buildRobotsContent(false) },
    ],
  }),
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

  const metrics = useMemo(
    () => ({
      total: orders.length,
      placed: orders.filter((order) => order.phase === "placed").length,
      active: orders.filter((order) => !["delivered"].includes(order.phase)).length,
    }),
    [orders],
  );

  if (loading || !user || !effectiveAdmin) return null;

  return (
    <AdminFrame
      title="Orders"
      copy="Review customer orders, update garment progress, and keep the workshop pipeline current."
      userEmail={user.email}
      onSignOut={signOut}
    >
      <AdminSectionHeader title={`Order Board (${metrics.total})`} />
      <AdminPanel>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-[#f8f5f0] text-left text-[10px] uppercase tracking-[0.1em] text-[#6b6560]">
                <th className="border-b border-[#e8e2d9] px-4 py-3">Order</th>
                <th className="border-b border-[#e8e2d9] px-4 py-3">Customer</th>
                <th className="border-b border-[#e8e2d9] px-4 py-3">Items</th>
                <th className="border-b border-[#e8e2d9] px-4 py-3">Total</th>
                <th className="border-b border-[#e8e2d9] px-4 py-3">Phase</th>
                <th className="border-b border-[#e8e2d9] px-4 py-3">Tracking</th>
                <th className="border-b border-[#e8e2d9] px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.length ? (
                orders.map((order) => (
                  <tr key={order.id} className="align-top text-[12.5px] text-[#1a1614]">
                    <td className="border-b border-[#e8e2d9] px-4 py-3">
                      <div className="font-medium">{order.orderNumber}</div>
                      <div className="mt-1 text-[11px] text-[#6b6560]">{new Date(order.createdAt).toLocaleDateString()}</div>
                      <div className="mt-1 text-[11px] uppercase tracking-[0.14em] text-[#8b6f42]">
                        {order.orderType === "custom-tailoring" ? "Custom tailoring" : "Standard"}
                      </div>
                    </td>
                    <td className="border-b border-[#e8e2d9] px-4 py-3">
                      <div className="font-medium">{order.customerName}</div>
                      <div className="mt-1 text-[11px] text-[#6b6560]">{order.customerEmail}</div>
                      <div className="mt-1 text-[11px] text-[#6b6560]">{order.city}</div>
                    </td>
                    <td className="border-b border-[#e8e2d9] px-4 py-3">
                      <div className="space-y-2">
                        {order.items.map((item) => (
                          <div key={item.id} className="flex items-start gap-3">
                            <AdminImageCell src={item.image} alt={item.productName} />
                            <div>
                              <div className="font-medium">{item.productName}</div>
                              <div className="text-[11px] text-[#6b6560]">
                                Qty {item.quantity}
                                {item.size ? ` / ${item.size}` : ""}
                                {item.color ? ` / ${item.color}` : ""}
                                {item.shade ? ` / ${item.shade}` : ""}
                              </div>
                              {order.tailoringSelections && item.kind === "custom-tailoring" ? (
                                <div className="mt-1 text-[11px] text-[#6b6560]">
                                  {[
                                    order.tailoringSelections.color,
                                    order.tailoringSelections.pockets,
                                    order.tailoringSelections.collar,
                                    order.tailoringSelections.sleeves,
                                    order.tailoringSelections.buttons,
                                  ].join(" / ")}
                                </div>
                              ) : null}
                            </div>
                          </div>
                        ))}
                      </div>
                    </td>
                    <td className="border-b border-[#e8e2d9] px-4 py-3">{order.orderType === "custom-tailoring" ? "Quoted later" : formatPKR(order.total)}</td>
                    <td className="border-b border-[#e8e2d9] px-4 py-3">
                      <div className="mb-2">
                        <AdminBadge tone={phaseTone(order.phase)}>{order.phase.replaceAll("_", " ")}</AdminBadge>
                      </div>
                      <AdminSelect
                        value={order.phase}
                        onChange={(e) => {
                          const phase = e.target.value as StoredOrder["phase"];
                          updateStoredOrder(order.id, (current) => ({ ...current, phase }));
                          setOrders(readStoredOrders());
                        }}
                      >
                        <option value="placed">Placed</option>
                        <option value="fabric_cutting">Fabric cutting</option>
                        <option value="sewing">Sewing</option>
                        <option value="washing">Washing</option>
                        <option value="quality_check">Quality check</option>
                        <option value="out_for_delivery">Out for delivery</option>
                        <option value="delivered">Delivered</option>
                      </AdminSelect>
                    </td>
                    <td className="border-b border-[#e8e2d9] px-4 py-3">
                      <a
                        href={`/order/${encodeURIComponent(order.orderNumber)}${order.browserAccessKey ? `?key=${encodeURIComponent(order.browserAccessKey)}` : ""}`}
                        className="text-[11px] uppercase tracking-[0.14em] text-[#1a1614] underline underline-offset-4"
                      >
                        Open status
                      </a>
                    </td>
                    <td className="border-b border-[#e8e2d9] px-4 py-3">
                      <AdminDangerButton
                        type="button"
                        onClick={() => {
                          deleteStoredOrder(order.id);
                          setOrders(readStoredOrders());
                        }}
                      >
                        Delete
                      </AdminDangerButton>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-[12px] text-[#6b6560]">
                    No local orders yet. Place one through checkout to populate the admin board.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </AdminPanel>
    </AdminFrame>
  );
}

function phaseTone(phase: StoredOrder["phase"]) {
  if (phase === "delivered") return "success";
  if (phase === "out_for_delivery") return "info";
  if (phase === "placed") return "muted";
  return "warning";
}
