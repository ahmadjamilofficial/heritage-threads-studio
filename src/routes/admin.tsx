import { Outlet, createFileRoute, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { AdminFrame, AdminMetric, AdminPanel, AdminSectionHeader, AdminBadge, AdminImageCell } from "@/components/site/AdminFrame";
import { isPrivilegedAdminEmail, useAuth } from "@/contexts/AuthContext";
import { readCatalogArticles, readCatalogCollections, readCatalogProducts, readCatalogSales } from "@/lib/catalog-store";
import { readStoredOrders, type StoredOrder } from "@/lib/order-store";
import type { SiteProduct } from "@/lib/site-data";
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

  useEffect(() => {
    if (!loading && !user) nav({ to: "/auth" });
    if (!loading && user && !effectiveAdmin) nav({ to: "/" });
  }, [user, effectiveAdmin, loading, nav]);

  useEffect(() => {
    setProducts(readCatalogProducts());
    setOrders(readStoredOrders());
    setCollectionsCount(readCatalogCollections().length);
    setSalesCount(readCatalogSales().length);
    setArticlesCount(readCatalogArticles().length);
  }, []);

  const totalRevenue = useMemo(() => orders.reduce((sum, order) => sum + order.total, 0), [orders]);
  const recentOrders = useMemo(() => orders.slice(0, 6), [orders]);
  const recentProducts = useMemo(() => products.slice(0, 6), [products]);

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

  return (
    <AdminFrame
      title="Dashboard"
      copy="Overview of products, collections, orders, campaigns, and publishing."
      userEmail={user.email}
      onSignOut={signOut}
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <AdminMetric label="Products" value={products.length} accent="#b08a5a" />
        <AdminMetric label="Collections" value={collectionsCount} accent="#7F77DD" />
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
              <span className="text-[#6b6560]">Active collections</span>
              <span className="font-medium">{collectionsCount}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#6b6560]">Catalog items</span>
              <span className="font-medium">{products.length}</span>
            </div>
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
