import { Link } from "@tanstack/react-router";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { useCart } from "@/contexts/CartContext";
import { isPrivilegedAdminEmail, useAuth } from "@/contexts/AuthContext";
import { readCatalogCollections, readCatalogSales, readCatalogTopBarSettings } from "@/lib/catalog-store";
import { mainNav, type SiteCollection, type SiteSale } from "@/lib/site-data";

type MobileSectionKey = "categories" | "collections" | "support";

const utilityLinks = [
  { label: "Store Locator", href: "/stores" },
  { label: "Track Order", href: "/track" },
];

export function SiteHeader() {
  const { count } = useCart();
  const { isAdmin, user } = useAuth();
  const effectiveAdmin = isAdmin || isPrivilegedAdminEmail(user?.email);
  const accountHref = effectiveAdmin ? "/admin" : user ? "/account" : "/auth";
  const [open, setOpen] = useState(false);
  const [collections, setCollections] = useState<SiteCollection[]>([]);
  const [sales, setSales] = useState<SiteSale[]>([]);
  const [topBar, setTopBar] = useState(() => readCatalogTopBarSettings());
  const [expanded, setExpanded] = useState<Record<MobileSectionKey, boolean>>({
    categories: true,
    collections: true,
    support: true,
  });

  useEffect(() => {
    setCollections(
      readCatalogCollections()
        .filter((item) => item.active)
        .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0)),
    );
    setSales(readCatalogSales().filter((item) => item.active));
    setTopBar(readCatalogTopBarSettings());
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

  const categoryNav = useMemo(
    () =>
      mainNav.slice(0, 6).map((item) => ({
        label: item.label,
        href: item.href,
      })),
    [],
  );

  const collectionLinks = useMemo(
    () =>
      collections
        .filter((item) => item.showInNavbar !== false)
        .map((item) => ({
          label: item.navLabel || item.name,
          href: `/collections/${item.slug}`,
        })),
    [collections],
  );

  const announcementMessage =
    topBar.enabled && topBar.message
      ? topBar.message
      : latestSale
        ? `${latestSale.title} ${latestSale.discountPercent}% Off`
        : "New season arrivals are now live";
  const announcementHref =
    topBar.enabled && topBar.ctaHref ? topBar.ctaHref : latestSale ? "/shop?sale=1" : "/shop";
  const announcementCta =
    topBar.enabled && topBar.ctaLabel ? topBar.ctaLabel : "Discover";

  const toggleSection = (section: MobileSectionKey) => {
    setExpanded((current) => ({ ...current, [section]: !current[section] }));
  };

  return (
    <header className="sticky top-0 z-50 bg-[#f7f7f7]">
      <div className="border-b border-black/6 bg-[#efefef]">
        <div className="site-shell grid h-8 grid-cols-[1fr_auto_1fr] items-center px-4 md:px-0">
          <div className="hidden items-center gap-5 md:flex">
            {utilityLinks.map((item) => (
              <a key={item.href} href={item.href} className="text-[11px] font-light uppercase tracking-[0.12em] text-black/48 transition hover:text-black/80">
                {item.label}
              </a>
            ))}
          </div>
          <div className="truncate text-center text-[11px] font-light uppercase tracking-[0.12em] text-black/64">
            {announcementMessage}{" "}
            <a href={announcementHref} className="text-black/82 transition hover:text-black">
              {announcementCta}
            </a>
          </div>
          <div className="hidden justify-end md:flex">
            <a href={accountHref} className="text-[11px] font-light uppercase tracking-[0.12em] text-black/48 transition hover:text-black/80">
              {user ? "Account" : "Sign In"}
            </a>
          </div>
        </div>
      </div>

      <div className="border-b border-black/8 bg-[#f7f7f7]">
        <div className="site-shell grid h-[72px] grid-cols-[48px_1fr_48px] items-center gap-2 px-4 md:grid-cols-[1fr_auto_1fr] md:px-0">
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-10 w-10 items-center justify-center md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          >
            {open ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
          </button>

          <nav className="hidden items-center gap-8 md:flex">
            {categoryNav.map((item) => (
              <a key={item.href} href={item.href} className="text-[13px] font-light uppercase tracking-[0.14em] text-black/72 transition duration-[250ms] ease-out hover:text-black">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex justify-center">
            <BrandLogo compact className="justify-center" />
          </div>

          <div className="flex items-center justify-end gap-3 md:gap-4">
            <IconLink href="/shop" label="Search">
              <Search size={18} strokeWidth={1.5} />
            </IconLink>
            <IconLink href="/account" label="Wishlist">
              <Heart size={18} strokeWidth={1.5} />
            </IconLink>
            <IconLink href={accountHref} label="Account">
              <User size={18} strokeWidth={1.5} />
            </IconLink>
            <Link to="/cart" className="relative inline-flex h-10 w-10 items-center justify-center text-black/76 transition duration-[250ms] ease-out hover:text-black" aria-label="Cart">
              <ShoppingBag size={18} strokeWidth={1.5} />
              <span className="absolute right-0.5 top-1 text-[9px] font-medium">{count}</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="hidden border-b border-black/6 bg-[#f7f7f7] md:block">
        <div className="site-shell flex items-center justify-center gap-8 overflow-x-auto px-4 py-3 xl:px-0">
          {collectionLinks.slice(0, 7).map((item) => (
            <a key={item.href} href={item.href} className="whitespace-nowrap text-[11px] font-light uppercase tracking-[0.16em] text-black/52 transition duration-[250ms] ease-out hover:text-black">
              {item.label}
            </a>
          ))}
        </div>
      </div>

      {open ? (
        <>
          <button type="button" className="fixed inset-0 z-40 bg-black/18 md:hidden" onClick={() => setOpen(false)} aria-label="Close menu overlay" />
          <div id="mobile-nav-drawer" className="fixed inset-x-0 top-[104px] z-50 max-h-[calc(100dvh-104px)] overflow-y-auto border-b border-black/8 bg-[#f7f7f7] px-4 py-4 shadow-[0_16px_40px_rgba(0,0,0,0.06)] md:hidden">
            <MobileMenuSection title="Categories" open={expanded.categories} onToggle={() => toggleSection("categories")}>
              {categoryNav.map((item) => (
                <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="block border-b border-black/6 py-3 text-[12px] uppercase tracking-[0.14em] text-black/76">
                  {item.label}
                </a>
              ))}
            </MobileMenuSection>

            <MobileMenuSection title="Collections" open={expanded.collections} onToggle={() => toggleSection("collections")}>
              {collectionLinks.map((item) => (
                <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="block border-b border-black/6 py-3 text-[12px] uppercase tracking-[0.14em] text-black/76">
                  {item.label}
                </a>
              ))}
            </MobileMenuSection>

            <MobileMenuSection title="Support" open={expanded.support} onToggle={() => toggleSection("support")}>
              {[
                { label: "Shop All", href: "/shop" },
                { label: "Stores", href: "/stores" },
                { label: "Track Order", href: "/track" },
                { label: user ? "Account" : "Sign In", href: accountHref },
              ].map((item) => (
                <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="block border-b border-black/6 py-3 text-[12px] uppercase tracking-[0.14em] text-black/76">
                  {item.label}
                </a>
              ))}
            </MobileMenuSection>
          </div>
        </>
      ) : null}
    </header>
  );
}

function IconLink({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return (
    <a href={href} aria-label={label} className="inline-flex h-10 w-10 items-center justify-center text-black/76 transition duration-[250ms] ease-out hover:text-black">
      {children}
    </a>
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
    <section className="border-b border-black/8 py-1">
      <button type="button" onClick={onToggle} className="flex w-full items-center justify-between py-3 text-left text-[11px] uppercase tracking-[0.18em] text-black/82">
        <span>{title}</span>
        <span className="text-[14px] leading-none">{open ? "−" : "+"}</span>
      </button>
      {open ? <div className="pb-2">{children}</div> : null}
    </section>
  );
}
