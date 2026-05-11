import { Link } from "@tanstack/react-router";
import { BrandLogo } from "@/components/brand/BrandLogo";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#e6e0d8] bg-white">
      <div className="site-shell grid gap-8 px-5 py-10 md:grid-cols-2 md:px-8 xl:grid-cols-[1.25fr_1fr_1fr_1.1fr]">
        <div>
          <BrandLogo compact className="inline-block" />
          <p className="mt-4 max-w-xs text-[11px] leading-5 text-[#716c64]">
            Janjua Tailors designs menswear rooted in Pakistani tailoring, from ceremonial silhouettes to premium shirts, polos, suiting, and customized stitching.
          </p>
          <p className="mt-4 max-w-xs text-[10px] uppercase tracking-[0.12em] text-[#8a847c]">
            Refined Pakistani menswear for contemporary wardrobes.
          </p>
        </div>

        <div>
          <div className="mb-3 text-[10px] font-bold uppercase tracking-[0.12em] text-[#111]">Explore</div>
          {[
            { label: "About Us", to: "/about" as const },
            { label: "Experience", to: "/experience" as const },
            { label: "Vision", to: "/vision" as const },
            { label: "Journal", to: "/journal" as const },
            { label: "Contact", to: "/contact" as const },
          ].map((item) => (
            <Link key={item.label} to={item.to} className="mb-1.5 block text-[10px] uppercase tracking-[0.08em] text-[#6e6962] hover:text-[#111]">
              {item.label}
            </Link>
          ))}
        </div>

        <div>
          <div className="mb-3 text-[10px] font-bold uppercase tracking-[0.12em] text-[#111]">Help</div>
          {[
            { label: "Shipping Policy", to: "/shipping" as const },
            { label: "Returns & Exchanges", to: "/returns" as const },
            { label: "Size Guide", to: "/size-guide" as const },
            { label: "Track My Order", to: "/track" as const },
            { label: "Store Locator", to: "/stores" as const },
            { label: "Bespoke Tailoring", to: "/bespoke" as const },
          ].map((item) => (
            <Link key={item.label} to={item.to} className="mb-1.5 block text-[10px] uppercase tracking-[0.08em] text-[#6e6962] hover:text-[#111]">
              {item.label}
            </Link>
          ))}
        </div>

        <div>
          <div className="mb-3 text-[10px] font-bold uppercase tracking-[0.12em] text-[#111]">Newsletter</div>
          <div className="flex border border-[#d7d1c8]">
            <input className="flex-1 px-3 py-2.5 text-[10px] uppercase tracking-[0.12em] outline-none" placeholder="Email Address" />
            <button className="bg-[#1f1d1a] px-4 text-white">+</button>
          </div>
          <p className="mt-3 text-[9px] leading-4 text-[#8a847c]">
            By providing your email, you agree to receive marketing email and accept our privacy policy and terms.
          </p>
          <div className="mt-4 space-y-1.5 text-[10px] uppercase tracking-[0.08em] text-[#6e6962]">
            <p>+92 322 3213800</p>
            <p>GT road, gondawala chowk, Gujranwala</p>
            <p>Janjuatailorss@gmail.com</p>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {["VISA", "MC", "AMEX", "UBL", "HBL", "MCB"].map((item) => (
              <span key={item} className="bg-[#f0ece6] px-2 py-1 text-[9px] font-bold text-[#666]">{item}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="site-shell flex flex-col gap-2 border-t border-[#e6e0d8] px-5 py-3 text-[9px] uppercase tracking-[0.12em] text-[#8a847c] md:flex-row md:items-center md:justify-between md:px-8">
        <span>2026 Janjua Tailors. All Rights Reserved</span>
        <div className="flex gap-5">
          <Link to="/terms">Terms & Conditions</Link>
          <Link to="/privacy">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  );
}
