import { Instagram, Facebook, Youtube } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";

const footerColumns = [
  {
    title: "Shop",
    links: [
      { label: "All Products", href: "/shop" },
      { label: "Suits", href: "/shop?cat=suits" },
      { label: "Sherwanis", href: "/shop?cat=sherwanis" },
      { label: "Unstitched", href: "/shop?cat=unstitched" },
    ],
  },
  {
    title: "Collections",
    links: [
      { label: "Festive Edit", href: "/collections/festive-edit" },
      { label: "Summer Wear", href: "/collections/summer-light" },
      { label: "Minimal Line", href: "/collections/minimal-line" },
      { label: "Wedding House", href: "/collections/wedding-house" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Stores", href: "/stores" },
      { label: "Track Order", href: "/track" },
      { label: "Shipping", href: "/shipping" },
      { label: "Returns", href: "/returns" },
    ],
  },
];

const socialLinks = [
  { href: "#", label: "Instagram", icon: Instagram },
  { href: "#", label: "Facebook", icon: Facebook },
  { href: "#", label: "YouTube", icon: Youtube },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-[#e5e5e5] bg-white">
      <div className="site-shell px-0 py-[48px] md:py-[72px]">
        <div className="grid gap-12 md:grid-cols-2 xl:grid-cols-[1.35fr_1fr_1fr_1fr_1.25fr]">
          <div className="max-w-[260px]">
            <BrandLogo compact className="inline-flex" />
            <p className="mt-5 text-[12px] leading-[1.9] text-[#777777]">
              Tailored menswear, ceremonial dressing, and custom order journeys designed for repeat fittings and nationwide delivery.
            </p>
          </div>

          {footerColumns.map((column) => (
            <FooterColumn key={column.title} title={column.title} links={column.links} />
          ))}

          <div>
            <div className="mb-4 text-[11px] font-medium uppercase tracking-[0.15em] text-[#111111]">Newsletter</div>
            <div className="grid gap-2 md:grid-cols-[1fr_auto]">
              <input
                className="w-full border border-[#e5e5e5] px-3 py-3 text-[12px] text-[#111111] outline-none"
                placeholder="Email Address"
              />
              <button className="inline-flex items-center justify-center bg-[#111111] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.15em] text-white">
                Join
              </button>
            </div>
            <p className="mt-2 text-[10px] leading-[1.7] text-[#999999]">
              Campaign releases, tailoring updates, and seasonal availability delivered by email.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-[#e5e5e5] pt-6 text-[12px] text-[#777777] md:flex-row md:items-center md:justify-between">
          <p>2026 Janjua Tailors. All rights reserved.</p>
          <div className="flex items-center gap-4">
            {socialLinks.map((item) => {
              const Icon = item.icon;
              return (
                <a key={item.label} href={item.href} aria-label={item.label} className="inline-flex h-8 w-8 items-center justify-center text-[#111111]">
                  <Icon size={16} strokeWidth={1.5} />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <div className="mb-4 text-[11px] font-medium uppercase tracking-[0.15em] text-[#111111]">{title}</div>
      <div>
        {links.map((item) => (
          <a key={item.href} href={item.href} className="block text-[13px] leading-[2.2] text-[#555555]">
            {item.label}
          </a>
        ))}
      </div>
    </div>
  );
}
