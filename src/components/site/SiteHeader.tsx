import { Link } from "@tanstack/react-router";
import { ChevronDown, Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { useCart } from "@/contexts/CartContext";
import { isPrivilegedAdminEmail, useAuth } from "@/contexts/AuthContext";
import { readCatalogCollections, readCatalogSales } from "@/lib/catalog-store";
import type { SiteCollection, SiteSale } from "@/lib/site-data";

const subCategoryLinks = [
  { label: "New In", href: "/shop?cat=new" },
  { label: "Ready To Wear", href: "/shop?cat=suits" },
  { label: "Unstitched", href: "/shop?cat=unstitched" },
  { label: "Dress Shirts", href: "/shop?cat=dress-shirts" },
  { label: "Dress Pants", href: "/shop?cat=dress-pants" },
  { label: "Kurta", href: "/shop?cat=kurta" },
  { label: "Sherwanis", href: "/shop?cat=sherwanis" },
  { label: "Bespoke", href: "/bespoke" },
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

  const departmentLinks = useMemo(
    () =>
      [...collections]
        .filter((item) => item.showInNavbar !== false)
        .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
        .map((item) => ({
          label: item.navLabel || item.name,
          href: `/collections/${item.slug}`,
        })),
    [collections],
  );
  const splitIndex = Math.ceil(departmentLinks.length / 2);
  const leftDepartments = departmentLinks.slice(0, splitIndex);
  const rightDepartments = departmentLinks.slice(splitIndex);

  const toggleSection = (section: MobileSectionKey) => {
    setExpanded((current) => ({ ...current, [section]: !current[section] }));
  };

  const closeMenu = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-white">
      <div className="border-b border-[#e0e0e0] bg-[#f5f5f5] px-4 md:px-8">
        <div className="site-shell flex h-10 items-center justify-center text-center text-[10.5px] tracking-[0.07em] text-[#4d4d4d]">
          <span>
            {latestSale
              ? `${latestSale.title} ${latestSale.discountPercent}% Off`
              : "Seasonal arrivals are now live"}
            {" "}
            <a href={latestSale ? "/shop?sale=1" : "/shop"} className="font-semibold text-[#b73a35]">
              Discover Now
            </a>
          </span>
        </div>
      </div>

      <div className="border-b border-[#ececec] px-4 py-4 md:px-8 md:py-0">
        <div className="site-shell grid grid-cols-[92px_minmax(0,1fr)_92px] items-center gap-2 md:grid-cols-[1.05fr_1fr_auto_1fr_1.05fr] md:gap-6">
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

          <div className="hidden md:flex md:min-h-[96px] md:items-center md:gap-5 md:text-[10px] md:font-light md:uppercase md:tracking-[0.18em] md:text-[#4f4f4f]">
            <a href={accountHref} className="transition hover:text-[#111]">{user ? "Account" : "Sign In"}</a>
            <a href="/track" className="transition hover:text-[#111]">Tracking</a>
            <a href="/bespoke" className="transition hover:text-[#111]">Gifting</a>
          </div>

          <nav className="hidden md:flex md:min-h-[96px] md:items-center md:justify-end md:gap-7">
            {leftDepartments.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1f1f1f] transition hover:text-[#b73a35]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="min-w-0 px-2 py-3 text-center md:py-6">
            <BrandLogo compact className="justify-center" />
          </div>

          <nav className="hidden md:flex md:min-h-[96px] md:items-center md:gap-7">
            {rightDepartments.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1f1f1f] transition hover:text-[#b73a35]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center justify-end gap-2.5 text-[#3a3835] md:min-h-[96px] md:gap-4">
            <Link to="/shop" aria-label="Search"><Search size={18} strokeWidth={1.5} /></Link>
            <a href="/account" aria-label="Wishlist"><Heart size={18} strokeWidth={1.5} /></a>
            <Link to="/cart" className="relative" aria-label="Bag">
              <ShoppingBag size={18} strokeWidth={1.5} />
              <span className="absolute -right-2.5 -top-1.5 text-[9px] font-bold">{count}</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="hidden border-b border-[#ececec] px-4 md:block md:px-8">
        <div className="site-shell flex items-center gap-6 overflow-x-auto py-3.5">
          <button
            type="button"
            className="shrink-0 text-[10px] font-light uppercase tracking-[0.18em] text-[#535353]"
          >
            Pakistan / PKR
          </button>
          <div className="flex min-w-0 flex-1 items-center justify-center gap-8">
            {subCategoryLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="whitespace-nowrap text-[11px] font-light uppercase tracking-[0.18em] text-[#666] transition hover:text-[#111]"
              >
                {item.label}
              </a>
            ))}
          </div>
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
              <MobileMenuSection title="Collections" open={expanded.departments} onToggle={() => toggleSection("departments")}>
                {departmentLinks.map((item) => (
                  <a key={item.href} href={item.href} onClick={closeMenu} className="block border-b border-[#f0f0f0] py-2.5 text-[10px] uppercase tracking-[0.14em] text-[#2f2f2f]">
                    {item.label}
                  </a>
                ))}
              </MobileMenuSection>

              <MobileMenuSection title="Garments" open={expanded.featured} onToggle={() => toggleSection("featured")}>
                {subCategoryLinks.map((item) => (
                  <a key={item.label} href={item.href} onClick={closeMenu} className="block border-b border-[#f0f0f0] py-2.5 text-[10px] uppercase tracking-[0.14em] text-[#2f2f2f]">
                    {item.label}
                  </a>
                ))}
              </MobileMenuSection>

              <MobileMenuSection title="Editions" open={expanded.collections} onToggle={() => toggleSection("collections")}>
                {departmentLinks.length ? departmentLinks.map((item) => (
                  <a key={item.href} href={item.href} onClick={closeMenu} className="block border-b border-[#f0f0f0] py-2.5 text-[10px] uppercase tracking-[0.14em] text-[#2f2f2f]">
                    {item.label}
                  </a>
                )) : <p className="py-3 text-sm text-[#6b665f]">No active collections yet.</p>}
              </MobileMenuSection>

              <MobileMenuSection title="Support" open={expanded.support} onToggle={() => toggleSection("support")}>
                {[
                  { label: "About", href: "/about" },
                  { label: "Experience", href: "/experience" },
                  { label: "Vision", href: "/vision" },
                  { label: "Contact", href: "/contact" },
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
                  <div className="mt-2">GT road, gondawala chowk, Gujranwala</div>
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
