import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ivory">
      <div className="border-b border-gold/15 px-6 md:px-12 py-12 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <div className="eyebrow text-gold-soft mb-3">The House Letter</div>
          <h3 className="display-md text-ivory">Sign up for early access</h3>
          <p className="font-serif-jt italic text-ivory/55 mt-2 max-w-md">
            New arrivals, festive drops, and atelier stories — delivered with restraint.
          </p>
        </div>
        <form className="flex w-full max-w-md ml-auto" onSubmit={(e) => e.preventDefault()}>
          <input
            type="email"
            placeholder="your@email.com"
            className="flex-1 bg-white/5 border border-ivory/15 text-ivory placeholder:text-ivory/30 px-4 py-3 text-sm outline-none focus:border-gold"
          />
          <button className="bg-gold text-ink px-6 text-[11px] tracking-[0.22em] uppercase font-semibold btn-press hover:bg-gold-soft">
            Subscribe
          </button>
        </form>
      </div>

      <div className="px-6 md:px-12 py-16 grid md:grid-cols-4 gap-12">
        <div className="md:col-span-1">
          <div className="font-display text-3xl font-semibold">Janjua</div>
          <div className="kicker text-ivory/40 mt-1">Tailors & Suiting · Est. 1978</div>
          <p className="font-serif-jt text-ivory/50 mt-5 leading-relaxed max-w-xs">
            Four decades of master tailoring from the heart of Rawalpindi. Every garment cut, stitched, washed and finished by hand — for the gentleman who knows.
          </p>
        </div>

        {[
          { h: "House", links: [["About", "/about"], ["Journal", "/journal"], ["Stores", "/stores"], ["Bespoke", "/bespoke"]] },
          { h: "Care", links: [["Track Order", "/track"], ["Shipping", "/shipping"], ["Returns", "/returns"], ["Sizing", "/sizing"]] },
          { h: "Reach", links: [["+92 51 555 0001", "tel:+92515550001"], ["info@janjuatailors.com", "mailto:info@janjuatailors.com"], ["Saddar, Rawalpindi", "/stores"]] },
        ].map((col) => (
          <div key={col.h}>
            <div className="eyebrow text-ivory mb-4">{col.h}</div>
            <ul className="space-y-2.5">
              {col.links.map(([l, href]) => (
                <li key={l}>
                  <Link to={href} className="font-serif-jt text-ivory/55 hover:text-gold underline-gold text-[15px]">{l}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-ivory/8 px-6 md:px-12 py-5 flex flex-col md:flex-row gap-2 justify-between items-center text-[11px] tracking-[0.18em] uppercase text-ivory/30">
        <span>© 2026 Janjua Tailors & Suiting</span>
        <div className="flex gap-6">
          <Link to="/privacy" className="hover:text-gold">Privacy</Link>
          <Link to="/terms" className="hover:text-gold">Terms</Link>
        </div>
      </div>
    </footer>
  );
}
