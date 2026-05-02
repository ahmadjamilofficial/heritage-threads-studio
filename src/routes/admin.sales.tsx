import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { AdminFrame } from "@/components/site/AdminFrame";
import { useAuth } from "@/contexts/AuthContext";

export const Route = createFileRoute("/admin/sales")({
  head: () => ({ meta: [{ title: "Admin Sales | Janjua Tailors" }] }),
  component: AdminSalesPage,
});

function AdminSalesPage() {
  const { user, isAdmin, loading, signOut } = useAuth();
  const nav = useNavigate();

  useEffect(() => {
    if (!loading && !user) nav({ to: "/auth" });
    if (!loading && user && !isAdmin) nav({ to: "/" });
  }, [isAdmin, loading, nav, user]);

  if (loading || !user || !isAdmin) return null;

  return (
    <AdminFrame title="Sales campaigns" copy="This module is shaped for the existing `sales` table and gives you a page for campaign windows, banner language, and discount control." userEmail={user.email} onSignOut={signOut}>
      <div className="grid gap-4 md:grid-cols-2">
        {[
          ["Grand Festive Sale", "29 Apr to 10 May 2026", "50 percent off selected ceremony and suiting pieces."],
          ["Summer Fabric Cut", "15 May to 31 May 2026", "Lightweight unstitched and kurta assortment push."],
        ].map(([title, dates, copy]) => (
          <div key={title} className="rounded-[1.8rem] border border-border bg-card p-6">
            <p className="text-[11px] uppercase tracking-[0.22em] text-clay">{dates}</p>
            <h2 className="mt-3 text-2xl font-medium tracking-tight text-ink">{title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-stone">{copy}</p>
          </div>
        ))}
      </div>
    </AdminFrame>
  );
}
