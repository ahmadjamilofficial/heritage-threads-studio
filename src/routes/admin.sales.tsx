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

  const buttonLabel = useMemo(() => (editingId ? "Update Campaign" : "Add Campaign"), [editingId]);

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
    <AdminFrame
      title="Sales Campaigns"
      copy="Control banner campaigns, sale windows, and homepage promotional messaging from one view."
      userEmail={user.email}
      onSignOut={signOut}
    >
      <div className="grid gap-5 xl:grid-cols-[0.92fr_1.08fr]">
        <AdminPanel title={buttonLabel}>
          <form onSubmit={submit} className="grid gap-4 px-4 py-4">
            <AdminField label="Title">
              <AdminInput value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            </AdminField>
            <AdminField label="Description">
              <AdminTextarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            </AdminField>
            <div className="grid gap-4 md:grid-cols-2">
              <AdminField label="Discount Percent">
                <AdminInput
                  type="number"
                  value={form.discountPercent}
                  onChange={(e) => setForm({ ...form, discountPercent: Number(e.target.value) })}
                />
              </AdminField>
              <AdminField label="Banner Image URL">
                <AdminInput value={form.bannerImage} onChange={(e) => setForm({ ...form, bannerImage: e.target.value })} />
              </AdminField>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <AdminField label="Button Label">
                <AdminInput value={form.ctaLabel} onChange={(e) => setForm({ ...form, ctaLabel: e.target.value })} />
              </AdminField>
              <AdminField label="Button Link">
                <AdminInput value={form.ctaHref} onChange={(e) => setForm({ ...form, ctaHref: e.target.value })} />
              </AdminField>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <AdminField label="Start Date">
                <AdminInput type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} />
              </AdminField>
              <AdminField label="End Date">
                <AdminInput type="date" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} />
              </AdminField>
            </div>
            <AdminField label="Banner Tone">
              <AdminSelect
                value={form.bannerTone}
                onChange={(e) => setForm({ ...form, bannerTone: e.target.value as SiteSale["bannerTone"] })}
              >
                <option value="dark">Dark overlay</option>
                <option value="light">Light overlay</option>
              </AdminSelect>
            </AdminField>
            <label className="flex items-center gap-3 text-[12.5px] text-[#1a1614]">
              <input type="checkbox" checked={form.showOnHomepage} onChange={(e) => setForm({ ...form, showOnHomepage: e.target.checked })} />
              <span>Show on homepage</span>
            </label>
            <label className="flex items-center gap-3 text-[12.5px] text-[#1a1614]">
              <input type="checkbox" checked={form.active} onChange={(e) => setForm({ ...form, active: e.target.checked })} />
              <span>Campaign active</span>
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
          <AdminSectionHeader title="Campaign List" />
          <AdminPanel>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-[#f8f5f0] text-left text-[10px] uppercase tracking-[0.1em] text-[#6b6560]">
                    <th className="border-b border-[#e8e2d9] px-4 py-3"></th>
                    <th className="border-b border-[#e8e2d9] px-4 py-3">Campaign</th>
                    <th className="border-b border-[#e8e2d9] px-4 py-3">Discount</th>
                    <th className="border-b border-[#e8e2d9] px-4 py-3">Schedule</th>
                    <th className="border-b border-[#e8e2d9] px-4 py-3">Status</th>
                    <th className="border-b border-[#e8e2d9] px-4 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr key={item.id} className="align-top text-[12.5px] text-[#1a1614]">
                      <td className="border-b border-[#e8e2d9] px-4 py-3">
                        <AdminImageCell src={item.bannerImage} alt={item.title} />
                      </td>
                      <td className="border-b border-[#e8e2d9] px-4 py-3">
                        <div className="font-medium">{item.title}</div>
                        <div className="mt-1 text-[11px] text-[#6b6560]">{item.description}</div>
                        <div className="mt-2 text-[11px] text-[#6b6560]">
                          CTA: {item.ctaLabel} to {item.ctaHref}
                        </div>
                      </td>
                      <td className="border-b border-[#e8e2d9] px-4 py-3">{item.discountPercent}%</td>
                      <td className="border-b border-[#e8e2d9] px-4 py-3 text-[11px] text-[#6b6560]">
                        {item.startDate} to {item.endDate}
                      </td>
                      <td className="border-b border-[#e8e2d9] px-4 py-3">
                        <div className="flex flex-col gap-2">
                          <AdminBadge tone={item.active ? "success" : "muted"}>{item.active ? "Active" : "Inactive"}</AdminBadge>
                          <AdminBadge tone={item.showOnHomepage ? "info" : "muted"}>
                            {item.showOnHomepage ? "Homepage" : "Hidden"}
                          </AdminBadge>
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
                              writeCatalogSales(next);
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
