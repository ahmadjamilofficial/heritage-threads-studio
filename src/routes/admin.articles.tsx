import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { AdminFrame } from "@/components/site/AdminFrame";
import { useAuth } from "@/contexts/AuthContext";
import { articles } from "@/lib/site-data";

export const Route = createFileRoute("/admin/articles")({
  head: () => ({ meta: [{ title: "Admin Articles | Janjua Tailors" }] }),
  component: AdminArticlesPage,
});

function AdminArticlesPage() {
  const { user, isAdmin, loading, signOut } = useAuth();
  const nav = useNavigate();

  useEffect(() => {
    if (!loading && !user) nav({ to: "/auth" });
    if (!loading && user && !isAdmin) nav({ to: "/" });
  }, [isAdmin, loading, nav, user]);

  if (loading || !user || !isAdmin) return null;

  return (
    <AdminFrame title="Journal publishing" copy="The journal has both public and admin coverage now. This page can later map directly onto the article editor and publish state in Supabase." userEmail={user.email} onSignOut={signOut}>
      <div className="grid gap-4">
        {articles.map((article) => (
          <div key={article.slug} className="rounded-[1.8rem] border border-border bg-card p-6">
            <p className="text-[11px] uppercase tracking-[0.22em] text-clay">{article.category}</p>
            <h2 className="mt-3 text-2xl font-medium tracking-tight text-ink">{article.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-stone">{article.excerpt}</p>
          </div>
        ))}
      </div>
    </AdminFrame>
  );
}
