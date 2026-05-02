import { Link } from "@tanstack/react-router";
import { Search, Heart, ShoppingBag, User } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";

export function SiteHeader() {
  const { count } = useCart();
  const { isAdmin } = useAuth();
  return (
    <header className="sticky top-0 z-50 bg-parchment border-b border-border">
      {/* marquee */}
      <div className="bg-ink text-ivory overflow-hidden whitespace-nowrap py-2.5">
        <div className="marquee">
          {[0, 1].map((k) => (
            <div key={k} className="flex gap-16 px-8 shrink-0">
              {[
                "Grand Festive Sale — Up to 50% Off",
                "Free Shipping on Orders Above PKR 3,000",
                "Bespoke Tailoring Since 1978",
                "New Summer Collection '26 — Now Live",
                "Hand-Stitched · On-Demand · Crafted in Rawalpindi",
              ].map((t, i) => (
                <span key={i} className="kicker text-ivory/60">{t}</span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between px-6 md:px-12 h-20">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full bg-ink flex items-center justify-center relative">
            <span className="absolute inset-1.5 rounded-full border border-gold/40" />
            <span className="ornament-diamond" />
          </div>
          <div className="leading-none">
            <div className="font-display text-2xl font-semibold tracking-tight text-ink">
              Janjua
            </div>
            <div className="kicker text-[9px] text-stone mt-0.5">Tailors · Est. 1978</div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {[
            ["New", "/shop?cat=new"],
            ["Suits", "/shop?cat=suits"],
            ["Shalwar Kameez", "/shop?cat=shalwar-kameez"],
            ["Sherwanis", "/shop?cat=sherwanis"],
            ["Kurta", "/shop?cat=kurta"],
            ["Unstitched", "/shop?cat=unstitched"],
            ["Journal", "/journal"],
            ["Sale", "/shop?sale=1"],
          ].map(([label, href]) => (
            <Link key={label} to={href} className="px-3 py-2 text-[12px] tracking-[0.18em] uppercase font-medium text-ink hover:text-gold underline-gold">
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button className="text-ink hover:text-gold btn-press" aria-label="Search"><Search size={18} strokeWidth={1.5} /></button>
          <Link to="/track" className="hidden md:block text-[11px] tracking-[0.2em] uppercase underline-gold">Track</Link>
          <Link to={isAdmin ? "/admin" : "/auth"} className="text-ink hover:text-gold btn-press" aria-label="Account">
            <User size={18} strokeWidth={1.5} />
          </Link>
          <Link to="/cart" className="relative flex items-center gap-2 bg-ink text-ivory px-4 py-2.5 text-[11px] tracking-[0.22em] uppercase font-medium btn-press hover:bg-gold hover:text-ink">
            <ShoppingBag size={15} strokeWidth={1.5} />
            <span>Bag</span>
            <span className="text-gold-soft">({count})</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
