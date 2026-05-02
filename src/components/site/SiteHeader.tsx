import { Link } from "@tanstack/react-router";
import { Search, ShoppingBag, User } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import { mainNav } from "@/lib/site-data";

export function SiteHeader() {
  const { count } = useCart();
  const { isAdmin } = useAuth();

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-parchment/95 backdrop-blur">
      <div className="overflow-hidden whitespace-nowrap bg-ink py-2.5 text-ivory">
        <div className="marquee">
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 gap-16 px-8">
              {[
                "Grand Festive Sale up to 50 percent off",
                "Free shipping on orders above PKR 3,000",
                "Bespoke tailoring since 1978",
                "New Summer Collection 26 now live",
                "Hand-stitched on demand in Rawalpindi",
              ].map((t, i) => (
                <span key={i} className="kicker text-ivory/60">
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto flex h-24 max-w-[1400px] items-center justify-between gap-6 px-5 md:px-10">
        <BrandLogo compact />

        <nav className="hidden items-center gap-1 lg:flex">
          {mainNav.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="px-3 py-2 text-[12px] font-medium uppercase tracking-[0.18em] text-ink underline-gold hover:text-clay"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link to="/shop" className="text-ink transition hover:text-clay" aria-label="Search">
            <Search size={18} strokeWidth={1.5} />
          </Link>
          <Link to="/track" className="hidden text-[11px] uppercase tracking-[0.2em] underline-gold md:block">
            Track
          </Link>
          <Link to={isAdmin ? "/admin" : "/account"} className="text-ink transition hover:text-clay" aria-label="Account">
            <User size={18} strokeWidth={1.5} />
          </Link>
          <Link
            to="/cart"
            className="relative flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.22em] text-ivory btn-press hover:bg-clay hover:text-ink"
          >
            <ShoppingBag size={15} strokeWidth={1.5} />
            <span>Bag</span>
            <span className="text-gold-soft">({count})</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
