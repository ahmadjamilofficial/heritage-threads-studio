import { Link } from "@tanstack/react-router";
import { ChevronDown, Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { useCart } from "@/contexts/CartContext";
import { isPrivilegedAdminEmail, useAuth } from "@/contexts/AuthContext";
import { readCatalogCollections, readCatalogSales } from "@/lib/catalog-store";
import { mainNav, type SiteCollection, type SiteSale } from "@/lib/site-data";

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
  const [promoHidden, setPromoHidden] = useState(false);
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

  useEffect(() => {
    const onScroll = () => {
      setPromoHidden(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
  const primarySplitIndex = Math.ceil(mainNav.length / 2);
  const leftPrimaryNav = mainNav.slice(0, primarySplitIndex);
  const rightPrimaryNav = mainNav.slice(primarySplitIndex);
  const featuredCollections = departmentLinks.slice(0, Math.max(splitIndex + 1, 4));

  const toggleSection = (section: MobileSectionKey) => {
    setExpanded((current) => ({ ...current, [section]: !current[section] }));
  };

  const closeMenu = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-white">
      <div
        className={`overflow-hidden border-[#e0e0e0] bg-[#f5f5f5] px-4 transition-all duration-300 md:px-8 ${
          promoHidden ? "max-h-0 border-b-0 py-0 opacity-0" : "max-h-10 border-b opacity-100"
        }`}
      >
        <div className="site-shell flex h-10 items-center justify-center text-center text-[9px] tracking-[0.04em] text-[#4d4d4d]">
          <span>
            {latestSale
              ? `${latestSale.title} ${latestSale.discountPercent}% Off`
              : "Seasonal arrivals are now live"}{" "}
            <a
              href={latestSale ? "/shop?sale=1" : "/shop"}
              className="font-semibold text-[#b73a35]"
            >
              Discover Now
            </a>
          </span>
        </div>
      </div>

      <div className="border-b border-[#ececec] px-4 py-2 md:px-8 md:py-0">
        <div className="site-shell grid grid-cols-[92px_minmax(0,1fr)_92px] items-center gap-2 lg:grid-cols-[minmax(160px,1fr)_minmax(0,1.2fr)_auto_minmax(0,1.2fr)_minmax(120px,1fr)] lg:gap-4 xl:grid-cols-[minmax(180px,1fr)_minmax(0,1.35fr)_auto_minmax(0,1.35fr)_minmax(140px,1fr)] xl:gap-6">
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
            className="relative z-20 flex items-center gap-2 text-[#3a3835] lg:hidden"
          >
            {open ? <X size={16} strokeWidth={1.5} /> : <Menu size={16} strokeWidth={1.5} />}
            <span className="text-[10px] uppercase tracking-[0.16em]">Menu</span>
          </button>

          <div className="hidden lg:flex lg:min-h-[58px] lg:items-center lg:gap-4 lg:text-[9px] lg:font-light lg:uppercase lg:tracking-[0.12em] lg:text-[#4f4f4f] xl:gap-7 xl:text-[10px] xl:tracking-[0.14em]">
            <a href={accountHref} className="transition hover:text-[#111]">
              {user ? "Account" : "Sign In"}
            </a>
            <a href="/track" className="transition hover:text-[#111]">
              Tracking
            </a>
            <a href="/bespoke" className="transition hover:text-[#111]">
              Gifting
            </a>
          </div>

          <nav className="hidden lg:flex lg:min-h-[58px] lg:items-center lg:justify-end lg:gap-4 xl:gap-7">
            {leftPrimaryNav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap text-[9px] font-semibold uppercase tracking-[0.1em] text-[#1f1f1f] transition hover:text-[#b73a35] xl:text-[10px] xl:tracking-[0.11em]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="min-w-0 px-2 py-1.5 text-center md:py-2">
            <BrandLogo compact className="justify-center" />
          </div>

          <nav className="hidden lg:flex lg:min-h-[58px] lg:items-center lg:gap-4 xl:gap-7">
            {rightPrimaryNav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap text-[9px] font-semibold uppercase tracking-[0.1em] text-[#1f1f1f] transition hover:text-[#b73a35] xl:text-[10px] xl:tracking-[0.11em]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center justify-end gap-2.5 text-[#3a3835] lg:min-h-[58px] lg:gap-3 xl:gap-4">
            <Link to="/shop" aria-label="Search">
              <Search size={18} strokeWidth={1.5} />
            </Link>
            <a href="/account" aria-label="Wishlist">
              <Heart size={18} strokeWidth={1.5} />
            </a>
            <Link to="/cart" className="relative" aria-label="Bag">
              <ShoppingBag size={18} strokeWidth={1.5} />
              <span className="absolute -right-2.5 -top-1.5 text-[9px] font-bold">{count}</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="hidden border-b border-[#ececec] px-4 lg:block lg:px-8">
        <div className="site-shell flex items-center gap-5 overflow-x-auto py-2.5">
          <button
            type="button"
            className="shrink-0 text-[10px] font-light uppercase tracking-[0.16em] text-[#535353]"
          >
            Pakistan / PKR
          </button>
          <div className="flex min-w-0 flex-1 items-center justify-center gap-6 xl:gap-8">
            {featuredCollections.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="shrink-0 whitespace-nowrap text-[9px] font-semibold uppercase tracking-[0.14em] text-[#1f1f1f] transition hover:text-[#b73a35] xl:text-[10px]"
              >
                {item.label}
              </a>
            ))}
            <span className="h-3 w-px shrink-0 bg-[#d9d2ca]" aria-hidden="true" />
            {subCategoryLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="shrink-0 whitespace-nowrap text-[9px] font-light uppercase tracking-[0.13em] text-[#666] transition hover:text-[#111] xl:text-[10px]"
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
            className="fixed inset-0 z-40 bg-black/25 lg:hidden"
            onClick={closeMenu}
          />
          <div
            id="mobile-nav-drawer"
            className={`fixed inset-x-0 z-50 overflow-y-auto border-b border-[#ececec] bg-white shadow-[0_24px_40px_-28px_rgba(0,0,0,0.35)] transition-all duration-300 lg:hidden ${
              promoHidden ? "top-[58px] max-h-[calc(100dvh-58px)]" : "top-[98px] max-h-[calc(100dvh-98px)]"
            }`}
          >
            <div className="mx-auto max-w-[1200px] px-4 py-3 lg:hidden">
              <MobileMenuSection
                title="Collections"
                open={expanded.departments}
                onToggle={() => toggleSection("departments")}
              >
                {departmentLinks.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={closeMenu}
                    className="block border-b border-[#f0f0f0] py-2.5 text-[10px] uppercase tracking-[0.14em] text-[#2f2f2f]"
                  >
                    {item.label}
                  </a>
                ))}
              </MobileMenuSection>

              <MobileMenuSection
                title="Garments"
                open={expanded.featured}
                onToggle={() => toggleSection("featured")}
              >
                {subCategoryLinks.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={closeMenu}
                    className="block border-b border-[#f0f0f0] py-2.5 text-[10px] uppercase tracking-[0.14em] text-[#2f2f2f]"
                  >
                    {item.label}
                  </a>
                ))}
              </MobileMenuSection>

              <MobileMenuSection
                title="Editions"
                open={expanded.collections}
                onToggle={() => toggleSection("collections")}
              >
                {departmentLinks.length ? (
                  departmentLinks.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={closeMenu}
                      className="block border-b border-[#f0f0f0] py-2.5 text-[10px] uppercase tracking-[0.14em] text-[#2f2f2f]"
                    >
                      {item.label}
                    </a>
                  ))
                ) : (
                  <p className="py-3 text-sm text-[#6b665f]">No active collections yet.</p>
                )}
              </MobileMenuSection>

              <MobileMenuSection
                title="Support"
                open={expanded.support}
                onToggle={() => toggleSection("support")}
              >
                {[
                  { label: "About", href: "/about" },
                  { label: "Experience", href: "/experience" },
                  { label: "Vision", href: "/vision" },
                  { label: "Contact", href: "/contact" },
                  { label: "Track Order", href: "/track" },
                  { label: "Shipping", href: "/shipping" },
                  { label: "Store Information", href: "/stores" },
                  ...(!effectiveAdmin
                    ? [{ label: user ? "Account" : "Sign In", href: accountHref }]
                    : []),
                ].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={closeMenu}
                    className="block border-b border-[#f0f0f0] py-2.5 text-[10px] uppercase tracking-[0.14em] text-[#2f2f2f]"
                  >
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
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between py-2 text-left text-[10px] uppercase tracking-[0.18em] text-[#1f1d1a]"
      >
        <span>{title}</span>
        <ChevronDown
          size={14}
          strokeWidth={1.5}
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open ? <div className="pb-2">{children}</div> : null}
    </section>
  );
}
