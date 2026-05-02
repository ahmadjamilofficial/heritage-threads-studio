import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { useCart } from "@/contexts/CartContext";
import { isPrivilegedAdminEmail, useAuth } from "@/contexts/AuthContext";
import { readCatalogCollections, readCatalogSales } from "@/lib/catalog-store";
import type { SiteCollection, SiteSale } from "@/lib/site-data";

const primaryNav = [
  { label: "New Arrivals", href: "/shop?cat=new" },
  { label: "Eastern", href: "/shop?cat=shalwar-kameez" },
  { label: "Formal", href: "/shop?cat=sherwanis" },
  { label: "Unstitched", href: "/shop?cat=unstitched" },
  { label: "Footwear", href: "/shop?cat=footwear" },
  { label: "Accessories", href: "/shop?collection=formal-core" },
];
const categoryLinks = [
  { label: "Polo Shirts", href: "/shop?collection=polo-shirts" },
  { label: "Shirts", href: "/shop?collection=shirts" },
  { label: "Kurta", href: "/shop?cat=kurta" },
  { label: "Shalwar Kameez", href: "/shop?cat=shalwar-kameez" },
  { label: "Sherwanis", href: "/shop?cat=sherwanis" },
  { label: "Customized Stitching", href: "/bespoke" },
  { label: "Gurkha Pants", href: "/shop?collection=gurkha-pants" },
  { label: "Relaxed Fit", href: "/shop?collection=relaxed-fit" },
];

type MobileSectionKey = "departments" | "featured" | "collections" | "support";

