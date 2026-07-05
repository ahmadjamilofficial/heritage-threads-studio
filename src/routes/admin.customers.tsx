import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  AdminBadge,
  AdminFrame,
  AdminMetric,
  AdminPanel,
  AdminSectionHeader,
} from "@/components/site/AdminFrame";
import { isPrivilegedAdminEmail, useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { formatPKR } from "@/lib/constants";
import { readStoredOrders } from "@/lib/order-store";
import { buildRobotsContent } from "@/lib/seo";

export const Route = createFileRoute("/admin/customers")({
  head: () => ({
    meta: [
      { title: "Customers | Janjua Tailors" },
      { name: "robots", content: buildRobotsContent(false) },
    ],
  }),
  component: AdminCustomersPage,
});

type Profile = { id: string; email: string | null; full_name: string | null; phone: string | null; created_at: string };

function AdminCustomersPage() {
  const { user, isAdmin, loading, signOut } = useAuth();
  const effectiveAdmin = isAdmin || isPrivilegedAdminEmail(user?.email);
  const nav = useNavigate();
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [orders, setOrders] = useState<ReturnType<typeof readStoredOrders>>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (!loading && !user) nav({ to: "/auth" });
    if (!loading && user && !effectiveAdmin) nav({ to: "/" });
  }, [user, effectiveAdmin, loading, nav]);

  const load = useCallback(async () => {
    const { data, error } = await supabase
      .from("profiles")
      .select("id, email, full_name, phone, created_at")
      .order("created_at", { ascending: false });
    if (error) toast.error(error.message);
    else setProfiles((data as Profile[]) ?? []);
    setOrders(readStoredOrders());
  }, []);

  useEffect(() => {
    if (effectiveAdmin) void load();
  }, [effectiveAdmin, load]);

  const enriched = useMemo(() => {
    return profiles.map((p) => {
      const myOrders = orders.filter((o) => o.customerEmail?.toLowerCase() === (p.email ?? "").toLowerCase());
      const spent = myOrders.reduce((s, o) => s + o.total, 0);
      return { ...p, orderCount: myOrders.length, spent };
    });
  }, [profiles, orders]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return enriched;
    return enriched.filter(
      (r) =>
        (r.email ?? "").toLowerCase().includes(q) ||
        (r.full_name ?? "").toLowerCase().includes(q) ||
        (r.phone ?? "").toLowerCase().includes(q),
    );
  }, [enriched, search]);

  const totals = useMemo(() => {
    const totalSpent = enriched.reduce((s, r) => s + r.spent, 0);
    const active = enriched.filter((r) => r.orderCount > 0).length;
    return { count: enriched.length, active, totalSpent };
  }, [enriched]);

  if (loading || !user || !effectiveAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f5f6fa]">
        <div className="italic text-[#6b7280]">Loading…</div>
      </div>
    );
  }

  return (
    <AdminFrame title="Customers" copy="All signed-up customers with lifetime spend." userEmail={user.email} onSignOut={signOut}>
      <div className="grid gap-4 md:grid-cols-3">
        <AdminMetric label="Total customers" value={totals.count} accent="#7367f0" />
        <AdminMetric label="Active buyers" value={totals.active} accent="#10b981" />
        <AdminMetric label="Lifetime revenue" value={formatPKR(totals.totalSpent)} accent="#f59e0b" />
      </div>

      <div className="mt-6">
        <AdminSectionHeader
          title="Directory"
          actions={
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, email, phone…"
              className="w-64 rounded-md border border-[#e5e7eb] px-3 py-1.5 text-[12px] outline-none focus:border-[#7367f0]"
            />
          }
        />
        <AdminPanel>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-[#f9fafb] text-left text-[10px] uppercase tracking-[0.1em] text-[#6b7280]">
                  <th className="border-b border-[#eef0f2] px-4 py-3">Customer</th>
                  <th className="border-b border-[#eef0f2] px-4 py-3">Contact</th>
                  <th className="border-b border-[#eef0f2] px-4 py-3">Joined</th>
                  <th className="border-b border-[#eef0f2] px-4 py-3 text-right">Orders</th>
                  <th className="border-b border-[#eef0f2] px-4 py-3 text-right">Spent</th>
                  <th className="border-b border-[#eef0f2] px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-10 text-center text-[12px] text-[#6b7280]">
                      No customers found.
                    </td>
                  </tr>
                ) : (
                  filtered.map((r) => (
                    <tr key={r.id} className="text-[13px]">
                      <td className="border-b border-[#eef0f2] px-4 py-3 font-medium">{r.full_name || "—"}</td>
                      <td className="border-b border-[#eef0f2] px-4 py-3 text-[#4b5563]">
                        <div>{r.email ?? "—"}</div>
                        {r.phone && <div className="text-[11px] text-[#6b7280]">{r.phone}</div>}
                      </td>
                      <td className="border-b border-[#eef0f2] px-4 py-3 text-[#6b7280]">
                        {new Date(r.created_at).toLocaleDateString()}
                      </td>
                      <td className="border-b border-[#eef0f2] px-4 py-3 text-right">{r.orderCount}</td>
                      <td className="border-b border-[#eef0f2] px-4 py-3 text-right font-medium">{formatPKR(r.spent)}</td>
                      <td className="border-b border-[#eef0f2] px-4 py-3">
                        <AdminBadge tone={r.orderCount > 0 ? "success" : "muted"}>
                          {r.orderCount > 0 ? "Active" : "New"}
                        </AdminBadge>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </AdminPanel>
      </div>
    </AdminFrame>
  );
}
