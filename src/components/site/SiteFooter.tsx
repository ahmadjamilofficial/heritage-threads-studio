import { ArrowRight } from "lucide-react";
import { useState, type ReactNode } from "react";

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Stores", href: "/stores" },
  { label: "Experience", href: "/experience" },
  { label: "Vision", href: "/vision" },
];

const supportLinks = [
  { label: "Contact Us", href: "/contact" },
  { label: "Delivery & Orders", href: "/shipping" },
  { label: "Returns & Exchanges", href: "/returns" },
  { label: "Track My Order", href: "/track" },
];

const connectLinks = [
  { label: "Instagram", href: "#" },
  { label: "Facebook", href: "#" },
  { label: "YouTube", href: "#" },
  { label: "Pinterest", href: "#" },
];

const collectionLinks = [
  { label: "Festive Edit", href: "/collections/festive-edit" },
  { label: "Summer Wear", href: "/collections/summer-light" },
  { label: "Minimalism", href: "/collections/minimal-line" },
  { label: "Wedding House", href: "/collections/wedding-house" },
];

export function SiteFooter() {
  const [email, setEmail] = useState("");

  return (
    <footer className="bg-[#1c1c1c] text-[#bbbbbb]">
      <div className="mx-auto grid max-w-[1440px] gap-9 px-6 pb-12 pt-[60px] md:grid-cols-2 xl:grid-cols-[1fr_1fr_1fr_1fr_1.7fr]">
        <FooterColumn title="Contact">
          <div className="text-[11px] leading-[1.55] text-[#888888]">+92 322 3213800</div>
          <div className="mt-2 text-[11px] leading-[1.55] text-[#888888]">Mon-Sat | 12:00 PM - 10:00 PM</div>
          <div className="text-[11px] leading-[1.55] text-[#888888]">Sun | 11:00 AM - 4:00 PM</div>
          <a href="mailto:eshop@janjua.com" className="mt-3 block text-[11px] text-[#888888] transition-colors duration-200 hover:text-[#e0e0e0]">
            eshop@janjua.com
          </a>
        </FooterColumn>

        <FooterColumn title="Company" links={companyLinks} />
        <FooterColumn title="Support" links={supportLinks} />
        <FooterColumn title="Connect" links={connectLinks} />

        <div>
          <div className="mb-[18px] text-[9.5px] font-bold uppercase tracking-[0.28em] text-white">Sign Up For Our Newsletter</div>
          <p className="text-[10px] leading-[1.65] text-[#666666]">
            By providing your email, you agree to receive campaign updates and accept our privacy and service terms.
          </p>
          <div className="mt-[14px] flex h-10">
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Email Address"
              className="flex-1 border border-r-0 border-[#3a3a3a] bg-[#272727] px-[14px] text-[10px] uppercase tracking-[0.08em] text-[#dddddd] outline-none placeholder:text-[9.5px] placeholder:text-[#555555]"
            />
            <button className="flex w-11 items-center justify-center bg-[#9b410f] text-white transition-colors duration-200 hover:bg-[#b85016]" aria-label="Join newsletter">
              <ArrowRight size={18} strokeWidth={1.7} />
            </button>
          </div>
          <div className="mt-4 flex flex-wrap gap-[5px]">
            {["Visa", "MC", "JCB", "Amex", "Paypal", "Easypaisa", "JazzCash"].map((label) => (
              <span key={label} className="bg-white px-[7px] py-[3px] text-[7.5px] font-bold uppercase tracking-[0.05em] text-[#222222]">
                {label}
              </span>
            ))}
          </div>
          <div className="mt-5">
            <div className="mb-3 text-[9.5px] font-bold uppercase tracking-[0.28em] text-white">Collections</div>
            {collectionLinks.map((item) => (
              <a key={item.label} href={item.href} className="block text-[11px] leading-[1.9] text-[#888888] transition-colors duration-200 hover:text-[#e0e0e0]">
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-[#2c2c2c]">
        <div className="mx-auto flex h-[46px] max-w-[1440px] items-center justify-between px-6 text-[10px] text-[#555555]">
          <div className="flex gap-[22px]">
            <a href="/terms" className="text-[9px] font-semibold uppercase tracking-[0.1em] transition-colors duration-200 hover:text-[#e0e0e0]">
              Terms & Conditions
            </a>
            <a href="/privacy" className="text-[9px] font-semibold uppercase tracking-[0.1em] transition-colors duration-200 hover:text-[#e0e0e0]">
              Privacy Policy
            </a>
          </div>
          <div className="text-[9.5px]">2026 Janjua Tailors. All rights reserved.</div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
  children,
}: {
  title: string;
  links?: { label: string; href: string }[];
  children?: ReactNode;
}) {
  return (
    <div>
      <div className="mb-[18px] text-[9.5px] font-bold uppercase tracking-[0.28em] text-white">{title}</div>
      {links
        ? links.map((item) => (
            <a key={item.label} href={item.href} className="block text-[11px] leading-[1.9] text-[#888888] transition-colors duration-200 hover:text-[#e0e0e0]">
              {item.label}
            </a>
          ))
        : children}
    </div>
  );
}
