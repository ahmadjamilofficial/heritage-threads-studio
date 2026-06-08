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
import { makeId, readCatalogCollections, readCatalogProducts, writeCatalogCollections } from "@/lib/catalog-store";
import type { SiteCollection } from "@/lib/site-data";

export const Route = createFileRoute("/admin/collections")({
  head: () => ({ meta: [{ title: "Admin Pages | Janjua Tailors" }] }),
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
    navLabel: "",
    description: "",
    image: "",
    productSlugs: [],
    active: true,
    showInNavbar: true,
    sortOrder: 0,
    heroEyebrow: "",
    heroTitle: "",
    heroCopy: "",
  });

  useEffect(() => {
    if (!loading && !user) nav({ to: "/auth" });
    if (!loading && user && !effectiveAdmin) nav({ to: "/" });
  }, [effectiveAdmin, loading, nav, user]);

  useEffect(() => {
    setItems(readCatalogCollections());
    setProductOptions(readCatalogProducts().map((product) => ({ slug: product.slug, name: product.name })));
  }, []);

  const buttonLabel = useMemo(() => (editingId ? "Update Page" : "Add Page"), [editingId]);

  if (loading || !user || !effectiveAdmin) return null;

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const payload = {
      ...form,
      id: editingId ?? makeId("collection"),
      slug: form.slug.trim().toLowerCase().replaceAll(" ", "-"),
      navLabel: (form.navLabel ?? "").trim() || form.name.trim(),
      heroTitle: (form.heroTitle ?? "").trim() || form.name.trim(),
      heroCopy: (form.heroCopy ?? "").trim() || form.description.trim(),
    };
    const next = editingId ? items.map((item) => (item.id === editingId ? payload : item)) : [payload, ...items];
    setItems(next);
    writeCatalogCollections(next);
    resetForm();
  };

  const resetForm = () => {
    setEditingId(null);
    setForm({
      id: "",
      slug: "",
      name: "",
      navLabel: "",
      description: "",
      image: "",
      productSlugs: [],
      active: true,
      showInNavbar: true,
      sortOrder: 0,
      heroEyebrow: "",
      heroTitle: "",
      heroCopy: "",
    });
  };

  return (
    <AdminFrame
      title="Collections and Pages"
      copy="Create the collection pages that power the navbar, dedicated landing pages, and curated product groupings."
      userEmail={user.email}
      onSignOut={signOut}
    >
      <div className="grid gap-5 xl:grid-cols-[0.92fr_1.08fr]">
        <AdminPanel title={buttonLabel}>
          <form onSubmit={submit} className="grid gap-4 px-4 py-4">
            <AdminField label="Collection Name">
              <AdminInput
                value={form.name}
                onChange={(e) =>
                  setForm({
                    ...form,
                    name: e.target.value,
                    slug: form.slug || e.target.value,
                    navLabel: form.navLabel || e.target.value,
                    heroTitle: form.heroTitle || e.target.value,
                  })
                }
              />
            </AdminField>
            <div className="grid gap-4 md:grid-cols-2">
              <AdminField label="Slug">
                <AdminInput value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} />
              </AdminField>
              <AdminField label="Navbar Label">
                <AdminInput value={form.navLabel ?? ""} onChange={(e) => setForm({ ...form, navLabel: e.target.value })} />
              </AdminField>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <AdminField label="Hero Eyebrow">
                <AdminInput value={form.heroEyebrow ?? ""} onChange={(e) => setForm({ ...form, heroEyebrow: e.target.value })} />
              </AdminField>
              <AdminField label="Hero Title">
                <AdminInput value={form.heroTitle ?? ""} onChange={(e) => setForm({ ...form, heroTitle: e.target.value })} />
              </AdminField>
            </div>
            <AdminField label="Image URL">
              <AdminInput value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
            </AdminField>
            <AdminField label="Description">
              <AdminTextarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            </AdminField>
            <AdminField label="Hero Copy">
              <AdminTextarea value={form.heroCopy ?? ""} onChange={(e) => setForm({ ...form, heroCopy: e.target.value })} />
            </AdminField>
            <AdminField label="Navbar Sort Order">
              <AdminInput
                type="number"
                value={form.sortOrder ?? 0}
                onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })}
              />
            </AdminField>
            <AdminField label="Products In Collection">
              <div className="grid gap-2 rounded-[7px] border border-[#e8e2d9] bg-[#f8f5f0] p-3">
                {productOptions.map((option) => {
                  const checked = form.productSlugs.includes(option.slug);
                  return (
                    <label key={option.slug} className="flex items-center gap-3 text-[12.5px] text-[#1a1614]">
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
                      <span>{option.name}</span>
                    </label>
                  );
                })}
              </div>
            </AdminField>
            <div className="grid gap-3 md:grid-cols-2">
              <label className="flex items-center gap-3 text-[12.5px] text-[#1a1614]">
                <input type="checkbox" checked={form.active} onChange={(e) => setForm({ ...form, active: e.target.checked })} />
                <span>Page active</span>
              </label>
              <label className="flex items-center gap-3 text-[12.5px] text-[#1a1614]">
                <input
                  type="checkbox"
                  checked={form.showInNavbar ?? true}
                  onChange={(e) => setForm({ ...form, showInNavbar: e.target.checked })}
                />
                <span>Show in navbar</span>
              </label>
            </div>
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
          <AdminSectionHeader title="Collection Page List" />
          <AdminPanel>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-[#f8f5f0] text-left text-[10px] uppercase tracking-[0.1em] text-[#6b6560]">
                    <th className="border-b border-[#e8e2d9] px-4 py-3"></th>
                    <th className="border-b border-[#e8e2d9] px-4 py-3">Page</th>
                    <th className="border-b border-[#e8e2d9] px-4 py-3">Products</th>
                    <th className="border-b border-[#e8e2d9] px-4 py-3">Visibility</th>
                    <th className="border-b border-[#e8e2d9] px-4 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr key={item.id} className="align-top text-[12.5px] text-[#1a1614]">
                      <td className="border-b border-[#e8e2d9] px-4 py-3">
                        <AdminImageCell src={item.image} alt={item.name} />
                      </td>
                      <td className="border-b border-[#e8e2d9] px-4 py-3">
                        <div className="font-medium">{item.name}</div>
                        <div className="mt-1 text-[11px] text-[#6b6560]">Navbar: {item.navLabel || item.name}</div>
                        <div className="mt-1 text-[11px] text-[#6b6560]">{item.slug}</div>
                        <div className="mt-2 text-[11px] text-[#6b6560]">{item.description}</div>
                      </td>
                      <td className="border-b border-[#e8e2d9] px-4 py-3 text-[11px] text-[#6b6560]">
                        {item.productSlugs
                          .map((slug) => productOptions.find((option) => option.slug === slug)?.name ?? slug)
                          .join(", ") || "None"}
                      </td>
                      <td className="border-b border-[#e8e2d9] px-4 py-3">
                        <AdminBadge tone={item.active ? "success" : "muted"}>{item.active ? "Visible" : "Hidden"}</AdminBadge>
                        <div className="mt-2">
                          <AdminBadge tone={item.showInNavbar ? "info" : "muted"}>{item.showInNavbar ? "Navbar" : "No Navbar"}</AdminBadge>
                        </div>
                      </td>
                      <td className="border-b border-[#e8e2d9] px-4 py-3">
                        <div className="flex flex-wrap gap-2">
                          <AdminSecondaryButton
                            type="button"
                            onClick={() => {
                              setEditingId(item.id);
                              setForm(item);
                            }}
                          >
                            Edit
                          </AdminSecondaryButton>
                          <AdminDangerButton
                            type="button"
                            onClick={() => {
                              const next = items.filter((entry) => entry.id !== item.id);
                              setItems(next);
                              writeCatalogCollections(next);
                              if (editingId === item.id) resetForm();
                            }}
                          >
                            Delete
                          </AdminDangerButton>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </AdminPanel>
        </div>
      </div>
    </AdminFrame>
  );
}
