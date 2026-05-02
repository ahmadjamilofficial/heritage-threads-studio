import { createFileRoute } from "@tanstack/react-router";
import { PageHero, PageShell } from "@/components/site/PageShell";
import { articles } from "@/lib/site-data";

export const Route = createFileRoute("/journal")({
  head: () => ({ meta: [{ title: "Journal | Janjua Tailors" }] }),
  component: JournalPage,
});

function JournalPage() {
  return (
    <PageShell>
      <PageHero eyebrow="Journal" title="Notes on tailoring, fabric, and ceremony" copy="This editorial section now matches the main visual system and is ready to map onto the `articles` table already present in Supabase." />
      <section className="mx-auto grid max-w-[1400px] gap-6 px-5 py-12 md:grid-cols-3 md:px-10">
        {articles.map((article) => (
          <article key={article.slug} className="overflow-hidden rounded-[2rem] border border-border/80 bg-card">
            <img src={article.image} alt={article.title} className="aspect-[4/3] w-full object-cover" />
            <div className="p-6">
              <p className="text-[11px] uppercase tracking-[0.24em] text-clay">
                {article.category} · {article.readTime}
              </p>
              <h2 className="mt-3 text-2xl font-medium tracking-tight text-ink">{article.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-stone">{article.excerpt}</p>
            </div>
          </article>
        ))}
      </section>
    </PageShell>
  );
}
