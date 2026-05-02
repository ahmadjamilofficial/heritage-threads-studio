import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { AdminFrame } from "@/components/site/AdminFrame";
import { isPrivilegedAdminEmail, useAuth } from "@/contexts/AuthContext";
import { makeId, readCatalogCollections, readCatalogProducts, writeCatalogCollections } from "@/lib/catalog-store";
import type { SiteCollection } from "@/lib/site-data";

export const Route = createFileRoute("/admin/collections")({
  head: () => ({ meta: [{ title: "Admin Collections | Janjua Tailors" }] }),
  component: AdminCollectionsPage,
});

function AdminCollectionsPage() {
  const { user, isAdmin, loading, signOut } = useAuth();
  const effectiveAdmin = isAdmin || isPrivilegedAdminEmail(user?.email);
  const nav = useNavigate();
  const [items, setItems] = useState<SiteCollection[]>([]);
  const [productOptions, setProductOptions] = useState<{ slug: string; name: string }[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<SiteCollection>({
    id: "",
    slug: "",
    name: "",
    description: "",
    image: "",
    productSlugs: [],
    active: true,
  });

  useEffect(() => {
    if (!loading && !user) nav({ to: "/auth" });
    if (!loading && user && !effectiveAdmin) nav({ to: "/" });
  }, [effectiveAdmin, loading, nav, user]);

  useEffect(() => {
    setItems(readCatalogCollections());
    setProductOptions(readCatalogProducts().map((product) => ({ slug: product.slug, name: product.name })));
  }, []);

  const buttonLabel = useMemo(() => (editingId ? "Update collection" : "Add collection"), [editingId]);

  if (loading || !user || !effectiveAdmin) return null;

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const payload = {
      ...form,
      id: editingId ?? makeId("collection"),
      slug: form.slug.trim().toLowerCase().replaceAll(" ", "-"),
    };
    const next = editingId ? items.map((item) => (item.id === editingId ? payload : item)) : [payload, ...items];
    setItems(next);
    writeCatalogCollections(next);
    resetForm();
  };

  const resetForm = () => {
    setEditingId(null);
    setForm({ id: "", slug: "", name: "", description: "", image: "", productSlugs: [], active: true });
  };

  return (
    <AdminFrame title="Collections" copy="Create and manage the grouped collection sets that appear in the storefront filter layer." userEmail={user.email} onSignOut={signOut}>
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <form onSubmit={submit} className="rounded-[2rem] border border-border bg-card p-6">
          <h2 className="text-2xl font-medium text-ink">{buttonLabel}</h2>
          <div className="mt-6 space-y-4">
            <AdminField label="Collection name">
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value, slug: form.slug || e.target.value })} className="w-full rounded-[1rem] border border-border bg-parchment px-4 py-3 outline-none focus:border-clay" />
            </AdminField>
            <AdminField label="Slug">
              <input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} className="w-full rounded-[1rem] border border-border bg-parchment px-4 py-3 outline-none focus:border-clay" />
            </AdminField>
            <AdminField label="Image URL">
              <input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} className="w-full rounded-[1rem] border border-border bg-parchment px-4 py-3 outline-none focus:border-clay" />
            </AdminField>
            <AdminField label="Description">
              <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="min-h-28 w-full rounded-[1rem] border border-border bg-parchment px-4 py-3 outline-none focus:border-clay" />
            </AdminField>
            <AdminField label="Products in collection">
              <div className="grid gap-2 rounded-[1rem] border border-border bg-parchment p-4">
                {productOptions.map((option) => {
                  const checked = form.productSlugs.includes(option.slug);
                  return (
                    <label key={option.slug} className="flex items-center gap-3 text-sm text-ink">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            productSlugs: e.target.checked
                              ? [...form.productSlugs, option.slug]
                              : form.productSlugs.filter((slug) => slug !== option.slug),
                          })
                        }
                      />
                      {option.name}
                    </label>
                  );
                })}
              </div>
            </AdminField>
            <label className="flex items-center gap-3 text-sm text-ink">
              <input type="checkbox" checked={form.active} onChange={(e) => setForm({ ...form, active: e.target.checked })} />
              Active
            </label>
            <div className="flex gap-3">
              <button className="rounded-full bg-ink px-5 py-3 text-[11px] uppercase tracking-[0.22em] text-ivory hover:bg-clay hover:text-ink">
                {buttonLabel}
              </button>
              {editingId ? (
                <button type="button" onClick={resetForm} className="rounded-full border border-border px-5 py-3 text-[11px] uppercase tracking-[0.22em] text-ink">
                  Cancel
                </button>
              ) : null}
            </div>
          </div>
        </form>

        <div className="space-y-4">
          {items.map((item) => (
            <div key={item.id} className="rounded-[1.8rem] border border-border bg-card p-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-clay">{item.slug}</p>
                  <h2 className="mt-2 text-2xl font-medium text-ink">{item.name}</h2>
                  <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-stone">{item.description}</p>
                </div>
                {item.image ? <img src={item.image} alt={item.name} className="h-20 w-20 rounded-[1rem] object-cover" /> : null}
              </div>
              <p className="mt-4 text-sm text-stone">{item.productSlugs.length} linked product(s)</p>
              <div className="mt-5 flex gap-3">
                <button type="button" onClick={() => { setEditingId(item.id); setForm(item); }} className="rounded-full border border-border px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-ink">
                  Edit
                </button>
                <button type="button" onClick={() => { const next = items.filter((entry) => entry.id !== item.id); setItems(next); writeCatalogCollections(next); if (editingId === item.id) resetForm(); }} className="rounded-full border border-destructive/30 px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-destructive">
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
