import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  AdminBadge,
  AdminFrame,
  AdminMetric,
  AdminPanel,
  AdminSectionHeader,
} from "@/components/site/AdminFrame";
import { isPrivilegedAdminEmail, useAuth } from "@/contexts/AuthContext";
import { readStoredOrders, type StoredOrder } from "@/lib/order-store";
import { formatPKR } from "@/lib/constants";
import { buildRobotsContent } from "@/lib/seo";

export const Route = createFileRoute("/admin/crm")({
  head: () => ({
    meta: [
      { title: "CRM | Janjua Tailors" },
      { name: "robots", content: buildRobotsContent(false) },
    ],
  }),
  component: AdminCRMPage,
});

const PHASES: { key: StoredOrder["phase"]; label: string; tone: "info" | "warning" | "success" | "muted" }[] = [
  { key: "placed", label: "Placed", tone: "info" },
  { key: "fabric_cutting", label: "Fabric Cutting", tone: "warning" },
  { key: "sewing", label: "Sewing", tone: "warning" },
  { key: "washing", label: "Washing", tone: "warning" },
  { key: "quality_check", label: "Quality Check", tone: "info" },
  { key: "out_for_delivery", label: "Out for Delivery", tone: "info" },
  { key: "delivered", label: "Delivered", tone: "success" },
];

function AdminCRMPage() {
  const { user, isAdmin, loading, signOut } = useAuth();
  const effectiveAdmin = isAdmin || isPrivilegedAdminEmail(user?.email);
  const nav = useNavigate();
  const [orders, setOrders] = useState<StoredOrder[]>([]);

  useEffect(() => {
    if (!loading && !user) nav({ to: "/auth" });
    if (!loading && user && !effectiveAdmin) nav({ to: "/" });
  }, [user, effectiveAdmin, loading, nav]);

  useEffect(() => {
    setOrders(readStoredOrders());
  }, []);

  const grouped = useMemo(() => {
    const map = new Map<string, StoredOrder[]>();
    PHASES.forEach((p) => map.set(p.key, []));
    orders.forEach((o) => {
      const list = map.get(o.phase) ?? [];
      list.push(o);
      map.set(o.phase, list);
    });
    return map;
  }, [orders]);

  const kpi = useMemo(() => {
    const pipeline = orders.filter((o) => o.phase !== "delivered").reduce((s, o) => s + o.total, 0);
    const won = orders.filter((o) => o.phase === "delivered").reduce((s, o) => s + o.total, 0);
    return { pipeline, won, deals: orders.length };
  }, [orders]);

  if (loading || !user || !effectiveAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f5f6fa]">
        <div className="italic text-[#6b7280]">Loading…</div>
      </div>
    );
  }

  return (
    <AdminFrame title="CRM Pipeline" copy="Every order as a deal in the tailoring pipeline." userEmail={user.email} onSignOut={signOut}>
      <div className="grid gap-4 md:grid-cols-3">
        <AdminMetric label="Total deals" value={kpi.deals} accent="#7367f0" />
        <AdminMetric label="Open pipeline" value={formatPKR(kpi.pipeline)} accent="#f59e0b" />
        <AdminMetric label="Won this quarter" value={formatPKR(kpi.won)} accent="#10b981" />
      </div>

      <div className="mt-6">
        <AdminSectionHeader title="Pipeline board" />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {PHASES.map((p) => {
            const list = grouped.get(p.key) ?? [];
            return (
              <AdminPanel key={p.key} title={`${p.label} (${list.length})`}>
                <div className="max-h-[520px] space-y-2 overflow-y-auto p-3">
                  {list.length === 0 ? (
                    <div className="rounded border border-dashed border-[#eef0f2] px-3 py-6 text-center text-[11px] text-[#9ca3af]">
                      Empty
                    </div>
                  ) : (
                    list.map((o) => (
                      <div key={o.id} className="rounded-md border border-[#eef0f2] bg-white p-3 shadow-sm">
                        <div className="flex items-start justify-between gap-2">
                          <div className="text-[12px] font-semibold text-[#111827]">{o.orderNumber}</div>
                          <AdminBadge tone={p.tone}>{formatPKR(o.total)}</AdminBadge>
                        </div>
                        <div className="mt-1 truncate text-[12px] text-[#4b5563]">{o.customerName}</div>
                        <div className="mt-0.5 text-[11px] text-[#6b7280]">{o.city}</div>
                        <div className="mt-2 text-[10px] uppercase tracking-[0.08em] text-[#9ca3af]">
                          {new Date(o.createdAt).toLocaleDateString()}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </AdminPanel>
            );
          })}
        </div>
      </div>
    </AdminFrame>
  );
}
