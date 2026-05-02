import { Link } from "@tanstack/react-router";
import { BrandLogo } from "@/components/brand/BrandLogo";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ivory">
      <div className="mx-auto grid max-w-[1400px] items-center gap-8 border-b border-white/10 px-5 py-12 md:grid-cols-2 md:px-10">
        <div>
          <div className="eyebrow mb-3 text-gold-soft">The House Letter</div>
          <h3 className="display-md text-ivory">Sign up for early access</h3>
          <p className="mt-2 max-w-md text-ivory/55">
            New arrivals, festive drops, and atelier stories delivered with restraint.
          </p>
        </div>
        <form className="ml-auto flex w-full max-w-md" onSubmit={(e) => e.preventDefault()}>
          <input
            type="email"
            placeholder="your@email.com"
            className="flex-1 border border-white/15 bg-white/5 px-4 py-3 text-sm text-ivory outline-none placeholder:text-ivory/30 focus:border-clay"
          />
          <button className="bg-clay px-6 text-[11px] font-semibold uppercase tracking-[0.22em] text-ink btn-press hover:bg-gold-soft">
            Subscribe
          </button>
        </form>
      </div>

      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-16 md:grid-cols-4 md:px-10">
        <div className="md:col-span-1">
          <BrandLogo className="inline-block" />
          <p className="mt-5 max-w-xs text-base leading-relaxed text-ivory/50">
            Four decades of master tailoring from the heart of Rawalpindi. Every garment is cut, stitched, washed, and finished by hand.
          </p>
        </div>

        {[
          { h: "House", links: [["About", "/about"], ["Journal", "/journal"], ["Stores", "/stores"], ["Bespoke", "/bespoke"]] },
          { h: "Care", links: [["Track Order", "/track"], ["Shipping", "/shipping"], ["Returns", "/returns"], ["Sizing", "/sizing"]] },
          { h: "Reach", links: [["+92 51 555 0001", "tel:+92515550001"], ["info@janjuatailors.com", "mailto:info@janjuatailors.com"], ["Saddar, Rawalpindi", "/stores"]] },
        ].map((col) => (
          <div key={col.h}>
            <div className="eyebrow mb-4 text-ivory">{col.h}</div>
            <ul className="space-y-2.5">
              {col.links.map(([label, href]) => (
                <li key={label}>
                  <Link to={href} className="text-[15px] text-ivory/55 underline-gold hover:text-clay">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-2 border-t border-white/8 px-5 py-5 text-[11px] uppercase tracking-[0.18em] text-ivory/30 md:flex-row md:px-10">
        <span>© 2026 Janjua Tailors and Suiting</span>
        <div className="flex gap-6">
          <Link to="/privacy" className="hover:text-clay">
            Privacy
          </Link>
          <Link to="/terms" className="hover:text-clay">
            Terms
          </Link>
        </div>
      </div>
    </footer>
  );
}
