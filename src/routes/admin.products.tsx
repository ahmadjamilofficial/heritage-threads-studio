import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { AdminFrame } from "@/components/site/AdminFrame";
import { useAuth } from "@/contexts/AuthContext";
import { products } from "@/lib/site-data";
import { formatPKR } from "@/lib/constants";

export const Route = createFileRoute("/admin/products")({
  head: () => ({ meta: [{ title: "Admin Products | Janjua Tailors" }] }),
  component: AdminProductsPage,
});

function AdminProductsPage() {
  const { user, isAdmin, loading, signOut } = useAuth();
  const nav = useNavigate();

  useEffect(() => {
    if (!loading && !user) nav({ to: "/auth" });
    if (!loading && user && !isAdmin) nav({ to: "/" });
  }, [isAdmin, loading, nav, user]);

  if (loading || !user || !isAdmin) return null;

  return (
    <AdminFrame title="Product catalog" copy="Products, pricing, and category positioning are surfaced here in a structure that aligns with the database schema and the new storefront." userEmail={user.email} onSignOut={signOut}>
      <div className="grid gap-4">
        {products.map((product) => (
          <div key={product.id} className="grid gap-4 rounded-[1.6rem] border border-border bg-card p-5 md:grid-cols-[1fr_auto_auto] md:items-center">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-clay">{product.category}</p>
              <h2 className="mt-2 text-2xl font-medium tracking-tight text-ink">{product.name}</h2>
              <p className="mt-2 text-sm text-stone">{product.description}</p>
            </div>
            <div className="text-sm text-stone">{formatPKR(product.salePrice ?? product.price)}</div>
            <button className="rounded-full border border-border px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-ink hover:border-clay hover:text-clay">
              Edit placeholder
            </button>
          </div>
        ))}
      </div>
    </AdminFrame>
  );
}
