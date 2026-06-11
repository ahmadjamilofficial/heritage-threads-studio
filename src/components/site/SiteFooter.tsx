import { ArrowRight } from "lucide-react";
import { useState, type ReactNode } from "react";
import { ContactDetails } from "@/components/site/ContactDetails";

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Stores", href: "/stores" },
  { label: "Experience", href: "/experience" },
  { label: "Vision", href: "/vision" },
];

const supportLinks = [
  { label: "Contact Us", href: "/contact" },
  { label: "Size Guide", href: "/size-guide" },
  { label: "Delivery & Orders", href: "/shipping" },
  { label: "Returns & Exchanges", href: "/returns" },
  { label: "Track My Order", href: "/track" },
];

const connectLinks = [
  { label: "Instagram", href: "#" },
  { label: "Facebook", href: "#" },
  { label: "YouTube", href: "#" },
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
    <footer className="border-t border-[#e5e5e5] bg-white text-[#666666]">
      <div className="store-container grid gap-8 py-10 md:grid-cols-2 md:gap-6 md:py-12 xl:grid-cols-[1fr_1fr_1fr_1fr_1.4fr]">
        <FooterColumn title="Contact">
          <ContactDetails variant="footer" />
        </FooterColumn>

        <FooterColumn title="Company" links={companyLinks} />
        <FooterColumn title="Customer Support" links={supportLinks} />
        <FooterColumn title="Connect" links={connectLinks} />

        <div>
          <div className="footer-heading">Sign Up For Our Newsletter</div>
          <p className="mt-2 text-[10px] leading-[1.65] text-[#888888]">
            Get updates on new arrivals, seasonal edits, and tailoring offers.
          </p>
          <div className="mt-3 flex h-9 max-w-[280px]">
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Email Address"
              className="min-w-0 flex-1 border border-[#e5e5e5] border-r-0 bg-white px-3 text-[11px] text-[#1a1a1a] outline-none placeholder:text-[#aaaaaa] focus:border-[#1a1a1a]"
            />
            <button
              type="button"
              className="flex w-9 shrink-0 items-center justify-center bg-[#1a1a1a] text-white transition hover:bg-brand"
              aria-label="Join newsletter"
            >
              <ArrowRight size={16} strokeWidth={1.7} />
            </button>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {[
              { name: "Visa", src: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons@latest/icons/visa.svg", dark: true },
              { name: "Mastercard", src: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons@latest/icons/mastercard.svg" },
              { name: "American Express", src: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons@latest/icons/americanexpress.svg" },
              { name: "PayPal", src: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons@latest/icons/paypal.svg" },
              { name: "Easypaisa", src: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Easypaisa_logo.svg/240px-Easypaisa_logo.svg.png" },
              { name: "JazzCash", src: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Jazz_Cash.png/240px-Jazz_Cash.png" },
            ].map((logo) => (
              <span
                key={logo.name}
                className="inline-flex h-7 w-12 items-center justify-center rounded-[3px] border border-[#e5e5e5] bg-white px-1.5"
                title={logo.name}
              >
                <img src={logo.src} alt={logo.name} loading="lazy" className="max-h-4 max-w-full object-contain" />
              </span>
            ))}
          </div>
          <div className="mt-6">
            <div className="footer-heading">Collections</div>
            {collectionLinks.map((item) => (
              <a key={item.label} href={item.href} className="footer-link">
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-[#e5e5e5]">
        <div className="store-container flex min-h-[40px] flex-wrap items-center justify-between gap-3 py-3 text-[9px] text-[#999999]">
          <div className="flex flex-wrap gap-4">
            <a href="/terms" className="font-semibold uppercase tracking-[0.08em] text-[#666666] transition hover:text-[#1a1a1a]">
              Terms & Conditions
            </a>
            <a href="/privacy" className="font-semibold uppercase tracking-[0.08em] text-[#666666] transition hover:text-[#1a1a1a]">
              Privacy Policy
            </a>
          </div>
          <div>© {new Date().getFullYear()} Janjua Tailors. All rights reserved.</div>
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
      <div className="footer-heading">{title}</div>
      {links
        ? links.map((item) => (
            <a key={item.label} href={item.href} className="footer-link">
              {item.label}
            </a>
          ))
        : children}
    </div>
  );
}
