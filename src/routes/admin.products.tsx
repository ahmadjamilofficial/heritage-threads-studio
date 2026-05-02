import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { AdminFrame } from "@/components/site/AdminFrame";
import { isPrivilegedAdminEmail, useAuth } from "@/contexts/AuthContext";
import {
  makeId,
  readCatalogCollections,
  readCatalogProducts,
  writeCatalogProducts,
} from "@/lib/catalog-store";
import { formatPKR } from "@/lib/constants";
import { categories, type SiteProduct } from "@/lib/site-data";

export const Route = createFileRoute("/admin/products")({
  head: () => ({ meta: [{ title: "Admin Products | Janjua Tailors" }] }),
  component: AdminProductsPage,
});

function AdminProductsPage() {
  const { user, isAdmin, loading, signOut } = useAuth();
  const effectiveAdmin = isAdmin || isPrivilegedAdminEmail(user?.email);
  const nav = useNavigate();
  const [items, setItems] = useState<SiteProduct[]>([]);
  const [collectionOptions, setCollectionOptions] = useState<{ slug: string; name: string }[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<SiteProduct>({
    id: "",
    slug: "",
    name: "",
    category: categories[0]?.slug ?? "suits",
    collectionSlugs: [],
    fabric: "",
    price: 0,
    salePrice: undefined,
    image: "",
    gallery: [],
    badge: "",
    description: "",
    sizes: [],
    colors: [],
    customizationLabel: "",
  });

  useEffect(() => {
    if (!loading && !user) nav({ to: "/auth" });
    if (!loading && user && !effectiveAdmin) nav({ to: "/" });
  }, [effectiveAdmin, loading, nav, user]);

  useEffect(() => {
    setItems(readCatalogProducts());
    setCollectionOptions(readCatalogCollections().map((item) => ({ slug: item.slug, name: item.name })));
  }, []);

  const buttonLabel = useMemo(() => (editingId ? "Update product" : "Add product"), [editingId]);

  if (loading || !user || !effectiveAdmin) return null;

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const payload: SiteProduct = {
      ...form,
      id: editingId ?? makeId("product"),
      slug: form.slug.trim().toLowerCase().replaceAll(" ", "-"),
      price: Number(form.price) || 0,
      salePrice: form.salePrice ? Number(form.salePrice) : undefined,
      sizes: parseCsv(form.sizes as unknown as string),
      colors: parseCsv(form.colors as unknown as string),
      gallery: parseCsv((form.gallery ?? []) as unknown as string),
      collectionSlugs: parseCsv((form.collectionSlugs ?? []) as unknown as string),
    };

    const next = editingId ? items.map((item) => (item.id === editingId ? payload : item)) : [payload, ...items];
    setItems(next);
    writeCatalogProducts(next);
    resetForm();
  };

  const resetForm = () => {
    setEditingId(null);
    setForm({
      id: "",
      slug: "",
      name: "",
      category: categories[0]?.slug ?? "suits",
      collectionSlugs: [],
      fabric: "",
      price: 0,
      salePrice: undefined,
      image: "",
      gallery: [],
      badge: "",
      description: "",
      sizes: [],
      colors: [],
      customizationLabel: "",
    });
  };

  return (
    <AdminFrame title="Product catalog" copy="Create, edit, and delete products with image uploads, pricing, category assignment, size and color options, and customization prompts." userEmail={user.email} onSignOut={signOut}>
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <form onSubmit={submit} className="rounded-[2rem] border border-border bg-card p-6">
          <h2 className="text-2xl font-medium text-ink">{buttonLabel}</h2>
          <div className="mt-6 space-y-4">
            <AdminField label="Product name">
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value, slug: form.slug || e.target.value })} className="w-full rounded-[1rem] border border-border bg-parchment px-4 py-3 outline-none focus:border-clay" />
            </AdminField>
            <AdminField label="Slug">
              <input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} className="w-full rounded-[1rem] border border-border bg-parchment px-4 py-3 outline-none focus:border-clay" />
            </AdminField>
            <div className="grid gap-4 md:grid-cols-2">
              <AdminField label="Category">
                <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full rounded-[1rem] border border-border bg-parchment px-4 py-3 outline-none focus:border-clay">
                  {categories.map((category) => (
                    <option key={category.slug} value={category.slug}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </AdminField>
              <AdminField label="Fabric">
                <input value={form.fabric} onChange={(e) => setForm({ ...form, fabric: e.target.value })} className="w-full rounded-[1rem] border border-border bg-parchment px-4 py-3 outline-none focus:border-clay" />
              </AdminField>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <AdminField label="Price">
                <input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} className="w-full rounded-[1rem] border border-border bg-parchment px-4 py-3 outline-none focus:border-clay" />
              </AdminField>
              <AdminField label="Sale price">
                <input type="number" value={form.salePrice ?? ""} onChange={(e) => setForm({ ...form, salePrice: e.target.value ? Number(e.target.value) : undefined })} className="w-full rounded-[1rem] border border-border bg-parchment px-4 py-3 outline-none focus:border-clay" />
              </AdminField>
            </div>
            <AdminField label="Main image URL">
              <input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} className="w-full rounded-[1rem] border border-border bg-parchment px-4 py-3 outline-none focus:border-clay" />
            </AdminField>
            <AdminField label="Upload main image">
              <input type="file" accept="image/*" onChange={async (e) => { const file = e.target.files?.[0]; if (!file) return; const image = await fileToDataUrl(file); setForm({ ...form, image }); }} className="w-full rounded-[1rem] border border-border bg-parchment px-4 py-3" />
            </AdminField>
            <AdminField label="Gallery image URLs, comma separated">
              <textarea value={(form.gallery ?? []).join(", ")} onChange={(e) => setForm({ ...form, gallery: e.target.value.split(",").map((item) => item.trim()).filter(Boolean) })} className="min-h-24 w-full rounded-[1rem] border border-border bg-parchment px-4 py-3 outline-none focus:border-clay" />
            </AdminField>
            <AdminField label="Description">
              <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="min-h-28 w-full rounded-[1rem] border border-border bg-parchment px-4 py-3 outline-none focus:border-clay" />
            </AdminField>
            <AdminField label="Sizes, comma separated">
              <input value={(form.sizes ?? []).join(", ")} onChange={(e) => setForm({ ...form, sizes: e.target.value.split(",").map((item) => item.trim()).filter(Boolean) })} className="w-full rounded-[1rem] border border-border bg-parchment px-4 py-3 outline-none focus:border-clay" />
            </AdminField>
            <AdminField label="Colors, comma separated">
              <input value={(form.colors ?? []).join(", ")} onChange={(e) => setForm({ ...form, colors: e.target.value.split(",").map((item) => item.trim()).filter(Boolean) })} className="w-full rounded-[1rem] border border-border bg-parchment px-4 py-3 outline-none focus:border-clay" />
            </AdminField>
            <AdminField label="Collections">
              <div className="grid gap-2 rounded-[1rem] border border-border bg-parchment p-4">
                {collectionOptions.map((option) => {
                  const checked = form.collectionSlugs?.includes(option.slug) ?? false;
                  return (
                    <label key={option.slug} className="flex items-center gap-3 text-sm text-ink">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            collectionSlugs: e.target.checked
                              ? [...(form.collectionSlugs ?? []), option.slug]
                              : (form.collectionSlugs ?? []).filter((slug) => slug !== option.slug),
                          })
                        }
                      />
                      {option.name}
                    </label>
                  );
                })}
              </div>
            </AdminField>
            <AdminField label="Customization prompt">
              <input value={form.customizationLabel ?? ""} onChange={(e) => setForm({ ...form, customizationLabel: e.target.value })} className="w-full rounded-[1rem] border border-border bg-parchment px-4 py-3 outline-none focus:border-clay" />
            </AdminField>
            <AdminField label="Badge">
              <input value={form.badge ?? ""} onChange={(e) => setForm({ ...form, badge: e.target.value })} className="w-full rounded-[1rem] border border-border bg-parchment px-4 py-3 outline-none focus:border-clay" />
            </AdminField>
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
          {items.map((product) => (
            <div key={product.id} className="grid gap-4 rounded-[1.6rem] border border-border bg-card p-5 md:grid-cols-[1fr_auto_auto] md:items-center">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-clay">{product.category}</p>
                <h2 className="mt-2 text-2xl font-medium tracking-tight text-ink">{product.name}</h2>
                <p className="mt-2 text-sm text-stone">{product.description}</p>
                <p className="mt-3 text-sm text-stone">{product.sizes.join(", ")} · {product.colors.join(", ")}</p>
              </div>
              <div className="text-sm text-stone">{formatPKR(product.salePrice ?? product.price)}</div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setForm(product) || setEditingId(product.id)}
                  className="rounded-full border border-border px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-ink"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const next = items.filter((item) => item.id !== product.id);
                    setItems(next);
                    writeCatalogProducts(next);
                    if (editingId === product.id) resetForm();
                  }}
                  className="rounded-full border border-destructive/30 px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-destructive"
                >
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

function parseCsv(value: string | string[]) {
  if (Array.isArray(value)) return value;
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function fileToDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}
