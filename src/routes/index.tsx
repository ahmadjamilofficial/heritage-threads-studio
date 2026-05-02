import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { ProductCard } from "@/components/commerce/ProductCard";
import { PageShell } from "@/components/site/PageShell";
import { articles, atelierFacts, brandNarrative, categories, products, serviceBullets } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Janjua Tailors and Suiting | Bespoke Menswear Since 1978" },
      { name: "description", content: "Suits, sherwanis, shalwar kameez, and kurta hand-stitched on demand from Rawalpindi's finest atelier." },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <PageShell>
      <section className="relative min-h-[100dvh] overflow-hidden bg-ink grain">
        <img
          src={brandNarrative.heroImage}
          alt="Master sherwani in deep onyx with hand-finished tailoring"
          className="absolute inset-0 h-full w-full object-cover object-[60%_top] opacity-65"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/55 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />

        <div className="relative z-10 mx-auto grid min-h-[100dvh] max-w-[1400px] grid-cols-12 gap-6 px-5 pb-20 pt-24 md:px-10">
          <div className="col-span-12 flex flex-col justify-end reveal md:col-span-7">
            <div className="mb-6 flex items-center gap-4">
              <span className="block h-px w-10 bg-clay" />
              <span className="eyebrow text-gold-soft">Festive Edit · Summer 26</span>
            </div>
            <h1 className="display-xl text-ivory">
              Crafted
              <br />
              <span className="italic-display text-clay">of</span> Legacy
              <br />
              <span className="italic-display text-ivory/85">for the Gentleman</span>
            </h1>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-ivory/60 md:text-xl">
              Forty-eight years of hand tailoring from Rawalpindi&apos;s finest house, where heritage fabric meets contemporary silhouette.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link to="/shop" className="inline-flex items-center gap-3 rounded-full bg-clay px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.26em] text-ink btn-press hover:bg-gold-soft">
                Shop the Collection <ArrowRight size={14} strokeWidth={2} />
              </Link>
              <Link to="/bespoke" className="inline-flex items-center gap-3 rounded-full border border-ivory/25 px-8 py-4 text-[11px] font-medium uppercase tracking-[0.26em] text-ivory/85 btn-press hover:border-clay hover:text-clay">
                Bespoke Atelier
              </Link>
            </div>
          </div>

          <div className="col-span-12 flex items-end md:col-span-5 md:justify-end">
            <div className="glass-ink max-w-xs rounded-[2rem] p-8 reveal" style={{ ["--reveal-delay" as never]: "300ms" }}>
              <div className="eyebrow mb-1 text-gold-soft">Grand Festive Sale</div>
              <div className="display-lg leading-none text-ivory">
                50<span className="text-clay">%</span>
              </div>
              <div className="mt-1 text-[11px] uppercase tracking-[0.22em] text-ivory/55">Off · Site-wide</div>
              <div className="gold-rule my-4" />
              <div className="text-ivory/65">29 Apr to 10 May 2026</div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-parchment px-5 py-24 md:px-10">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <div className="eyebrow mb-2">The House</div>
              <h2 className="display-md text-ink">Shop by category</h2>
            </div>
            <Link to="/shop" className="hidden text-[11px] font-semibold uppercase tracking-[0.22em] underline-gold md:inline-block">
              View all
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-6">
            {categories.map((c, i) => (
              <Link
                key={c.slug}
                to={`/shop?cat=${c.slug}`}
                className="group relative aspect-[2/3] overflow-hidden rounded-[1.8rem] bg-stone reveal"
                style={{ ["--reveal-delay" as never]: `${i * 80}ms` }}
              >
                <img src={c.image} alt={c.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="text-sm font-medium uppercase tracking-[0.18em] text-ivory">{c.name}</div>
                  <div className="mt-1 text-xs italic text-ivory/60">{c.countLabel}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1400px] gap-8 px-5 py-24 md:px-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[2.4rem] border border-border/70 bg-card p-8 shadow-[0_20px_50px_-28px_rgba(23,19,17,0.3)] md:p-10">
          <div className="eyebrow mb-3">House Signature</div>
          <h2 className="display-lg text-ink">The storefront has to feel tailored too.</h2>
          <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-stone">
            The site now leans into the orange and off-black language of your mark instead of the previous generic app feel. Every section is built as a reusable storefront block so the remaining collections and admin views stay visually coherent.
          </p>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {serviceBullets.map((item) => (
              <div key={item} className="rounded-[1.6rem] border border-border/80 bg-parchment px-5 py-5">
                <div className="mb-3 h-1.5 w-14 rounded-full bg-clay" />
                <p className="text-sm leading-relaxed text-ink">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[2.4rem] bg-ink p-8 text-ivory md:p-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(240,125,12,0.22),transparent_40%)]" />
          <div className="relative">
            <BrandLogo />
            <p className="mt-10 max-w-md text-base leading-relaxed text-ivory/70">
              Janjua is not a marketplace brand. It is a tailoring house. That means clearer product context, disciplined merchandising, and client-facing order visibility instead of disposable catalog tiles.
            </p>
            <Link to="/account" className="mt-10 inline-flex items-center gap-3 rounded-full border border-white/15 px-6 py-3 text-[11px] uppercase tracking-[0.24em] text-ivory btn-press hover:border-clay hover:text-clay">
              Open account area <ArrowRight size={14} strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 pb-24 md:px-10">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <div className="eyebrow mb-2">Featured Pieces</div>
            <h2 className="display-md text-ink">Current rotation</h2>
          </div>
          <Link to="/shop" className="hidden text-[11px] font-semibold uppercase tracking-[0.22em] underline-gold md:inline-block">
            Browse catalog
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {products.slice(0, 3).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="relative flex h-[600px] items-center overflow-hidden grain">
        <img src={brandNarrative.heritageImage} alt="Hand-stitching by master tailor" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/45 to-transparent" />
        <div className="relative z-10 mx-auto max-w-[1400px] px-5 md:px-10">
          <div className="eyebrow mb-4 text-gold-soft">Atelier · Rawalpindi</div>
          <h2 className="display-lg text-ivory">
            Every stitch,
            <br />
            <span className="italic-display text-clay">by our hands.</span>
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ivory/65">
            Janjua does not outsource. From cutting and stitching to washing and final finishing, every garment passes only through the hands of our masters.
          </p>
          <Link to="/track" className="mt-10 inline-flex items-center gap-3 rounded-full border border-clay px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.26em] text-clay btn-press hover:bg-clay hover:text-ink">
            Track an order <ArrowRight size={14} strokeWidth={2} />
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-2 divide-x divide-white/10 bg-ink px-5 py-16 text-ivory md:grid-cols-4 md:px-10">
        {atelierFacts.map((fact) => (
          <div key={fact.value} className="px-4 text-center">
            <div className="font-display text-5xl leading-none text-clay md:text-6xl">{fact.value}</div>
            <div className="mt-3 text-[11px] uppercase tracking-[0.22em] text-ivory/45">{fact.label}</div>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-4xl bg-parchment px-5 py-24 text-center md:px-10">
        <span className="ornament-diamond" />
        <h2 className="display-lg mt-6 italic-display text-ink">&quot;A garment is patience, made visible.&quot;</h2>
        <div className="gold-rule mx-auto mt-8 max-w-xs" />
        <p className="mt-8 text-lg leading-relaxed text-stone">
          Made on demand, never from stock. From the moment you place your order, you watch it come alive through cutting, sewing, washing, quality check, and delivery.
        </p>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 pb-24 md:px-10">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <div className="eyebrow mb-2">Journal</div>
            <h2 className="display-md text-ink">Editorial notes from the house</h2>
          </div>
          <Link to="/journal" className="hidden text-[11px] font-semibold uppercase tracking-[0.22em] underline-gold md:inline-block">
            Read all
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {articles.map((article) => (
            <article key={article.slug} className="overflow-hidden rounded-[2rem] border border-border/80 bg-card">
              <img src={article.image} alt={article.title} className="aspect-[4/3] w-full object-cover" />
              <div className="p-6">
                <p className="text-[11px] uppercase tracking-[0.24em] text-clay">
                  {article.category} · {article.readTime}
                </p>
                <h3 className="mt-3 text-2xl font-medium tracking-tight text-ink">{article.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-stone">{article.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