export function SiteHeader() {
  const { count } = useCart();
  const { isAdmin, user } = useAuth();
  const effectiveAdmin = isAdmin || isPrivilegedAdminEmail(user?.email);
  const accountHref = effectiveAdmin ? "/admin" : user ? "/account" : "/auth";
  const [open, setOpen] = useState(false);
  const [collections, setCollections] = useState<SiteCollection[]>([]);
  const [sales, setSales] = useState<SiteSale[]>([]);
  const [expanded, setExpanded] = useState<Record<MobileSectionKey, boolean>>({
    departments: true,
    featured: true,
    collections: true,
    support: true,
  });

  useEffect(() => {
    setCollections(readCatalogCollections().filter((item) => item.active));
    setSales(readCatalogSales().filter((item) => item.active));
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const latestSale = useMemo(
    () => [...sales].sort((a, b) => b.startDate.localeCompare(a.startDate))[0] ?? null,
    [sales],
  );

  const departmentLinks = primaryNav;

  const toggleSection = (section: MobileSectionKey) => {
    setExpanded((current) => ({ ...current, [section]: !current[section] }));
  };

  const closeMenu = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-white">
      <div className="border-b border-[#ececec] px-4 py-1 text-[9px] uppercase tracking-[0.12em] text-[#5f5f5f] md:px-8">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4">
          <div className="hidden gap-5 md:flex">
            <a href={accountHref} className="hover:text-[#111]">{user ? "Account" : "Sign In"}</a>
            <a href="/track" className="hover:text-[#111]">Tracking Info</a>
            <a href="/shipping" className="hover:text-[#111]">All Pakistan Delivery</a>
          </div>
          <div className="flex-1 text-center text-[10px] tracking-[0.04em] text-[#333]">
            {latestSale ? `${latestSale.title} ${latestSale.discountPercent}% Off ` : "Step Into the Season with Our Latest Arrivals "}
            <a href={latestSale ? "/shop?sale=1" : "/shop"} className="font-bold text-[#b38a47]">Shop Now</a>
          </div>
          <div className="hidden gap-5 md:flex">
            <span>+92 322 3213800</span>
            <span>GT Road, Gujranwala</span>
          </div>
        </div>
      </div>

      <div className="border-b border-[#ececec] px-4 py-2 md:px-8 md:py-2">
        <div className="mx-auto grid max-w-[1200px] grid-cols-[92px_minmax(0,1fr)_92px] items-center gap-2 md:flex md:justify-between md:gap-3">
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
            className="relative z-20 flex items-center gap-2 text-[#3a3835] md:hidden"
          >
            {open ? <X size={16} strokeWidth={1.5} /> : <Menu size={16} strokeWidth={1.5} />}
            <span className="text-[10px] uppercase tracking-[0.16em]">Menu</span>
          </button>

          <div className="hidden md:block md:w-[190px]" />

          <div className="min-w-0 px-2 text-center">
            <BrandLogo compact className="justify-center" />
          </div>

          <div className="flex items-center justify-end gap-2.5 text-[#3a3835] md:w-[190px] md:gap-3">
            <Link to="/shop" aria-label="Search"><Search size={16} strokeWidth={1.5} /></Link>
            <Link to={accountHref} aria-label="Account"><User size={16} strokeWidth={1.5} /></Link>
            <Link to="/cart" className="relative" aria-label="Bag">
              <ShoppingBag size={16} strokeWidth={1.5} />
              <span className="absolute -right-2.5 -top-1.5 text-[9px] font-bold">{count}</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="hidden border-b border-[#ececec] px-4 md:block md:px-8">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 overflow-x-auto py-1.5">
          <div className="flex gap-5">
            {departmentLinks.map((item) => (
              <a key={item.label} href={item.href} className="whitespace-nowrap text-[10px] uppercase tracking-[0.12em] text-[#3b3732] hover:text-[#111]">
                {item.label}
              </a>
            ))}
          </div>
          <span className="text-[9px] uppercase tracking-[0.12em] text-[#777]">PKR</span>
        </div>
        <div className="mx-auto flex max-w-[1200px] gap-5 overflow-x-auto py-1 text-[9px] uppercase tracking-[0.12em] text-[#726d66]">
          {categoryLinks.map((item, index) => (
            <a
              key={item.label}
              href={index === 0 ? "/shop?cat=new" : item.href}
              className={`whitespace-nowrap pb-1.5 ${index === 0 ? "border-b border-[#111] font-bold text-[#111]" : "hover:text-[#111]"}`}
            >
              {item.label}
            </a>
          ))}
          {collections.map((item) => (
            <a key={item.id} href={`/shop?collection=${item.slug}`} className="whitespace-nowrap pb-2 hover:text-[#111]">
              {item.name}
            </a>
          ))}
        </div>
      </div>

      {open ? (
        <>
          <button
            type="button"
            aria-label="Close menu overlay"
            className="fixed inset-0 z-40 bg-black/25 md:hidden"
            onClick={closeMenu}
          />
          <div
            id="mobile-nav-drawer"
            className="fixed inset-x-0 top-[68px] z-50 max-h-[calc(100dvh-68px)] overflow-y-auto border-b border-[#ececec] bg-white shadow-[0_24px_40px_-28px_rgba(0,0,0,0.35)] md:hidden"
          >
            <div className="mx-auto max-w-[1200px] px-4 py-3">
              <MobileMenuSection title="Departments" open={expanded.departments} onToggle={() => toggleSection("departments")}>
                {departmentLinks.map((item) => (
                  <a key={item.label} href={item.href} onClick={closeMenu} className="block border-b border-[#f0f0f0] py-2.5 text-[10px] uppercase tracking-[0.14em] text-[#2f2f2f]">
                    {item.label}
                  </a>
                ))}
              </MobileMenuSection>

              <MobileMenuSection title="Featured" open={expanded.featured} onToggle={() => toggleSection("featured")}>
                {categoryLinks.map((item, index) => (
                  <a key={item.label} href={index === 0 ? "/shop?cat=new" : item.href} onClick={closeMenu} className="block border-b border-[#f0f0f0] py-2.5 text-[10px] uppercase tracking-[0.14em] text-[#2f2f2f]">
                    {item.label}
                  </a>
                ))}
              </MobileMenuSection>

              <MobileMenuSection title="Collections" open={expanded.collections} onToggle={() => toggleSection("collections")}>
                {collections.length ? collections.map((item) => (
                  <a key={item.id} href={`/shop?collection=${item.slug}`} onClick={closeMenu} className="block border-b border-[#f0f0f0] py-2.5 text-[10px] uppercase tracking-[0.14em] text-[#2f2f2f]">
                    {item.name}
                  </a>
                )) : <p className="py-3 text-sm text-[#6b665f]">No active collections yet.</p>}
              </MobileMenuSection>

              <MobileMenuSection title="Support" open={expanded.support} onToggle={() => toggleSection("support")}>
                {[
                  { label: "Track Order", href: "/track" },
                  { label: "Shipping", href: "/shipping" },
                  { label: "Store Information", href: "/stores" },
                  ...(!effectiveAdmin ? [{ label: user ? "Account" : "Sign In", href: accountHref }] : []),
                ].map((item) => (
                  <a key={item.label} href={item.href} onClick={closeMenu} className="block border-b border-[#f0f0f0] py-2.5 text-[10px] uppercase tracking-[0.14em] text-[#2f2f2f]">
                    {item.label}
                  </a>
                ))}
                <div className="pt-3 text-[10px] uppercase tracking-[0.12em] text-[#6b665f]">
                  <div>+92 322 3213800</div>
                  <div className="mt-2">GT Road, Gujranwala</div>
                </div>
              </MobileMenuSection>
            </div>
          </div>
        </>
      ) : null}
    </header>
  );
}

function MobileMenuSection({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <section className="border-b border-[#ececec] py-0.5">
      <button type="button" onClick={onToggle} className="flex w-full items-center justify-between py-2 text-left text-[10px] uppercase tracking-[0.18em] text-[#1f1d1a]">
        <span>{title}</span>
        <ChevronDown size={14} strokeWidth={1.5} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open ? <div className="pb-2">{children}</div> : null}
    </section>
  );
}
