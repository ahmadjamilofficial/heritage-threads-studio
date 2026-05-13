import { BrandLogo } from "@/components/brand/BrandLogo";

const topFooterLinks = [
  { label: "New Arrivals", href: "/shop?cat=new" },
  { label: "Suits", href: "/shop?cat=suits" },
  { label: "Sherwanis", href: "/shop?cat=sherwanis" },
  { label: "Kurtas", href: "/shop?cat=kurta" },
  { label: "Unstitched", href: "/shop?cat=unstitched" },
  { label: "Sale", href: "/shop?sale=1" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-black/8 bg-[#f7f7f7]">
      <div className="border-b border-black/8">
        <div className="site-shell flex flex-wrap items-center justify-center gap-x-8 gap-y-3 px-4 py-4 md:px-0">
          {topFooterLinks.map((item) => (
            <a key={item.href} href={item.href} className="text-[11px] font-light uppercase tracking-[0.14em] text-black/56 transition duration-[250ms] ease-out hover:text-black">
              {item.label}
            </a>
          ))}
        </div>
      </div>

      <div className="site-shell grid gap-y-10 px-4 py-16 md:grid-cols-2 md:gap-x-10 md:px-0 xl:grid-cols-5 xl:gap-x-10">
        <div className="xl:pr-8">
          <BrandLogo compact className="inline-block" />
          <p className="mt-5 max-w-[28ch] text-[12px] leading-6 text-black/56">
            A campaign-led South Asian menswear storefront shaped around imagery, spacious composition, and refined product discovery.
          </p>
        </div>

        <FooterColumn
          title="Shop"
          links={[
            { label: "All Products", href: "/shop" },
            { label: "Suits", href: "/shop?cat=suits" },
            { label: "Sherwanis", href: "/shop?cat=sherwanis" },
            { label: "Dress Shirts", href: "/shop?cat=dress-shirts" },
          ]}
        />

        <FooterColumn
          title="Collections"
          links={[
            { label: "Festive Edit", href: "/collections/festive-edit" },
            { label: "Summer Wear", href: "/collections/summer-light" },
            { label: "Minimal Line", href: "/collections/minimal-line" },
            { label: "Wedding House", href: "/collections/wedding-house" },
          ]}
        />

        <FooterColumn
          title="Support"
          links={[
            { label: "Stores", href: "/stores" },
            { label: "Track Order", href: "/track" },
            { label: "Shipping", href: "/shipping" },
            { label: "Returns", href: "/returns" },
          ]}
        />

        <div>
          <div className="mb-5 text-[12px] font-semibold uppercase tracking-[0.14em] text-black/82">Newsletter</div>
          <div className="flex h-11 items-stretch border border-black/12 bg-white">
            <input
              className="min-w-0 flex-1 px-4 text-[12px] font-light uppercase tracking-[0.12em] text-black/72 outline-none"
              placeholder="Email Address"
            />
            <button className="border-l border-black/12 px-5 text-[11px] uppercase tracking-[0.16em] text-black/78 transition duration-[250ms] ease-out hover:bg-black hover:text-white">
              Join
            </button>
          </div>
          <p className="mt-4 text-[12px] leading-6 text-black/48">
            Product launches, seasonal edits, and limited campaign releases.
          </p>
        </div>
      </div>

      <div className="border-t border-black/8">
        <div className="site-shell flex h-12 items-center justify-center px-4 text-center text-[10px] uppercase tracking-[0.14em] text-black/44 md:px-0">
          2026 Janjua Tailors. All Rights Reserved.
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
      <div className="mb-5 text-[12px] font-semibold uppercase tracking-[0.14em] text-black/82">{title}</div>
      <div className="space-y-2.5">
        {links.map((item) => (
          <a key={item.href} href={item.href} className="block text-[12px] font-light text-black/58 transition duration-[250ms] ease-out hover:text-black">
            {item.label}
          </a>
        ))}
      </div>
    </div>
  );
}
