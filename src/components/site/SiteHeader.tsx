import { Link } from "@tanstack/react-router";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { useCart } from "@/contexts/CartContext";
import { isPrivilegedAdminEmail, useAuth } from "@/contexts/AuthContext";
import { readCatalogCollections, readCatalogSales, readCatalogTopBarSettings } from "@/lib/catalog-store";
import { formatPKR } from "@/lib/constants";
import { mainNav, type SiteCollection, type SiteSale } from "@/lib/site-data";

type MobileSectionKey = "categories" | "collections" | "support";

const ANNOUNCEMENT_STORAGE_KEY = "jt_announcement_dismissed";

const utilityLinks = [
  { label: "Stores", href: "/stores" },
  { label: "Track Order", href: "/track" },
];

export function SiteHeader() {
  const { count, items, remove, setQty, subtotal } = useCart();
  const { isAdmin, user } = useAuth();
  const effectiveAdmin = isAdmin || isPrivilegedAdminEmail(user?.email);
  const accountHref = effectiveAdmin ? "/admin" : user ? "/account" : "/auth";
  const showAccountAccess = Boolean(user);
  const accountLabel = user ? "Account" : "Sign In";
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const [announcementVisible, setAnnouncementVisible] = useState(true);
  const [collections, setCollections] = useState<SiteCollection[]>([]);
  const [sales, setSales] = useState<SiteSale[]>([]);
  const [topBar, setTopBar] = useState(() => readCatalogTopBarSettings());
  const [expanded, setExpanded] = useState<Record<MobileSectionKey, boolean>>({
    categories: true,
    collections: true,
    support: true,
  });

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
    const onScroll = () => {
      setIsSticky(window.scrollY > (announcementVisible ? 36 : 0));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [announcementVisible]);

  useEffect(() => {
    document.body.style.overflow = menuOpen || cartOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [cartOpen, menuOpen]);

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

  const announcementMessage =
    topBar.enabled && topBar.message
      ? topBar.message
      : latestSale
        ? `${latestSale.title} ${latestSale.discountPercent}% Off`
        : "Seasonal wardrobe event now available";
  const announcementHref =
    topBar.enabled && topBar.ctaHref ? topBar.ctaHref : latestSale ? "/shop?sale=1" : "/shop";
  const announcementCta =
    topBar.enabled && topBar.ctaLabel ? topBar.ctaLabel : "Discover";

  const shipping = items.length ? 450 : 0;
  const total = subtotal + shipping;

  const toggleSection = (section: MobileSectionKey) => {
    setExpanded((current) => ({ ...current, [section]: !current[section] }));
  };

  const dismissAnnouncement = () => {
    setAnnouncementVisible(false);
    try {
      window.localStorage.setItem(ANNOUNCEMENT_STORAGE_KEY, "1");
    } catch {}
  };

  return (
    <>
      <header className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ease-out ${isSticky ? "shadow-[0_2px_12px_rgba(0,0,0,0.08)]" : "shadow-none"}`}>
        {announcementVisible ? (
          <div className="border-b border-[#e5e5e5] bg-[#f5f5f5]">
            <div className="site-shell relative grid h-[36px] grid-cols-[1fr_auto_1fr] items-center">
              <div className="hidden items-center gap-4 md:flex">
                {utilityLinks.map((item) => (
                  <a key={item.href} href={item.href} className="text-[10px] font-medium uppercase tracking-[0.15em] text-[#111111]">
                    {item.label}
                  </a>
                ))}
              </div>
              <div className="truncate px-8 text-center text-[10px] font-medium uppercase tracking-[0.15em] text-[#111111]">
                {announcementMessage}{" "}
                <a href={announcementHref} className="text-[#111111]">
                  {announcementCta}
                </a>
              </div>
              <div className="hidden justify-end md:flex">
                {showAccountAccess ? (
                  <a href={accountHref} className="text-[10px] font-medium uppercase tracking-[0.15em] text-[#111111]">
                    {accountLabel}
                  </a>
                ) : (
                  <span className="text-[10px] font-medium uppercase tracking-[0.15em] text-[#111111]">{accountLabel}</span>
                )}
              </div>
              <button type="button" onClick={dismissAnnouncement} aria-label="Dismiss announcement" className="absolute right-0 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center text-[#111111]">
                <X size={14} strokeWidth={1.5} />
              </button>
            </div>
          </div>
        ) : null}

        <div className="border-b border-[#e5e5e5] bg-white">
          <div className="site-shell relative flex h-[60px] items-center justify-between">
            <button
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              className="inline-flex h-10 w-10 items-center justify-center md:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {menuOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
            </button>

            <nav className="hidden items-center gap-6 lg:flex">
              {categoryNav.map((item) => (
                <a key={item.href} href={item.href} className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#111111]">
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <BrandLogo compact className="pointer-events-auto justify-center" />
            </div>

            <div className="ml-auto flex items-center gap-4">
              <a href="/tailor-your-own" className="hidden border border-[#111111] px-6 py-[10px] text-[11px] font-medium uppercase tracking-[0.15em] text-[#111111] lg:inline-flex">
                Tailor Your Own
              </a>
              <IconLink href="/shop" label="Search">
                <Search size={20} strokeWidth={1.5} />
              </IconLink>
              <IconLink href="/account" label="Wishlist" className="hidden sm:inline-flex">
                <Heart size={20} strokeWidth={1.5} />
              </IconLink>
              {showAccountAccess ? (
                <IconLink href={accountHref} label="Account" className="hidden sm:inline-flex">
                  <User size={20} strokeWidth={1.5} />
                </IconLink>
              ) : null}
              <button type="button" onClick={() => setCartOpen(true)} className="relative inline-flex h-10 w-10 items-center justify-center text-[#111111]" aria-label="Open cart drawer">
                <ShoppingBag size={20} strokeWidth={1.5} />
                <span className="absolute right-[2px] top-[6px] text-[10px] font-medium text-[#111111]">{count}</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <>
          <button type="button" className="fixed inset-0 z-40 bg-black/30 md:hidden" onClick={() => setMenuOpen(false)} aria-label="Close menu overlay" />
          <div id="mobile-nav-drawer" className="fixed inset-y-0 left-0 z-50 w-[86vw] max-w-[360px] overflow-y-auto border-r border-[#e5e5e5] bg-white px-5 py-6 md:hidden">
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
                ...(showAccountAccess ? [{ label: accountLabel, href: accountHref, clickable: true }] : [{ label: accountLabel, href: "", clickable: false }]),
              ].map((item) => (
                item.clickable ? (
                  <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)} className="block border-b border-[#e5e5e5] py-3 text-[11px] font-medium uppercase tracking-[0.15em] text-[#111111]">
                    {item.label}
                  </a>
                ) : (
                  <span key={item.label} className="block border-b border-[#e5e5e5] py-3 text-[11px] font-medium uppercase tracking-[0.15em] text-[#111111]">
                    {item.label}
                  </span>
                )
              ))}
            </MobileMenuSection>
          </div>
        </>
      ) : null}

      {cartOpen ? (
        <>
          <button type="button" className="fixed inset-0 z-50 bg-black/30" onClick={() => setCartOpen(false)} aria-label="Close cart drawer overlay" />
          <aside className="fixed inset-y-0 right-0 z-[60] flex w-full max-w-[420px] flex-col border-l border-[#e5e5e5] bg-white">
            <div className="flex h-[60px] items-center justify-between border-b border-[#e5e5e5] px-6">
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
                      <img src={item.image} alt={item.name} className="aspect-[3/4] h-full w-full object-cover" />
                      <div>
                        <h3 className="text-[13px] font-semibold text-[#111111]">{item.name}</h3>
                        <p className="mt-1 text-[11px] text-[#999999]">
                          {[item.size, item.color, item.shade].filter(Boolean).join(" / ")}
                        </p>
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
  className,
}: {
  href: string;
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a href={href} aria-label={label} className={`inline-flex h-10 w-10 items-center justify-center text-[#111111] ${className ?? ""}`}>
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
