import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { ArrowRight } from "lucide-react";
import heroImg from "@/assets/hero-sherwani.jpg";
import heritageImg from "@/assets/heritage-craft.jpg";
import catSuits from "@/assets/cat-suits.jpg";
import catShalwar from "@/assets/cat-shalwar.jpg";
import catSherwani from "@/assets/cat-sherwani.jpg";
import catKurta from "@/assets/cat-kurta.jpg";
import catUnstitched from "@/assets/cat-unstitched.jpg";
import catFootwear from "@/assets/cat-footwear.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Janjua Tailors & Suiting — Bespoke Menswear, Hand-Crafted Since 1978" },
      { name: "description", content: "Suits, sherwanis, shalwar kameez & kurta — hand-stitched on demand from Rawalpindi's finest atelier." },
    ],
  }),
  component: Home,
});

const CATS = [
  { name: "Sherwanis", img: catSherwani, slug: "sherwanis", count: "32 Styles" },
  { name: "Shalwar Kameez", img: catShalwar, slug: "shalwar-kameez", count: "64 Styles" },
  { name: "Suits", img: catSuits, slug: "suits", count: "48 Styles" },
  { name: "Kurta", img: catKurta, slug: "kurta", count: "62 Styles" },
  { name: "Unstitched", img: catUnstitched, slug: "unstitched", count: "90 Fabrics" },
  { name: "Footwear", img: catFootwear, slug: "footwear", count: "21 Styles" },
];

function Home() {
  return (
    <>
      <SiteHeader />

      {/* HERO — asymmetric split, left-aligned editorial */}
      <section className="relative min-h-[100dvh] bg-ink overflow-hidden grain">
        <img src={heroImg} alt="Master sherwani in deep onyx with hand-embroidered gold thread" className="absolute inset-0 w-full h-full object-cover object-[60%_top] opacity-70" width={1920} height={1080} />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/55 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />

        <div className="relative z-10 grid grid-cols-12 gap-6 px-6 md:px-16 pt-24 pb-20 min-h-[100dvh]">
          <div className="col-span-12 md:col-span-7 flex flex-col justify-end reveal">
            <div className="flex items-center gap-4 mb-6">
              <span className="block w-10 h-px bg-gold" />
              <span className="eyebrow text-gold-soft">Festive Edit · Summer '26</span>
            </div>
            <h1 className="display-xl text-ivory">
              Crafted<br />
              <span className="italic-display text-gold">of</span> Legacy<br />
              <span className="italic-display text-ivory/85">for the Gentleman</span>
            </h1>
            <p className="font-serif-jt italic text-ivory/55 text-lg md:text-xl mt-8 max-w-md leading-relaxed">
              Forty-eight years of hand tailoring from Rawalpindi's finest house — where heritage fabric meets contemporary silhouette.
            </p>
            <div className="flex flex-wrap gap-3 mt-10">
              <Link to="/shop" className="inline-flex items-center gap-3 bg-gold text-ink px-8 py-4 text-[11px] tracking-[0.26em] uppercase font-semibold btn-press hover:bg-gold-soft">
                Shop the Collection <ArrowRight size={14} strokeWidth={2} />
              </Link>
              <Link to="/bespoke" className="inline-flex items-center gap-3 border border-ivory/25 text-ivory/85 px-8 py-4 text-[11px] tracking-[0.26em] uppercase font-medium btn-press hover:border-gold hover:text-gold">
                Bespoke Atelier
              </Link>
            </div>
          </div>

          {/* Sale block — bottom right */}
          <div className="col-span-12 md:col-span-5 flex md:justify-end items-end">
            <div className="glass-ink p-8 max-w-xs reveal" style={{ ['--reveal-delay' as never]: '300ms' }}>
              <div className="eyebrow text-gold-soft mb-1">Grand Festive Sale</div>
              <div className="display-lg text-ivory leading-none">
                50<span className="text-gold">%</span>
              </div>
              <div className="kicker text-ivory/55 mt-1">Off · Site-wide</div>
              <div className="gold-rule my-4" />
              <div className="font-serif-jt italic text-ivory/65">29 Apr — 10 May 2026</div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="px-6 md:px-12 py-24 bg-parchment">
        <div className="flex items-end justify-between mb-10">
          <div>
            <div className="eyebrow mb-2">The House</div>
            <h2 className="display-md text-ink">Shop by category</h2>
          </div>
          <Link to="/shop" className="hidden md:inline-block text-[11px] tracking-[0.22em] uppercase font-semibold underline-gold">View all</Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {CATS.map((c, i) => (
            <Link key={c.slug} to={`/shop?cat=${c.slug}`} className="group relative aspect-[2/3] overflow-hidden bg-stone reveal" style={{ ['--reveal-delay' as never]: `${i * 80}ms` }}>
              <img src={c.img} alt={c.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <div className="font-display text-ivory text-sm tracking-[0.18em] uppercase">{c.name}</div>
                <div className="font-serif-jt italic text-ivory/55 text-xs mt-1">{c.count}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* HERITAGE BAND */}
      <section className="relative h-[600px] overflow-hidden flex items-center grain">
        <img src={heritageImg} alt="Hand-stitching by master tailor" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/45 to-transparent" />
        <div className="relative z-10 px-6 md:px-16 max-w-2xl">
          <div className="eyebrow text-gold-soft mb-4">Atelier · Rawalpindi</div>
          <h2 className="display-lg text-ivory">
            Every stitch,<br /><span className="italic-display text-gold">by our hands.</span>
          </h2>
          <p className="font-serif-jt text-ivory/65 text-lg mt-6 leading-relaxed max-w-md">
            Janjua does not outsource. From cutting and stitching to washing and final finishing — every garment passes only through the hands of our masters. You will see each phase of your order, in real time.
          </p>
          <Link to="/track" className="inline-flex items-center gap-3 mt-10 border border-gold text-gold px-8 py-4 text-[11px] tracking-[0.26em] uppercase font-semibold btn-press hover:bg-gold hover:text-ink">
            Track an order <ArrowRight size={14} strokeWidth={2} />
          </Link>
        </div>
      </section>

      {/* HERITAGE NUMBERS */}
      <section className="bg-ink text-ivory px-6 md:px-12 py-16 grid grid-cols-2 md:grid-cols-4 divide-x divide-gold/15">
        {[
          ["1978", "Founded · Rawalpindi"],
          ["48+", "Years of Legacy"],
          ["12", "Stores Nationwide"],
          ["500K+", "Loyal Patrons"],
        ].map(([n, l]) => (
          <div key={n} className="px-6 text-center">
            <div className="font-display text-5xl md:text-6xl text-gold leading-none">{n}</div>
            <div className="kicker text-ivory/45 mt-3">{l}</div>
          </div>
        ))}
      </section>

      {/* PROMISE */}
      <section className="px-6 md:px-12 py-24 bg-parchment text-center max-w-4xl mx-auto">
        <span className="ornament-diamond" />
        <h2 className="display-lg italic-display text-ink mt-6">"A garment is patience, made visible."</h2>
        <div className="gold-rule mt-8 max-w-xs mx-auto" />
        <p className="font-serif-jt text-stone text-lg mt-8 leading-relaxed">
          Made on demand, never from stock. Cut for you, stitched for you, washed and finished for you. From the moment you place your order, you watch it come alive — fabric cutting, sewing, washing, quality check, and finally, delivery to your door.
        </p>
      </section>

      <SiteFooter />
    </>
  );
}
