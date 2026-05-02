import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  AdminBadge,
  AdminDangerButton,
  AdminField,
  AdminFrame,
  AdminImageCell,
  AdminInput,
  AdminPanel,
  AdminPrimaryButton,
  AdminSecondaryButton,
  AdminSectionHeader,
  AdminTextarea,
} from "@/components/site/AdminFrame";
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

  const buttonLabel = useMemo(() => (editingId ? "Update Article" : "Add Article"), [editingId]);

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
    <AdminFrame
      title="Journal"
      copy="Publish and update editorial pieces with the same premium structure as the rest of the admin panel."
      userEmail={user.email}
      onSignOut={signOut}
    >
      <div className="grid gap-5 xl:grid-cols-[0.92fr_1.08fr]">
        <AdminPanel title={buttonLabel}>
          <form onSubmit={submit} className="grid gap-4 px-4 py-4">
            <AdminField label="Title">
              <AdminInput
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value, slug: form.slug || e.target.value })}
              />
            </AdminField>
            <AdminField label="Slug">
              <AdminInput value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} />
            </AdminField>
            <div className="grid gap-4 md:grid-cols-2">
              <AdminField label="Category">
                <AdminInput value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
              </AdminField>
              <AdminField label="Read Time">
                <AdminInput value={form.readTime} onChange={(e) => setForm({ ...form, readTime: e.target.value })} />
              </AdminField>
            </div>
            <AdminField label="Cover Image URL">
              <AdminInput value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
            </AdminField>
            <AdminField label="Excerpt">
              <AdminTextarea value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} />
            </AdminField>
            <AdminField label="Body">
              <AdminTextarea value={form.body ?? ""} onChange={(e) => setForm({ ...form, body: e.target.value })} className="min-h-40" />
            </AdminField>
            <label className="flex items-center gap-3 text-[12.5px] text-[#1a1614]">
              <input type="checkbox" checked={Boolean(form.published)} onChange={(e) => setForm({ ...form, published: e.target.checked })} />
              <span>Published</span>
            </label>
            <div className="flex flex-wrap gap-2 pt-2">
              <AdminPrimaryButton>{buttonLabel}</AdminPrimaryButton>
              {editingId ? (
                <AdminSecondaryButton type="button" onClick={resetForm}>
                  Cancel
                </AdminSecondaryButton>
              ) : null}
            </div>
          </form>
        </AdminPanel>

        <div className="space-y-4">
          <AdminSectionHeader title="Article List" />
          <AdminPanel>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-[#f8f5f0] text-left text-[10px] uppercase tracking-[0.1em] text-[#6b6560]">
                    <th className="border-b border-[#e8e2d9] px-4 py-3"></th>
                    <th className="border-b border-[#e8e2d9] px-4 py-3">Article</th>
                    <th className="border-b border-[#e8e2d9] px-4 py-3">Meta</th>
                    <th className="border-b border-[#e8e2d9] px-4 py-3">Status</th>
                    <th className="border-b border-[#e8e2d9] px-4 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((article) => {
                    const currentId = article.id ?? article.slug;
                    return (
                      <tr key={currentId} className="align-top text-[12.5px] text-[#1a1614]">
                        <td className="border-b border-[#e8e2d9] px-4 py-3">
                          <AdminImageCell src={article.image} alt={article.title} />
                        </td>
                        <td className="border-b border-[#e8e2d9] px-4 py-3">
                          <div className="font-medium">{article.title}</div>
                          <div className="mt-1 text-[11px] text-[#6b6560]">{article.excerpt}</div>
                        </td>
                        <td className="border-b border-[#e8e2d9] px-4 py-3 text-[11px] text-[#6b6560]">
                          <div>{article.category || "Uncategorized"}</div>
                          <div className="mt-1">{article.readTime || "No read time"}</div>
                          <div className="mt-1">{article.slug}</div>
                        </td>
                        <td className="border-b border-[#e8e2d9] px-4 py-3">
                          <AdminBadge tone={article.published ? "success" : "muted"}>{article.published ? "Published" : "Draft"}</AdminBadge>
                        </td>
                        <td className="border-b border-[#e8e2d9] px-4 py-3">
                          <div className="flex flex-wrap gap-2">
                            <AdminSecondaryButton
                              type="button"
                              onClick={() => {
                                setEditingId(currentId);
                                setForm(article);
                              }}
                            >
                              Edit
                            </AdminSecondaryButton>
                            <AdminDangerButton
                              type="button"
                              onClick={() => {
                                const next = items.filter((entry) => (entry.id ?? entry.slug) !== currentId);
                                setItems(next);
                                writeCatalogArticles(next);
                                if (editingId === currentId) resetForm();
                              }}
                            >
                              Delete
                            </AdminDangerButton>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </AdminPanel>
        </div>
      </div>
    </AdminFrame>
  );
}
