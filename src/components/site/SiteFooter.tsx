import { Link } from "@tanstack/react-router";
import { BrandLogo } from "@/components/brand/BrandLogo";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#e6e0d8] bg-white">
      <div className="mx-auto grid max-w-[1200px] gap-8 px-5 py-9 md:grid-cols-[1.3fr_1fr_1fr_1fr_1.3fr]">
        <div>
          <BrandLogo className="inline-block" />
          <p className="mt-4 max-w-xs text-[11px] leading-5 text-[#716c64]">
            Janjua Tailors designs menswear rooted in Pakistani tailoring, from ceremonial silhouettes to premium shirts, polos, suiting, and customized stitching.
          </p>
        </div>

        <div>
          <div className="mb-3 text-[10px] font-bold uppercase tracking-[0.12em] text-[#111]">Information</div>
          {["About Us", "Contact Us", "How To Order", "Size Guide", "Returns & Exchange Policy", "Blog"].map((item) => (
            <Link key={item} to={item === "About Us" ? "/about" : item === "Contact Us" ? "/stores" : item === "Size Guide" ? "/sizing" : item === "Returns & Exchange Policy" ? "/returns" : "/journal"} className="mb-1.5 block text-[10px] uppercase tracking-[0.08em] text-[#6e6962] hover:text-[#111]">
              {item}
            </Link>
          ))}
        </div>

        <div>
          <div className="mb-3 text-[10px] font-bold uppercase tracking-[0.12em] text-[#111]">Customer Services</div>
          {["Shipping Policy", "Payment Options", "FAQ's", "Made To Measure", "Made To Measure Stores", "Feedback"].map((item) => (
            <Link key={item} to={item === "Shipping Policy" ? "/shipping" : item === "Made To Measure" ? "/bespoke" : "/terms"} className="mb-1.5 block text-[10px] uppercase tracking-[0.08em] text-[#6e6962] hover:text-[#111]">
              {item}
            </Link>
          ))}
        </div>

        <div>
          <div className="mb-3 text-[10px] font-bold uppercase tracking-[0.12em] text-[#111]">Store Information</div>
          <div className="space-y-1.5 text-[10px] uppercase tracking-[0.08em] text-[#6e6962]">
            <p>+92 322 3213800</p>
            <p>GT Road, Gujranwala</p>
            <p>AskUs@JanjuaTailors.com</p>
            <p>Mon-Sat: 10:00AM to 06:00PM</p>
          </div>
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
          <div className="mt-3 flex flex-wrap gap-2">
            {["VISA", "MC", "AMEX", "UBL", "HBL", "MCB"].map((item) => (
              <span key={item} className="bg-[#f0ece6] px-2 py-1 text-[9px] font-bold text-[#666]">{item}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1200px] flex-col gap-2 border-t border-[#e6e0d8] px-5 py-3 text-[9px] uppercase tracking-[0.12em] text-[#8a847c] md:flex-row md:items-center md:justify-between">
        <span>2026 Janjua Tailors. All Rights Reserved</span>
        <div className="flex gap-5">
          <Link to="/terms">Terms & Conditions</Link>
          <Link to="/privacy">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  );
}
