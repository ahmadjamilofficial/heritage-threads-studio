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
  AdminSelect,
  AdminTextarea,
} from "@/components/site/AdminFrame";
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
  const [query, setQuery] = useState("");
  const [form, setForm] = useState<SiteProduct>({
    id: "",
    slug: "",
    name: "",
    category: categories[0]?.slug ?? "suits",
    status: "Published",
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

  const buttonLabel = useMemo(() => (editingId ? "Update Product" : "Add Product"), [editingId]);

  const filteredItems = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return items;
    return items.filter((item) =>
      [item.name, item.slug, item.category, item.fabric, item.badge ?? ""].some((value) =>
        value.toLowerCase().includes(normalized),
      ),
    );
  }, [items, query]);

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
      status: "Published",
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
    <AdminFrame
      title="Products"
      copy="Create, edit, and manage the catalog with real product imagery, pricing, tailoring details, and collection assignment."
      userEmail={user.email}
      onSignOut={signOut}
      actions={
        <AdminPrimaryButton type="button" onClick={resetForm}>
          {editingId ? "New Product" : "Catalog Ready"}
        </AdminPrimaryButton>
      }
    >
      <div className="grid gap-5 xl:grid-cols-[0.92fr_1.08fr]">
        <AdminPanel title={buttonLabel}>
          <form onSubmit={submit} className="grid gap-4 px-4 py-4">
            <AdminField label="Product Name">
              <AdminInput
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value, slug: form.slug || e.target.value })}
              />
            </AdminField>
            <AdminField label="Slug">
              <AdminInput value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} />
            </AdminField>
            <div className="grid gap-4 md:grid-cols-2">
              <AdminField label="Category">
                <AdminSelect value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                  {categories.map((category) => (
                    <option key={category.slug} value={category.slug}>
                      {category.name}
                    </option>
                  ))}
                </AdminSelect>
              </AdminField>
              <AdminField label="Fabric">
                <AdminInput value={form.fabric} onChange={(e) => setForm({ ...form, fabric: e.target.value })} />
              </AdminField>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <AdminField label="Price">
                <AdminInput
                  type="number"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
                />
              </AdminField>
              <AdminField label="Sale Price">
                <AdminInput
                  type="number"
                  value={form.salePrice ?? ""}
                  onChange={(e) => setForm({ ...form, salePrice: e.target.value ? Number(e.target.value) : undefined })}
                />
              </AdminField>
            </div>
            <AdminField label="Main Image URL">
              <AdminInput value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
            </AdminField>
            <AdminField label="Upload Main Image">
              <AdminInput
                type="file"
                accept="image/*"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  const image = await fileToDataUrl(file);
                  setForm({ ...form, image });
                }}
              />
            </AdminField>
            <AdminField label="Gallery Image URLs">
              <AdminTextarea
                value={(form.gallery ?? []).join(", ")}
                onChange={(e) =>
                  setForm({
                    ...form,
                    gallery: e.target.value
                      .split(",")
                      .map((item) => item.trim())
                      .filter(Boolean),
                  })
                }
              />
            </AdminField>
            <AdminField label="Description">
              <AdminTextarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            </AdminField>
            <div className="grid gap-4 md:grid-cols-2">
              <AdminField label="Sizes">
                <AdminInput
                  value={(form.sizes ?? []).join(", ")}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      sizes: e.target.value
                        .split(",")
                        .map((item) => item.trim())
                        .filter(Boolean),
                    })
                  }
                />
              </AdminField>
              <AdminField label="Colors">
                <AdminInput
                  value={(form.colors ?? []).join(", ")}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      colors: e.target.value
                        .split(",")
                        .map((item) => item.trim())
                        .filter(Boolean),
                    })
                  }
                />
              </AdminField>
            </div>
            <AdminField label="Collections">
              <div className="grid gap-2 rounded-[7px] border border-[#e8e2d9] bg-[#f8f5f0] p-3">
                {collectionOptions.map((option) => {
                  const checked = form.collectionSlugs?.includes(option.slug) ?? false;
                  return (
                    <label key={option.slug} className="flex items-center gap-3 text-[12.5px] text-[#1a1614]">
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
                      <span>{option.name}</span>
                    </label>
                  );
                })}
              </div>
            </AdminField>
            <div className="grid gap-4 md:grid-cols-2">
              <AdminField label="Customization Prompt">
                <AdminInput
                  value={form.customizationLabel ?? ""}
                  onChange={(e) => setForm({ ...form, customizationLabel: e.target.value })}
                />
              </AdminField>
              <AdminField label="Status">
                <AdminSelect
                  value={form.status ?? "Published"}
                  onChange={(e) => setForm({ ...form, status: e.target.value as SiteProduct["status"] })}
                >
                  <option value="Published">Published</option>
                  <option value="Draft">Draft</option>
                  <option value="Scheduled">Scheduled</option>
                </AdminSelect>
              </AdminField>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <AdminField label="Badge">
                <AdminInput value={form.badge ?? ""} onChange={(e) => setForm({ ...form, badge: e.target.value })} />
              </AdminField>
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
          <AdminSectionHeader
            title="Catalog List"
            actions={
              <AdminInput
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products"
                className="w-[200px]"
              />
            }
          />
          <AdminPanel>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-[#f8f5f0] text-left text-[10px] uppercase tracking-[0.1em] text-[#6b6560]">
                    <th className="border-b border-[#e8e2d9] px-4 py-3"></th>
                    <th className="border-b border-[#e8e2d9] px-4 py-3">Product</th>
                    <th className="border-b border-[#e8e2d9] px-4 py-3">Category</th>
                    <th className="border-b border-[#e8e2d9] px-4 py-3">Price</th>
                    <th className="border-b border-[#e8e2d9] px-4 py-3">Collections</th>
                    <th className="border-b border-[#e8e2d9] px-4 py-3">Status</th>
                    <th className="border-b border-[#e8e2d9] px-4 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredItems.length ? (
                    filteredItems.map((product) => (
                      <tr key={product.id} className="align-top text-[12.5px] text-[#1a1614]">
                        <td className="border-b border-[#e8e2d9] px-4 py-3">
                          <AdminImageCell src={product.image} alt={product.name} />
                        </td>
                        <td className="border-b border-[#e8e2d9] px-4 py-3">
                          <div className="font-medium">{product.name}</div>
                          <div className="mt-1 text-[11px] text-[#6b6560]">{product.fabric || product.slug}</div>
                        </td>
                        <td className="border-b border-[#e8e2d9] px-4 py-3">
                          <AdminBadge>{categories.find((category) => category.slug === product.category)?.name ?? product.category}</AdminBadge>
                        </td>
                        <td className="border-b border-[#e8e2d9] px-4 py-3">
                          <div>{formatPKR(product.salePrice ?? product.price)}</div>
                          {product.salePrice ? <div className="text-[11px] text-[#6b6560] line-through">{formatPKR(product.price)}</div> : null}
                        </td>
                        <td className="border-b border-[#e8e2d9] px-4 py-3 text-[11px] text-[#6b6560]">
                          {(product.collectionSlugs ?? [])
                            .map((slug) => collectionOptions.find((option) => option.slug === slug)?.name ?? slug)
                            .join(", ") || "None"}
                        </td>
                        <td className="border-b border-[#e8e2d9] px-4 py-3">
                          <AdminBadge tone={product.status === "Published" ? "success" : product.status === "Scheduled" ? "info" : "warning"}>
                            {product.status ?? "Published"}
                          </AdminBadge>
                        </td>
                        <td className="border-b border-[#e8e2d9] px-4 py-3">
                          <div className="flex flex-wrap gap-2">
                            <AdminSecondaryButton
                              type="button"
                              onClick={() => {
                                setForm(product);
                                setEditingId(product.id);
                              }}
                            >
                              Edit
                            </AdminSecondaryButton>
                            <AdminDangerButton
                              type="button"
                              onClick={() => {
                                const next = items.filter((item) => item.id !== product.id);
                                setItems(next);
                                writeCatalogProducts(next);
                                if (editingId === product.id) resetForm();
                              }}
                            >
                              Delete
                            </AdminDangerButton>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={7} className="px-4 py-8 text-center text-[12px] text-[#6b6560]">
                        No products found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </AdminPanel>
        </div>
      </div>
    </AdminFrame>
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
