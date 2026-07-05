import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  AdminBadge,
  AdminDangerButton,
  AdminField,
  AdminFrame,
  AdminInput,
  AdminMetric,
  AdminPanel,
  AdminPrimaryButton,
  AdminSectionHeader,
  AdminSelect,
  AdminTextarea,
} from "@/components/site/AdminFrame";
import { isPrivilegedAdminEmail, useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { formatPKR } from "@/lib/constants";
import { buildRobotsContent } from "@/lib/seo";

export const Route = createFileRoute("/admin/khata")({
  head: () => ({
    meta: [
      { title: "Khata | Janjua Tailors" },
      { name: "robots", content: buildRobotsContent(false) },
    ],
  }),
  component: AdminKhataPage,
});

type KhataRow = {
  id: string;
  entry_date: string;
  party_name: string;
  party_phone: string | null;
  description: string | null;
  entry_type: "debit" | "credit";
  amount: number;
  balance: number;
  notes: string | null;
  created_at: string;
};

const emptyDraft = {
  entry_date: new Date().toISOString().slice(0, 10),
  party_name: "",
  party_phone: "",
  description: "",
  entry_type: "debit" as "debit" | "credit",
  amount: "",
  notes: "",
};

function AdminKhataPage() {
  const { user, isAdmin, loading, signOut } = useAuth();
  const effectiveAdmin = isAdmin || isPrivilegedAdminEmail(user?.email);
  const nav = useNavigate();
  const [rows, setRows] = useState<KhataRow[]>([]);
  const [draft, setDraft] = useState(emptyDraft);
  const [filter, setFilter] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!loading && !user) nav({ to: "/auth" });
    if (!loading && user && !effectiveAdmin) nav({ to: "/" });
  }, [user, effectiveAdmin, loading, nav]);

  const load = useCallback(async () => {
    const { data, error } = await supabase
      .from("khata_entries")
      .select("*")
      .order("entry_date", { ascending: false })
      .order("created_at", { ascending: false });
    if (error) {
      toast.error(error.message);
      return;
    }
    setRows((data as KhataRow[]) ?? []);
  }, []);

  useEffect(() => {
    if (effectiveAdmin) void load();
  }, [effectiveAdmin, load]);

  const addEntry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.party_name.trim() || !draft.amount) {
      toast.error("Party name and amount required");
      return;
    }
    const amount = Number(draft.amount);
    if (!Number.isFinite(amount) || amount <= 0) {
      toast.error("Amount must be a positive number");
      return;
    }
    setBusy(true);
    // compute running balance for this party
    const partyRows = rows.filter((r) => r.party_name.trim().toLowerCase() === draft.party_name.trim().toLowerCase());
    const lastBalance = partyRows[0]?.balance ?? 0;
    const delta = draft.entry_type === "debit" ? amount : -amount;
    const nextBalance = Number(lastBalance) + delta;

    const { error } = await supabase.from("khata_entries").insert({
      entry_date: draft.entry_date,
      party_name: draft.party_name.trim(),
      party_phone: draft.party_phone.trim() || null,
      description: draft.description.trim() || null,
      entry_type: draft.entry_type,
      amount,
      balance: nextBalance,
      notes: draft.notes.trim() || null,
      created_by: user?.id ?? null,
    });
    setBusy(false);
    if (error) toast.error(error.message);
    else {
      toast.success("Entry added");
      setDraft(emptyDraft);
      await load();
    }
  };

  const removeEntry = async (id: string) => {
    if (!confirm("Delete this entry?")) return;
    const { error } = await supabase.from("khata_entries").delete().eq("id", id);
    if (error) toast.error(error.message);
    else {
      toast.success("Deleted");
      await load();
    }
  };

  const filtered = useMemo(() => {
    if (!filter.trim()) return rows;
    const q = filter.trim().toLowerCase();
    return rows.filter(
      (r) =>
        r.party_name.toLowerCase().includes(q) ||
        (r.party_phone ?? "").toLowerCase().includes(q) ||
        (r.description ?? "").toLowerCase().includes(q),
    );
  }, [rows, filter]);

  const totals = useMemo(() => {
    const debit = rows.filter((r) => r.entry_type === "debit").reduce((s, r) => s + Number(r.amount), 0);
    const credit = rows.filter((r) => r.entry_type === "credit").reduce((s, r) => s + Number(r.amount), 0);
    return { debit, credit, net: debit - credit };
  }, [rows]);

  if (loading || !user || !effectiveAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f5f6fa]">
        <div className="italic text-[#6b7280]">Loading…</div>
      </div>
    );
  }

  return (
    <AdminFrame title="Khata" copy="Manual ledger of receivables and payables." userEmail={user.email} onSignOut={signOut}>
      <div className="grid gap-4 md:grid-cols-3">
        <AdminMetric label="Total debit (owed to you)" value={formatPKR(totals.debit)} accent="#10b981" />
        <AdminMetric label="Total credit (you owe)" value={formatPKR(totals.credit)} accent="#f59e0b" />
        <AdminMetric label="Net balance" value={formatPKR(totals.net)} accent="#7367f0" />
      </div>

      <div className="mt-6 grid gap-5 xl:grid-cols-[420px_1fr]">
        <AdminPanel title="New entry">
          <form onSubmit={addEntry} className="grid gap-3 p-4">
            <div className="grid grid-cols-2 gap-3">
              <AdminField label="Date">
                <AdminInput
                  type="date"
                  value={draft.entry_date}
                  onChange={(e) => setDraft({ ...draft, entry_date: e.target.value })}
                />
              </AdminField>
              <AdminField label="Type">
                <AdminSelect
                  value={draft.entry_type}
                  onChange={(e) => setDraft({ ...draft, entry_type: e.target.value as "debit" | "credit" })}
                >
                  <option value="debit">Debit (owed to you)</option>
                  <option value="credit">Credit (you owe)</option>
                </AdminSelect>
              </AdminField>
            </div>
            <AdminField label="Party name">
              <AdminInput
                value={draft.party_name}
                onChange={(e) => setDraft({ ...draft, party_name: e.target.value })}
                placeholder="Customer / supplier"
              />
            </AdminField>
            <AdminField label="Phone (optional)">
              <AdminInput
                value={draft.party_phone}
                onChange={(e) => setDraft({ ...draft, party_phone: e.target.value })}
                placeholder="0300…"
              />
            </AdminField>
            <AdminField label="Amount (PKR)">
              <AdminInput
                type="number"
                min="0"
                step="1"
                value={draft.amount}
                onChange={(e) => setDraft({ ...draft, amount: e.target.value })}
              />
            </AdminField>
            <AdminField label="Description">
              <AdminInput
                value={draft.description}
                onChange={(e) => setDraft({ ...draft, description: e.target.value })}
                placeholder="Wedding sherwani, fabric advance…"
              />
            </AdminField>
            <AdminField label="Notes">
              <AdminTextarea value={draft.notes} onChange={(e) => setDraft({ ...draft, notes: e.target.value })} />
            </AdminField>
            <AdminPrimaryButton disabled={busy}>Add entry</AdminPrimaryButton>
          </form>
        </AdminPanel>

        <AdminPanel
          title="Ledger"
          action={
            <input
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Search party, phone…"
              className="w-52 rounded-md border border-[#e5e7eb] px-3 py-1.5 text-[12px] outline-none focus:border-[#7367f0]"
            />
          }
        >
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-[#f9fafb] text-left text-[10px] uppercase tracking-[0.1em] text-[#6b7280]">
                  <th className="border-b border-[#eef0f2] px-4 py-3">Date</th>
                  <th className="border-b border-[#eef0f2] px-4 py-3">Party</th>
                  <th className="border-b border-[#eef0f2] px-4 py-3">Description</th>
                  <th className="border-b border-[#eef0f2] px-4 py-3">Type</th>
                  <th className="border-b border-[#eef0f2] px-4 py-3 text-right">Amount</th>
                  <th className="border-b border-[#eef0f2] px-4 py-3 text-right">Balance</th>
                  <th className="border-b border-[#eef0f2] px-4 py-3"></th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-10 text-center text-[12px] text-[#6b7280]">
                      No entries yet.
                    </td>
                  </tr>
                ) : (
                  filtered.map((r) => (
                    <tr key={r.id} className="text-[13px]">
                      <td className="border-b border-[#eef0f2] px-4 py-3 text-[#4b5563]">{r.entry_date}</td>
                      <td className="border-b border-[#eef0f2] px-4 py-3">
                        <div className="font-medium">{r.party_name}</div>
                        {r.party_phone && <div className="text-[11px] text-[#6b7280]">{r.party_phone}</div>}
                      </td>
                      <td className="border-b border-[#eef0f2] px-4 py-3 text-[#4b5563]">{r.description ?? "—"}</td>
                      <td className="border-b border-[#eef0f2] px-4 py-3">
                        <AdminBadge tone={r.entry_type === "debit" ? "success" : "warning"}>{r.entry_type}</AdminBadge>
                      </td>
                      <td className="border-b border-[#eef0f2] px-4 py-3 text-right font-medium">{formatPKR(Number(r.amount))}</td>
                      <td className="border-b border-[#eef0f2] px-4 py-3 text-right text-[#111827]">{formatPKR(Number(r.balance))}</td>
                      <td className="border-b border-[#eef0f2] px-4 py-3 text-right">
                        <AdminDangerButton onClick={() => removeEntry(r.id)}>Delete</AdminDangerButton>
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
