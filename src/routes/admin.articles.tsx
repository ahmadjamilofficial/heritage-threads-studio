import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { AdminFrame } from "@/components/site/AdminFrame";
import { isPrivilegedAdminEmail, useAuth } from "@/contexts/AuthContext";
import { makeId, readCatalogArticles, writeCatalogArticles } from "@/lib/catalog-store";
import type { SiteArticle } from "@/lib/site-data";

export const Route = createFileRoute("/admin/articles")({
  head: () => ({ meta: [{ title: "Admin Articles | Janjua Tailors" }] }),
  component: AdminArticlesPage,
});

function AdminArticlesPage() {
  const { user, isAdmin, loading, signOut } = useAuth();
  const effectiveAdmin = isAdmin || isPrivilegedAdminEmail(user?.email);
  const nav = useNavigate();
  const [items, setItems] = useState<SiteArticle[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<SiteArticle>({
    id: "",
    slug: "",
    title: "",
    excerpt: "",
    category: "",
    readTime: "",
    image: "",
    body: "",
    published: true,
  });

  useEffect(() => {
    if (!loading && !user) nav({ to: "/auth" });
    if (!loading && user && !effectiveAdmin) nav({ to: "/" });
  }, [effectiveAdmin, loading, nav, user]);

  useEffect(() => {
    setItems(readCatalogArticles());
  }, []);

  const buttonLabel = useMemo(() => (editingId ? "Update article" : "Add article"), [editingId]);

  if (loading || !user || !effectiveAdmin) return null;

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const payload = {
      ...form,
      id: editingId ?? makeId("article"),
      slug: form.slug.trim().toLowerCase().replaceAll(" ", "-"),
    };
    const next = editingId ? items.map((item) => (item.id === editingId ? payload : item)) : [payload, ...items];
    setItems(next);
    writeCatalogArticles(next);
    resetForm();
  };

  const resetForm = () => {
    setEditingId(null);
    setForm({ id: "", slug: "", title: "", excerpt: "", category: "", readTime: "", image: "", body: "", published: true });
  };

  return (
    <AdminFrame title="Journal publishing" copy="Write, publish, update, and remove journal pieces from the same visual system used by the storefront." userEmail={user.email} onSignOut={signOut}>
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <form onSubmit={submit} className="rounded-[2rem] border border-border bg-card p-6">
          <h2 className="text-2xl font-medium text-ink">{buttonLabel}</h2>
          <div className="mt-6 space-y-4">
            <AdminField label="Title">
              <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value, slug: form.slug || e.target.value })} className="w-full rounded-[1rem] border border-border bg-parchment px-4 py-3 outline-none focus:border-clay" />
            </AdminField>
            <AdminField label="Slug">
              <input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} className="w-full rounded-[1rem] border border-border bg-parchment px-4 py-3 outline-none focus:border-clay" />
            </AdminField>
            <div className="grid gap-4 md:grid-cols-2">
              <AdminField label="Category">
                <input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full rounded-[1rem] border border-border bg-parchment px-4 py-3 outline-none focus:border-clay" />
              </AdminField>
              <AdminField label="Read time">
                <input value={form.readTime} onChange={(e) => setForm({ ...form, readTime: e.target.value })} className="w-full rounded-[1rem] border border-border bg-parchment px-4 py-3 outline-none focus:border-clay" />
              </AdminField>
            </div>
            <AdminField label="Cover image URL">
              <input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} className="w-full rounded-[1rem] border border-border bg-parchment px-4 py-3 outline-none focus:border-clay" />
            </AdminField>
            <AdminField label="Excerpt">
              <textarea value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} className="min-h-20 w-full rounded-[1rem] border border-border bg-parchment px-4 py-3 outline-none focus:border-clay" />
            </AdminField>
            <AdminField label="Body">
              <textarea value={form.body ?? ""} onChange={(e) => setForm({ ...form, body: e.target.value })} className="min-h-32 w-full rounded-[1rem] border border-border bg-parchment px-4 py-3 outline-none focus:border-clay" />
            </AdminField>
            <label className="flex items-center gap-3 text-sm text-ink">
              <input type="checkbox" checked={Boolean(form.published)} onChange={(e) => setForm({ ...form, published: e.target.checked })} />
              Published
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
          {items.map((article) => (
            <div key={article.id ?? article.slug} className="rounded-[1.8rem] border border-border bg-card p-6">
              <p className="text-[11px] uppercase tracking-[0.22em] text-clay">{article.category}</p>
              <h2 className="mt-3 text-2xl font-medium tracking-tight text-ink">{article.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-stone">{article.excerpt}</p>
              <div className="mt-5 flex gap-3">
                <button type="button" onClick={() => { setEditingId(article.id ?? article.slug); setForm(article); }} className="rounded-full border border-border px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-ink">
                  Edit
                </button>
                <button type="button" onClick={() => { const currentId = article.id ?? article.slug; const next = items.filter((entry) => (entry.id ?? entry.slug) !== currentId); setItems(next); writeCatalogArticles(next); if (editingId === currentId) resetForm(); }} className="rounded-full border border-destructive/30 px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-destructive">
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
