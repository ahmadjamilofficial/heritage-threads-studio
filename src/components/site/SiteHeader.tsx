import { img } from "@/lib/img";
import { Link } from "@tanstack/react-router";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { useCart } from "@/contexts/CartContext";
import { isPrivilegedAdminEmail, useAuth } from "@/contexts/AuthContext";
import { formatPKR } from "@/lib/constants";
import { readCatalogCollections, readCatalogSales, readCatalogTopBarSettings } from "@/lib/catalog-store";
import { buildMegaMenus } from "@/lib/nav-mega-menu";
import { mainNav, type SiteCollection, type SiteSale } from "@/lib/site-data";

type MobileSectionKey = "categories" | "collections" | "support";

const ANNOUNCEMENT_STORAGE_KEY = "jt_announcement_dismissed";

const utilityLinks = [
  { label: "Sign In", href: "/auth" },
  { label: "Tracking Info", href: "/track" },
  { label: "Stores", href: "/stores" },
];

export function SiteHeader() {
  const { count, items, remove, setQty, subtotal } = useCart();
  const { isAdmin, user } = useAuth();
  const effectiveAdmin = isAdmin || isPrivilegedAdminEmail(user?.email);
  const accountHref = effectiveAdmin ? "/admin" : user ? "/account" : "/auth";
  const accountLabel = user ? "Account" : "Sign In";
  const showAccountAccess = true;
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [announcementVisible, setAnnouncementVisible] = useState(true);
  const [collections, setCollections] = useState<SiteCollection[]>([]);
  const [sales, setSales] = useState<SiteSale[]>([]);
  const [topBar, setTopBar] = useState(() => readCatalogTopBarSettings());
  const [activeMega, setActiveMega] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<Record<MobileSectionKey, boolean>>({
    categories: true,
    collections: true,
    support: true,
  });
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      const dismissed = window.localStorage.getItem(ANNOUNCEMENT_STORAGE_KEY);
      if (dismissed === "1") {
        setAnnouncementVisible(false);
      }
    } catch {
      setAnnouncementVisible(true);
    }
  }, []);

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
    document.body.style.overflow = menuOpen || cartOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [cartOpen, menuOpen]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  const latestSale = useMemo(
    () => [...sales].sort((a, b) => b.startDate.localeCompare(a.startDate))[0] ?? null,
    [sales],
  );

  const categoryNav = useMemo(
    () =>
      mainNav.map((item) => ({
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

  const megaMenus = useMemo(() => buildMegaMenus(collections), [collections]);
  const activeMegaConfig = activeMega ? megaMenus[activeMega] : null;

  const announcementMessage =
    topBar.enabled && topBar.message
      ? topBar.message
      : latestSale
        ? `${latestSale.title} ${latestSale.discountPercent}% Off`
        : "Step into the season with our latest arrivals";
  const shipping = items.length ? 450 : 0;
  const total = subtotal + shipping;

  const dismissAnnouncement = () => {
    setAnnouncementVisible(false);
    try {
      window.localStorage.setItem(ANNOUNCEMENT_STORAGE_KEY, "1");
    } catch {}
  };

  const toggleSection = (section: MobileSectionKey) => {
    setExpanded((current) => ({ ...current, [section]: !current[section] }));
  };

  const openMega = (label: string) => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setActiveMega(megaMenus[label] ? label : null);
  };

  const scheduleCloseMega = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      setActiveMega(null);
      closeTimerRef.current = null;
    }, 180);
  };

  return (
    <>
      {announcementVisible ? (
        <div className="relative flex h-[34px] items-center justify-center overflow-hidden bg-[#121212] px-12 text-center text-[11px] font-medium tracking-[0.06em] text-white">
          <span className="truncate">{announcementMessage}</span>
          <button
            type="button"
            onClick={dismissAnnouncement}
            aria-label="Dismiss announcement"
            className="absolute right-2 inline-flex h-8 w-8 items-center justify-center text-white/86"
          >
            <X size={14} strokeWidth={1.5} />
          </button>
        </div>
      ) : null}

      <div className="hidden h-[34px] items-center justify-between border-b border-[#ebebeb] bg-white px-6 lg:flex">
        <div className="flex items-center gap-[22px]">
          {utilityLinks.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
          <a href="/tailor-your-own" className="nav-link">
            Tailor Your Own
          </a>
        </div>
        <div className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.12em] text-[#2a2a2a]">
          <span>PKR</span>
          <span className="font-normal normal-case tracking-normal text-[#8f8f8f]">Pakistan</span>
        </div>
      </div>

      <header className="sticky top-0 z-50 bg-white">
        <div className="border-b border-[#e0e0e0] bg-white">
          <div className="store-container grid h-[52px] grid-cols-[1fr_auto_1fr] items-center">
            <div className="flex items-center">
              <button
                type="button"
                onClick={() => setMenuOpen((value) => !value)}
                className="inline-flex h-10 w-10 items-center justify-center lg:hidden"
                aria-expanded={menuOpen}
                aria-controls="mobile-nav-drawer"
                aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              >
                {menuOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
              </button>
              <span className="hidden pl-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#2a2a2a] lg:inline">Menu</span>
            </div>

            <div className="flex items-center justify-center px-4">
              <BrandLogo compact className="justify-center" />
            </div>

            <div className="ml-auto flex items-center justify-end gap-1 sm:gap-2">
              <IconLink href="/shop" label="Search" className="hidden md:inline-flex">
                <Search size={18} strokeWidth={1.5} />
              </IconLink>
              <span className="hidden text-[10px] font-medium uppercase tracking-[0.12em] text-[#2a2a2a] md:inline">Search</span>
              <IconLink href="/account" label="Wishlist" className="hidden sm:inline-flex">
                <Heart size={18} strokeWidth={1.5} />
              </IconLink>
              <span className="hidden text-[10px] font-medium uppercase tracking-[0.12em] text-[#2a2a2a] sm:inline">
                Wishlist <span className="font-normal">0</span>
              </span>
              {showAccountAccess ? (
                <IconLink href={accountHref} label={accountLabel} className="hidden lg:inline-flex">
                  <User size={18} strokeWidth={1.5} />
                </IconLink>
              ) : null}
              <button
                type="button"
                onClick={() => setCartOpen(true)}
                className="ml-1 inline-flex items-center gap-2 py-2 text-[10px] font-medium uppercase tracking-[0.1em] text-[#1a1a1a] transition-colors hover:text-brand"
                aria-label="Open cart drawer"
              >
                <ShoppingBag size={18} strokeWidth={1.5} className="shrink-0" />
                <span className="hidden sm:inline">
                  Bag <span className="font-normal">{count}</span> {formatPKR(subtotal)}
                </span>
                <span className="sm:hidden">{count}</span>
              </button>
            </div>
          </div>
        </div>

        <div
          className="relative hidden border-b border-[#e0e0e0] bg-white lg:block"
          onMouseLeave={scheduleCloseMega}
        >
          <div className="store-container flex h-[36px] items-stretch overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {categoryNav.map((item) => (
              <div key={item.label} onMouseEnter={() => openMega(item.label)}>
                <a
                  href={item.href}
                  className={`flex h-[36px] items-center border-b-2 px-[18px] text-[10.5px] font-normal uppercase tracking-[0.17em] transition-colors duration-200 ${
                    activeMega === item.label ? "border-[#9b410f] text-[#9b410f]" : "border-transparent text-[#2a2a2a] hover:text-[#9b410f]"
                  }`}
                >
                  {item.label}
                </a>
              </div>
            ))}
            <div className="ml-auto flex items-center pl-[18px] text-[10px] font-normal uppercase tracking-[0.08em] text-[#555555]">PKR</div>
          </div>

          {activeMegaConfig ? (
            <div
              className={`mega-menu-panel absolute left-0 right-0 top-full z-50 border-t-2 border-[#9b410f] bg-white shadow-[0_12px_40px_rgba(0,0,0,0.13)] transition duration-200 ${
                activeMega ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
              }`}
              onMouseEnter={() => activeMega && openMega(activeMega)}
            >
              <div className="store-container grid grid-cols-[minmax(160px,200px)_minmax(160px,200px)_1fr] gap-8 px-0 py-9">
                {activeMegaConfig.columns.map((column) => (
                  <div key={column.heading}>
                    <div className="mb-3 text-[9px] font-medium uppercase tracking-[0.22em] text-[#9b410f]">{column.heading}</div>
                    {column.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        className="block py-[5px] text-[11px] font-normal tracking-[0.03em] text-[#3a3a3a] transition-all duration-150 hover:pl-1 hover:text-[#9b410f]"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                ))}
                <div>
                  <div className="mb-3 text-[9px] font-medium uppercase tracking-[0.22em] text-[#9b410f]">Featured</div>
                  <div className="grid grid-cols-3 gap-3">
                    {activeMegaConfig.featured.map((featured) => (
                      <a key={featured.label} href={featured.href} className="group block overflow-hidden">
                        <img
                          src={img(featured.image, 500)}
                          alt={featured.label}
                          className="aspect-[3/4] w-full object-cover transition duration-500 group-hover:scale-[1.05]"
                        />
                        <div className="mt-[5px] text-[8.5px] font-medium uppercase tracking-[0.12em] text-[#333333]">{featured.label}</div>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </header>

      {menuOpen ? (
        <>
          <button type="button" className="fixed inset-0 z-40 bg-black/30 lg:hidden" onClick={() => setMenuOpen(false)} aria-label="Close menu overlay" />
          <div id="mobile-nav-drawer" className="fixed inset-y-0 left-0 z-50 w-[86vw] max-w-[360px] overflow-y-auto border-r border-[#e5e5e5] bg-white px-5 py-6 lg:hidden">
            <div className="mb-6 flex items-center justify-between">
              <BrandLogo compact />
              <button type="button" onClick={() => setMenuOpen(false)} aria-label="Close menu" className="inline-flex h-10 w-10 items-center justify-center">
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>

            <a href="/tailor-your-own" onClick={() => setMenuOpen(false)} className="mb-5 inline-flex border border-[#111111] px-6 py-[10px] text-[11px] font-medium uppercase tracking-[0.15em] text-[#111111]">
              Tailor Your Own
            </a>

            <MobileMenuSection title="Categories" open={expanded.categories} onToggle={() => toggleSection("categories")}>
              {categoryNav.map((item) => (
                <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className="block border-b border-[#e5e5e5] py-3 text-[11px] font-medium uppercase tracking-[0.15em] text-[#111111]">
                  {item.label}
                </a>
              ))}
            </MobileMenuSection>

            <MobileMenuSection title="Collections" open={expanded.collections} onToggle={() => toggleSection("collections")}>
              {collectionLinks.map((item) => (
                <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className="block border-b border-[#e5e5e5] py-3 text-[11px] font-medium uppercase tracking-[0.15em] text-[#111111]">
                  {item.label}
                </a>
              ))}
            </MobileMenuSection>

            <MobileMenuSection title="Support" open={expanded.support} onToggle={() => toggleSection("support")}>
              {[
                { label: "Shop", href: "/shop" },
                { label: "Stores", href: "/stores" },
                { label: "Track Order", href: "/track" },
                { label: accountLabel, href: accountHref },
              ].map((item) => (
                <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)} className="block border-b border-[#e5e5e5] py-3 text-[11px] font-medium uppercase tracking-[0.15em] text-[#111111]">
                  {item.label}
                </a>
              ))}
            </MobileMenuSection>
          </div>
        </>
      ) : null}

      {cartOpen ? (
        <>
          <button type="button" className="fixed inset-0 z-50 bg-black/30" onClick={() => setCartOpen(false)} aria-label="Close cart drawer overlay" />
          <aside className="fixed inset-y-0 right-0 z-[60] flex w-full max-w-[420px] flex-col border-l border-[#e5e5e5] bg-white">
            <div className="flex h-[52px] items-center justify-between border-b border-[#e5e5e5] px-5">
              <h2 className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#111111]">Cart</h2>
              <button type="button" onClick={() => setCartOpen(false)} aria-label="Close cart drawer" className="inline-flex h-10 w-10 items-center justify-center">
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {items.length ? (
                <div className="space-y-5">
                  {items.map((item) => (
                    <article key={item.id} className="grid grid-cols-[88px_1fr] gap-4 border-b border-[#e5e5e5] pb-5">
                      <img src={img(item.image, 400)} loading="lazy" alt={item.name} className="aspect-[3/4] h-full w-full object-cover" />
                      <div>
                        <h3 className="text-[13px] font-semibold text-[#111111]">{item.name}</h3>
                        <p className="mt-1 text-[11px] text-[#999999]">{[item.size, item.color, item.shade].filter(Boolean).join(" / ")}</p>
                        <p className="mt-2 text-[13px] font-semibold text-[#111111]">{formatPKR(item.price)}</p>
                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex border border-[#e5e5e5]">
                            <button type="button" onClick={() => setQty(item.id, item.quantity - 1)} className="inline-flex h-9 w-9 items-center justify-center text-[#111111]" aria-label="Decrease quantity">
                              -
                            </button>
                            <span className="inline-flex h-9 min-w-9 items-center justify-center border-x border-[#e5e5e5] px-3 text-[11px] font-medium text-[#111111]">
                              {item.quantity}
                            </span>
                            <button type="button" onClick={() => setQty(item.id, item.quantity + 1)} className="inline-flex h-9 w-9 items-center justify-center text-[#111111]" aria-label="Increase quantity">
                              +
                            </button>
                          </div>
                          <button type="button" onClick={() => remove(item.id)} className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#999999]">
                            Remove
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="grid h-full place-items-center text-center">
                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#999999]">Bag Empty</p>
                    <p className="mt-3 text-[13px] leading-[1.7] text-[#333333]">Products added from the shop will appear here for checkout.</p>
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-[#e5e5e5] px-6 py-5">
              <div className="space-y-2 text-[13px] text-[#333333]">
                <div className="flex items-center justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[#111111]">{formatPKR(subtotal)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Shipping</span>
                  <span className="font-semibold text-[#111111]">{formatPKR(shipping)}</span>
                </div>
                <div className="flex items-center justify-between pt-2 text-[13px]">
                  <span className="font-semibold text-[#111111]">Total</span>
                  <span className="font-semibold text-[#111111]">{formatPKR(total)}</span>
                </div>
              </div>
              <div className="mt-5 grid gap-2">
                <Link to="/checkout" onClick={() => setCartOpen(false)} className="inline-flex w-full items-center justify-center bg-[#111111] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.15em] text-white">
                  Checkout
                </Link>
                <Link to="/cart" onClick={() => setCartOpen(false)} className="inline-flex w-full items-center justify-center border border-[#111111] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.15em] text-[#111111]">
                  View Cart
                </Link>
              </div>
            </div>
          </aside>
        </>
      ) : null}
    </>
  );
}

function IconLink({
  href,
  label,
  children,
  className = "",
}: {
  href: string;
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      className={`inline-flex h-10 w-10 items-center justify-center text-[#1a1a1a] ${className}`.trim()}
    >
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
    <section className="border-t border-[#e5e5e5] py-1">
      <button type="button" onClick={onToggle} className="flex w-full items-center justify-between py-3 text-left text-[11px] font-medium uppercase tracking-[0.15em] text-[#111111]">
        <span>{title}</span>
        <span>{open ? "-" : "+"}</span>
      </button>
      {open ? <div className="pb-2">{children}</div> : null}
    </section>
  );
}
