import { Link } from "@tanstack/react-router";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { ContactDetails } from "@/components/site/ContactDetails";

const shopLinks = [
  { label: "All Products", href: "/shop" },
  { label: "Suits", href: "/shop?cat=suits" },
  { label: "Sherwanis", href: "/shop?cat=sherwanis" },
  { label: "Kurtas", href: "/shop?cat=kurta" },
  { label: "Shalwar Kameez", href: "/shop?cat=shalwar-kameez" },
  { label: "Unstitched Fabric", href: "/shop?cat=unstitched" },
];

const collectionLinks = [
  { label: "Festive Edit", href: "/collections/festive-edit" },
  { label: "Summer Wear", href: "/collections/summer-light" },
  { label: "Minimal Line", href: "/collections/minimal-line" },
  { label: "Wedding House", href: "/collections/wedding-house" },
  { label: "Office Core", href: "/collections/office-core" },
];

const serviceLinks = [
  { label: "Bespoke Tailoring", href: "/bespoke" },
  { label: "Tailor Your Own", href: "/tailor-your-own" },
  { label: "Measurements", href: "/measurements" },
  { label: "Size Guide", href: "/size-guide" },
  { label: "Store Experience", href: "/experience" },
];

const supportLinks = [
  { label: "Contact Us", href: "/contact" },
  { label: "Store Locator", href: "/stores" },
  { label: "Shipping & Delivery", href: "/shipping" },
  { label: "Returns & Exchanges", href: "/returns" },
  { label: "Frequently Asked Questions", href: "/contact" },
];

const companyLinks = [
  { label: "Our Story", href: "/about" },
  { label: "Our Vision", href: "/vision" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
];

function FooterLinkGroup({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="mb-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1a1a1a]">{title}</h2>
      <ul className="space-y-2.5">
        {links.map((item) => (
          <li key={item.label}>
            <Link to={item.href} className="text-[12px] leading-5 text-[#666666] transition-colors hover:text-[#1a1a1a]">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-[#e7e4e0] bg-[#faf9f7] text-[#666666]">
      <div className="store-container grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.35fr_repeat(5,minmax(0,1fr))] lg:gap-7 lg:py-16">
        <div className="max-w-[260px]">
          <BrandLogo className="inline-flex" />
          <p className="mt-5 max-w-[30ch] text-[12px] leading-6 text-[#77736f]">
            Thoughtful tailoring, considered fabrics and personal service from Gujranwala, Pakistan.
          </p>
          <div className="mt-5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#24211f]">
            Made with care. Worn with confidence.
          </div>
        </div>

        <FooterLinkGroup title="Shop" links={shopLinks} />
        <FooterLinkGroup title="Collections" links={collectionLinks} />
        <FooterLinkGroup title="Our Services" links={serviceLinks} />
        <FooterLinkGroup title="Client Care" links={supportLinks} />
        <FooterLinkGroup title="The House" links={companyLinks} />
      </div>

      <div className="border-t border-[#e7e4e0]">
        <div className="store-container grid gap-8 py-8 md:grid-cols-[1fr_1fr] lg:grid-cols-[1.1fr_1fr_1fr]">
          <div>
            <h2 className="mb-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1a1a1a]">Visit or Contact</h2>
            <ContactDetails variant="footer" className="space-y-2" />
          </div>
          <div>
            <h2 className="mb-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1a1a1a]">A Personal Service</h2>
            <p className="max-w-[42ch] text-[12px] leading-6 text-[#77736f]">
              For appointments, custom orders and assistance with an existing purchase, our team is available during store hours.
            </p>
            <Link to="/contact" className="mt-3 inline-flex text-[10px] font-semibold uppercase tracking-[0.14em] text-[#24211f] underline underline-offset-4">
              Contact the House
            </Link>
          </div>
          <div>
            <h2 className="mb-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1a1a1a]">Shopping Information</h2>
            <p className="text-[12px] leading-6 text-[#77736f]">
              Secure checkout · Pakistan-wide delivery · Made-to-measure services
            </p>
            <div className="mt-3 flex flex-wrap gap-2" aria-label="Accepted payment methods">
              {["Cash on Delivery", "Bank Transfer", "Digital Wallet"].map((method) => (
                <span key={method} className="border border-[#e2ded9] px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.08em] text-[#69645f]">
                  {method}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[#e7e4e0]">
        <div className="store-container flex flex-col gap-3 py-5 text-[10px] text-[#89847e] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Janjua Tailors. All rights reserved.</p>
          <p className="uppercase tracking-[0.12em]">Gujranwala · Pakistan</p>
          <div className="flex flex-wrap gap-4">
            <Link to="/terms" className="transition hover:text-[#1a1a1a]">Terms</Link>
            <Link to="/privacy" className="transition hover:text-[#1a1a1a]">Privacy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
