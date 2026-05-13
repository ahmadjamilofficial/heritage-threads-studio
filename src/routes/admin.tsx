import { Outlet, createFileRoute, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  AdminBadge,
  AdminDangerButton,
  AdminField,
  AdminFrame,
  AdminImageCell,
  AdminInput,
  AdminMetric,
  AdminPanel,
  AdminPrimaryButton,
  AdminSectionHeader,
  AdminSecondaryButton,
  AdminSelect,
  AdminTextarea,
} from "@/components/site/AdminFrame";
import { isPrivilegedAdminEmail, useAuth } from "@/contexts/AuthContext";
import {
  makeId,
  readCatalogArticles,
  readCatalogCollections,
  readCatalogProducts,
  readCatalogSales,
  readCatalogTopBarSettings,
  writeCatalogSales,
  writeCatalogTopBarSettings,
} from "@/lib/catalog-store";
import { readStoredOrders, type StoredOrder } from "@/lib/order-store";
import { defaultTopBarSettings, type SiteProduct, type SiteSale, type SiteTopBarSettings } from "@/lib/site-data";
import { formatPKR } from "@/lib/constants";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin | Janjua Tailors" }] }),
  component: Admin,
});

function Admin() {
  const { user, isAdmin, loading, signOut } = useAuth();
  const effectiveAdmin = isAdmin || isPrivilegedAdminEmail(user?.email);
  const nav = useNavigate();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [products, setProducts] = useState<SiteProduct[]>([]);
  const [orders, setOrders] = useState<StoredOrder[]>([]);
  const [collectionsCount, setCollectionsCount] = useState(0);
  const [salesCount, setSalesCount] = useState(0);
  const [articlesCount, setArticlesCount] = useState(0);
  const [sales, setSales] = useState<SiteSale[]>([]);
  const [topBar, setTopBar] = useState<SiteTopBarSettings>(defaultTopBarSettings);
  const [editingSaleId, setEditingSaleId] = useState<string | null>(null);
  const [saleForm, setSaleForm] = useState<SiteSale>({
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
  }, [user, effectiveAdmin, loading, nav]);

  useEffect(() => {
    setProducts(readCatalogProducts());
    setOrders(readStoredOrders());
    setCollectionsCount(readCatalogCollections().length);
    const nextSales = readCatalogSales();
    setSales(nextSales);
    setSalesCount(nextSales.length);
    setArticlesCount(readCatalogArticles().length);
    setTopBar(readCatalogTopBarSettings());
  }, []);

  const totalRevenue = useMemo(() => orders.reduce((sum, order) => sum + order.total, 0), [orders]);
  const recentOrders = useMemo(() => orders.slice(0, 6), [orders]);
  const recentProducts = useMemo(() => products.slice(0, 6), [products]);
  const sliderButtonLabel = useMemo(() => (editingSaleId ? "Update Slider" : "Add Slider"), [editingSaleId]);

  if (loading || !user || !effectiveAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-parchment">
        <div className="italic text-stone">Loading atelier...</div>
      </div>
    );
  }

  if (pathname !== "/admin") {
    return <Outlet />;
  }

  const resetSaleForm = () => {
    setEditingSaleId(null);
    setSaleForm({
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

  const handleTopBarSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    writeCatalogTopBarSettings(topBar);
    setTopBar(readCatalogTopBarSettings());
  };

  const handleSaleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const payload = {
      ...saleForm,
      id: editingSaleId ?? makeId("sale"),
      discountPercent: Number(saleForm.discountPercent) || 0,
    };
    const nextSales = editingSaleId
      ? sales.map((item) => (item.id === editingSaleId ? payload : item))
      : [payload, ...sales];

    setSales(nextSales);
    setSalesCount(nextSales.length);
    writeCatalogSales(nextSales);
    resetSaleForm();
  };

  return (
    <AdminFrame
      title="Dashboard"
      copy="Overview of products, collection pages, orders, campaigns, and publishing."
      userEmail={user.email}
      onSignOut={signOut}
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <AdminMetric label="Products" value={products.length} accent="#b08a5a" />
        <AdminMetric label="Pages" value={collectionsCount} accent="#7F77DD" />
        <AdminMetric label="Orders" value={orders.length} accent="#1D9E75" />
        <AdminMetric label="Revenue" value={formatPKR(totalRevenue)} accent="#D85A30" />
      </div>

      <div className="mt-5 grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <AdminPanel title="Recent Orders">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-[#f8f5f0] text-left text-[10px] uppercase tracking-[0.1em] text-[#6b6560]">
                  <th className="border-b border-[#e8e2d9] px-4 py-3">Order</th>
                  <th className="border-b border-[#e8e2d9] px-4 py-3">Customer</th>
                  <th className="border-b border-[#e8e2d9] px-4 py-3">Total</th>
                  <th className="border-b border-[#e8e2d9] px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.length ? recentOrders.map((order) => (
                  <tr key={order.id} className="text-[12.5px] text-[#1a1614]">
                    <td className="border-b border-[#e8e2d9] px-4 py-3">{order.orderNumber}</td>
                    <td className="border-b border-[#e8e2d9] px-4 py-3">
                      <div className="font-medium">{order.customerName}</div>
                      <div className="text-[11px] text-[#6b6560]">{order.city}</div>
                    </td>
                    <td className="border-b border-[#e8e2d9] px-4 py-3">{formatPKR(order.total)}</td>
                    <td className="border-b border-[#e8e2d9] px-4 py-3">
                      <AdminBadge tone={order.phase === "delivered" ? "success" : order.phase === "out_for_delivery" ? "info" : "warning"}>
                        {order.phase.replaceAll("_", " ")}
                      </AdminBadge>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan={4} className="px-4 py-8 text-center text-[12px] text-[#6b6560]">
                      No orders yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </AdminPanel>

        <AdminPanel title="System Snapshot">
          <div className="space-y-3 px-4 py-4 text-[12.5px]">
            <div className="flex items-center justify-between border-b border-[#e8e2d9] pb-3">
              <span className="text-[#6b6560]">Sales campaigns</span>
              <span className="font-medium">{salesCount}</span>
            </div>
            <div className="flex items-center justify-between border-b border-[#e8e2d9] pb-3">
              <span className="text-[#6b6560]">Journal entries</span>
              <span className="font-medium">{articlesCount}</span>
            </div>
            <div className="flex items-center justify-between border-b border-[#e8e2d9] pb-3">
              <span className="text-[#6b6560]">Active pages</span>
              <span className="font-medium">{collectionsCount}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#6b6560]">Catalog items</span>
              <span className="font-medium">{products.length}</span>
            </div>
          </div>
        </AdminPanel>
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
        <AdminPanel title="Top Bar Message">
          <form onSubmit={handleTopBarSubmit} className="grid gap-4 px-4 py-4">
            <label className="flex items-center gap-3 text-[12.5px] text-[#1a1614]">
              <input
                type="checkbox"
                checked={topBar.enabled}
                onChange={(event) => setTopBar((current) => ({ ...current, enabled: event.target.checked }))}
              />
              <span>Override automatic sale message</span>
            </label>
            <AdminField label="Message">
              <AdminTextarea
                value={topBar.message}
                onChange={(event) => setTopBar((current) => ({ ...current, message: event.target.value }))}
                placeholder="New arrivals, free delivery threshold, Eid campaign, or any promo text."
              />
            </AdminField>
            <div className="grid gap-4 md:grid-cols-2">
              <AdminField label="Button Label">
                <AdminInput
                  value={topBar.ctaLabel}
                  onChange={(event) => setTopBar((current) => ({ ...current, ctaLabel: event.target.value }))}
                />
              </AdminField>
              <AdminField label="Button Link">
                <AdminInput
                  value={topBar.ctaHref}
                  onChange={(event) => setTopBar((current) => ({ ...current, ctaHref: event.target.value }))}
                />
              </AdminField>
            </div>
            <div className="flex flex-wrap gap-2 pt-2">
              <AdminPrimaryButton>Save Message</AdminPrimaryButton>
              <AdminSecondaryButton
                type="button"
                onClick={() => {
                  setTopBar(defaultTopBarSettings);
                  writeCatalogTopBarSettings(defaultTopBarSettings);
                }}
              >
                Reset
              </AdminSecondaryButton>
            </div>
          </form>
        </AdminPanel>

        <AdminPanel title={sliderButtonLabel}>
          <form onSubmit={handleSaleSubmit} className="grid gap-4 px-4 py-4">
            <AdminField label="Slider Title">
              <AdminInput
                value={saleForm.title}
                onChange={(event) => setSaleForm((current) => ({ ...current, title: event.target.value }))}
              />
            </AdminField>
            <AdminField label="Offer Description">
              <AdminTextarea
                value={saleForm.description}
                onChange={(event) => setSaleForm((current) => ({ ...current, description: event.target.value }))}
              />
            </AdminField>
            <div className="grid gap-4 md:grid-cols-2">
              <AdminField label="Discount Percent">
                <AdminInput
                  type="number"
                  value={saleForm.discountPercent}
                  onChange={(event) => setSaleForm((current) => ({ ...current, discountPercent: Number(event.target.value) }))}
                />
              </AdminField>
              <AdminField label="Banner Image URL">
                <AdminInput
                  value={saleForm.bannerImage}
                  onChange={(event) => setSaleForm((current) => ({ ...current, bannerImage: event.target.value }))}
                />
              </AdminField>
            </div>
            <AdminField label="Upload Banner Image">
              <AdminInput
                type="file"
                accept="image/*"
                onChange={async (event) => {
                  const file = event.target.files?.[0];
                  if (!file) return;
                  const bannerImage = await fileToDataUrl(file);
                  setSaleForm((current) => ({ ...current, bannerImage }));
                }}
              />
            </AdminField>
            <div className="grid gap-4 md:grid-cols-2">
              <AdminField label="Button Label">
                <AdminInput
                  value={saleForm.ctaLabel}
                  onChange={(event) => setSaleForm((current) => ({ ...current, ctaLabel: event.target.value }))}
                />
              </AdminField>
              <AdminField label="Button Link">
                <AdminInput
                  value={saleForm.ctaHref}
                  onChange={(event) => setSaleForm((current) => ({ ...current, ctaHref: event.target.value }))}
                />
              </AdminField>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <AdminField label="Start Date">
                <AdminInput
                  type="date"
                  value={saleForm.startDate}
                  onChange={(event) => setSaleForm((current) => ({ ...current, startDate: event.target.value }))}
                />
              </AdminField>
              <AdminField label="End Date">
                <AdminInput
                  type="date"
                  value={saleForm.endDate}
                  onChange={(event) => setSaleForm((current) => ({ ...current, endDate: event.target.value }))}
                />
              </AdminField>
            </div>
            <AdminField label="Banner Tone">
              <AdminSelect
                value={saleForm.bannerTone}
                onChange={(event) => setSaleForm((current) => ({ ...current, bannerTone: event.target.value as SiteSale["bannerTone"] }))}
              >
                <option value="dark">Dark overlay</option>
                <option value="light">Light overlay</option>
              </AdminSelect>
            </AdminField>
            <label className="flex items-center gap-3 text-[12.5px] text-[#1a1614]">
              <input
                type="checkbox"
                checked={saleForm.showOnHomepage}
                onChange={(event) => setSaleForm((current) => ({ ...current, showOnHomepage: event.target.checked }))}
              />
              <span>Show in hero slider</span>
            </label>
            <label className="flex items-center gap-3 text-[12.5px] text-[#1a1614]">
              <input
                type="checkbox"
                checked={saleForm.active}
                onChange={(event) => setSaleForm((current) => ({ ...current, active: event.target.checked }))}
              />
              <span>Campaign active</span>
            </label>
            <div className="flex flex-wrap gap-2 pt-2">
              <AdminPrimaryButton>{sliderButtonLabel}</AdminPrimaryButton>
              {editingSaleId ? (
                <AdminSecondaryButton type="button" onClick={resetSaleForm}>
                  Cancel
                </AdminSecondaryButton>
              ) : null}
            </div>
          </form>
        </AdminPanel>
      </div>

      <div className="mt-5">
        <AdminSectionHeader title="Hero Slider Campaigns" />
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
                {sales.length ? (
                  sales.map((sale) => (
                    <tr key={sale.id} className="align-top text-[12.5px] text-[#1a1614]">
                      <td className="border-b border-[#e8e2d9] px-4 py-3">
                        <AdminImageCell src={sale.bannerImage} alt={sale.title} />
                      </td>
                      <td className="border-b border-[#e8e2d9] px-4 py-3">
                        <div className="font-medium">{sale.title}</div>
                        <div className="mt-1 text-[11px] text-[#6b6560]">{sale.description}</div>
                        <div className="mt-2 text-[11px] text-[#6b6560]">
                          CTA: {sale.ctaLabel} to {sale.ctaHref}
                        </div>
                      </td>
                      <td className="border-b border-[#e8e2d9] px-4 py-3">{sale.discountPercent}%</td>
                      <td className="border-b border-[#e8e2d9] px-4 py-3 text-[11px] text-[#6b6560]">
                        {sale.startDate || "Open"} to {sale.endDate || "Open"}
                      </td>
                      <td className="border-b border-[#e8e2d9] px-4 py-3">
                        <div className="flex flex-col gap-2">
                          <AdminBadge tone={sale.active ? "success" : "muted"}>{sale.active ? "Active" : "Inactive"}</AdminBadge>
                          <AdminBadge tone={sale.showOnHomepage ? "info" : "muted"}>
                            {sale.showOnHomepage ? "Homepage" : "Hidden"}
                          </AdminBadge>
                        </div>
                      </td>
                      <td className="border-b border-[#e8e2d9] px-4 py-3">
                        <div className="flex flex-wrap gap-2">
                          <AdminSecondaryButton
                            type="button"
                            onClick={() => {
                              setEditingSaleId(sale.id);
                              setSaleForm(sale);
                            }}
                          >
                            Edit
                          </AdminSecondaryButton>
                          <AdminDangerButton
                            type="button"
                            onClick={() => {
                              const nextSales = sales.filter((item) => item.id !== sale.id);
                              setSales(nextSales);
                              setSalesCount(nextSales.length);
                              writeCatalogSales(nextSales);
                              if (editingSaleId === sale.id) resetSaleForm();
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
                    <td colSpan={6} className="px-4 py-8 text-center text-[12px] text-[#6b6560]">
                      No hero campaigns yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </AdminPanel>
      </div>

      <div className="mt-5">
        <AdminSectionHeader title="Recently Updated Products" />
        <AdminPanel>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-[#f8f5f0] text-left text-[10px] uppercase tracking-[0.1em] text-[#6b6560]">
                  <th className="border-b border-[#e8e2d9] px-4 py-3"></th>
                  <th className="border-b border-[#e8e2d9] px-4 py-3">Product</th>
                  <th className="border-b border-[#e8e2d9] px-4 py-3">Category</th>
                  <th className="border-b border-[#e8e2d9] px-4 py-3">Price</th>
                  <th className="border-b border-[#e8e2d9] px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentProducts.map((product) => (
                  <tr key={product.id} className="text-[12.5px] text-[#1a1614]">
                    <td className="border-b border-[#e8e2d9] px-4 py-3"><AdminImageCell src={product.image} alt={product.name} /></td>
                    <td className="border-b border-[#e8e2d9] px-4 py-3">
                      <div className="font-medium">{product.name}</div>
                      <div className="text-[11px] text-[#6b6560]">{product.fabric}</div>
                    </td>
                    <td className="border-b border-[#e8e2d9] px-4 py-3">{product.category}</td>
                    <td className="border-b border-[#e8e2d9] px-4 py-3">{formatPKR(product.salePrice ?? product.price)}</td>
                    <td className="border-b border-[#e8e2d9] px-4 py-3">
                      <AdminBadge tone={product.badge ? "warning" : "success"}>{product.badge || "active"}</AdminBadge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </AdminPanel>
      </div>
    </AdminFrame>
  );
}

function fileToDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}
