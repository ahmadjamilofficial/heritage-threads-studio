import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { AdminFrame } from "@/components/site/AdminFrame";
import { isPrivilegedAdminEmail, useAuth } from "@/contexts/AuthContext";
import { makeId, readCatalogSales, writeCatalogSales } from "@/lib/catalog-store";
import type { SiteSale } from "@/lib/site-data";

export const Route = createFileRoute("/admin/sales")({
  head: () => ({ meta: [{ title: "Admin Sales | Janjua Tailors" }] }),
  component: AdminSalesPage,
});

function AdminSalesPage() {
  const { user, isAdmin, loading, signOut } = useAuth();
  const effectiveAdmin = isAdmin || isPrivilegedAdminEmail(user?.email);
  const nav = useNavigate();
  const [items, setItems] = useState<SiteSale[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<SiteSale>({
    id: "",
    title: "",
    description: "",
    discountPercent: 0,
    startDate: "",
    endDate: "",
    bannerImage: "",
    active: true,
    ctaLabel: "Shop Sale",
    ctaHref: "/shop?sale=1",
    bannerTone: "dark",
    showOnHomepage: true,
  });

  useEffect(() => {
    if (!loading && !user) nav({ to: "/auth" });
    if (!loading && user && !effectiveAdmin) nav({ to: "/" });
  }, [effectiveAdmin, loading, nav, user]);

  useEffect(() => {
    setItems(readCatalogSales());
  }, []);

  const buttonLabel = useMemo(() => (editingId ? "Update sale" : "Add sale"), [editingId]);

  if (loading || !user || !effectiveAdmin) return null;

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const payload = { ...form, id: editingId ?? makeId("sale") };
    const next = editingId ? items.map((item) => (item.id === editingId ? payload : item)) : [payload, ...items];
    setItems(next);
    writeCatalogSales(next);
    resetForm();
  };

  const resetForm = () => {
    setEditingId(null);
    setForm({
      id: "",
      title: "",
      description: "",
      discountPercent: 0,
      startDate: "",
      endDate: "",
      bannerImage: "",
      active: true,
      ctaLabel: "Shop Sale",
      ctaHref: "/shop?sale=1",
      bannerTone: "dark",
      showOnHomepage: true,
    });
  };

  return (
    <AdminFrame title="Sales campaigns" copy="Add, edit, and remove campaign entries that power storefront promotions and discount messaging." userEmail={user.email} onSignOut={signOut}>
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <form onSubmit={submit} className="rounded-[2rem] border border-border bg-card p-6">
          <h2 className="text-2xl font-medium text-ink">{buttonLabel}</h2>
          <div className="mt-6 space-y-4">
            <AdminField label="Title">
              <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full rounded-[1rem] border border-border bg-parchment px-4 py-3 outline-none focus:border-clay" />
            </AdminField>
            <AdminField label="Description">
              <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="min-h-24 w-full rounded-[1rem] border border-border bg-parchment px-4 py-3 outline-none focus:border-clay" />
            </AdminField>
            <div className="grid gap-4 md:grid-cols-2">
              <AdminField label="Discount percent">
                <input type="number" value={form.discountPercent} onChange={(e) => setForm({ ...form, discountPercent: Number(e.target.value) })} className="w-full rounded-[1rem] border border-border bg-parchment px-4 py-3 outline-none focus:border-clay" />
              </AdminField>
              <AdminField label="Banner image URL">
                <input value={form.bannerImage} onChange={(e) => setForm({ ...form, bannerImage: e.target.value })} className="w-full rounded-[1rem] border border-border bg-parchment px-4 py-3 outline-none focus:border-clay" />
              </AdminField>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <AdminField label="Button label">
                <input value={form.ctaLabel} onChange={(e) => setForm({ ...form, ctaLabel: e.target.value })} className="w-full rounded-[1rem] border border-border bg-parchment px-4 py-3 outline-none focus:border-clay" />
              </AdminField>
              <AdminField label="Button link">
                <input value={form.ctaHref} onChange={(e) => setForm({ ...form, ctaHref: e.target.value })} className="w-full rounded-[1rem] border border-border bg-parchment px-4 py-3 outline-none focus:border-clay" />
              </AdminField>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <AdminField label="Start date">
                <input type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} className="w-full rounded-[1rem] border border-border bg-parchment px-4 py-3 outline-none focus:border-clay" />
              </AdminField>
              <AdminField label="End date">
                <input type="date" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} className="w-full rounded-[1rem] border border-border bg-parchment px-4 py-3 outline-none focus:border-clay" />
              </AdminField>
            </div>
            <AdminField label="Banner tone">
              <select value={form.bannerTone} onChange={(e) => setForm({ ...form, bannerTone: e.target.value as SiteSale["bannerTone"] })} className="w-full rounded-[1rem] border border-border bg-parchment px-4 py-3 outline-none focus:border-clay">
                <option value="dark">Dark overlay</option>
                <option value="light">Light overlay</option>
              </select>
            </AdminField>
            <label className="flex items-center gap-3 text-sm text-ink">
              <input type="checkbox" checked={form.showOnHomepage} onChange={(e) => setForm({ ...form, showOnHomepage: e.target.checked })} />
              Show on homepage banners
            </label>
            <label className="flex items-center gap-3 text-sm text-ink">
              <input type="checkbox" checked={form.active} onChange={(e) => setForm({ ...form, active: e.target.checked })} />
              Active
            </label>
            <div className="flex gap-3">
              <button className="rounded-full bg-ink px-5 py-3 text-[11px] uppercase tracking-[0.22em] text-ivory hover:bg-clay hover:text-ink">
                {buttonLabel}
              </button>
              {editingId ? <button type="button" onClick={resetForm} className="rounded-full border border-border px-5 py-3 text-[11px] uppercase tracking-[0.22em] text-ink">Cancel</button> : null}
            </div>
          </div>
        </form>

        <div className="grid gap-4">
          {items.map((item) => (
            <div key={item.id} className="rounded-[1.8rem] border border-border bg-card p-6">
              <p className="text-[11px] uppercase tracking-[0.22em] text-clay">
                {item.startDate} to {item.endDate}
              </p>
              <h2 className="mt-3 text-2xl font-medium tracking-tight text-ink">{item.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-stone">{item.description}</p>
              <p className="mt-3 text-sm text-stone">{item.discountPercent}% off</p>
              <p className="mt-2 text-sm text-stone">CTA: {item.ctaLabel} {"->"} {item.ctaHref}</p>
              <p className="mt-2 text-sm text-stone">Homepage banner: {item.showOnHomepage ? "Shown" : "Hidden"} | Tone: {item.bannerTone}</p>
              <div className="mt-5 flex gap-3">
                <button type="button" onClick={() => { setEditingId(item.id); setForm(item); }} className="rounded-full border border-border px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-ink">
                  Edit
                </button>
                <button type="button" onClick={() => { const next = items.filter((entry) => entry.id !== item.id); setItems(next); writeCatalogSales(next); if (editingId === item.id) resetForm(); }} className="rounded-full border border-destructive/30 px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-destructive">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminFrame>
  );
}

function AdminField({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-[11px] uppercase tracking-[0.22em] text-stone">{label}</span>
      {children}
    </label>
  );
}
