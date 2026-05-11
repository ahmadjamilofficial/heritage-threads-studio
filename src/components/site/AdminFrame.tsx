import type { ButtonHTMLAttributes, ComponentProps, ReactNode } from "react";
import { useEffect, useMemo, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  Bell,
  BookOpen,
  Boxes,
  FolderKanban,
  Images,
  LayoutGrid,
  Menu,
  PanelLeftClose,
  Package,
  ReceiptText,
  X,
  Tags,
  UserCircle2,
} from "lucide-react";
import { readCatalogArticles, readCatalogCollections, readCatalogProducts, readCatalogSales } from "@/lib/catalog-store";
import { adminModules } from "@/lib/site-data";
import { readStoredOrders } from "@/lib/order-store";

export function AdminFrame({
  title,
  copy,
  userEmail,
  children,
  onSignOut,
  actions,
}: {
  title: string;
  copy: string;
  userEmail?: string;
  children: ReactNode;
  onSignOut?: () => void;
  actions?: ReactNode;
}) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [counts, setCounts] = useState({
    products: 0,
    collections: 0,
    orders: 0,
    sales: 0,
    articles: 0,
  });
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    setCounts({
      products: readCatalogProducts().length,
      collections: readCatalogCollections().filter((item) => item.active).length,
      orders: readStoredOrders().length,
      sales: readCatalogSales().length,
      articles: readCatalogArticles().length,
    });
  }, [pathname]);

  useEffect(() => {
    setMobileNavOpen(false);
  }, [pathname]);

  const initials = useMemo(() => {
    const source = userEmail?.split("@")[0] ?? "admin";
    return source
      .split(/[.\s_-]+/)
      .map((part) => part[0]?.toUpperCase() ?? "")
      .join("")
      .slice(0, 2) || "AD";
  }, [userEmail]);

  const navItems = [
    { label: "Dashboard", href: "/admin", icon: LayoutGrid, count: undefined },
    { label: "Products", href: "/admin/products", icon: Package, count: counts.products },
    { label: "Bulk Upload", href: "/admin/bulk-upload", icon: Images, count: undefined },
    { label: "Pages", href: "/admin/collections", icon: FolderKanban, count: counts.collections },
    { label: "Orders", href: "/admin/orders", icon: ReceiptText, count: counts.orders },
    { label: "Sales", href: "/admin/sales", icon: Tags, count: counts.sales },
    { label: "Journal", href: "/admin/articles", icon: BookOpen, count: counts.articles },
  ];

  const navContent = (
    <>
      <div className="px-5 pb-2 pt-2 text-[9px] font-medium uppercase tracking-[0.18em] text-white/30">Overview</div>
      {navItems.map((item) => {
        const Icon = item.icon;
        const active = item.href === "/admin" ? pathname === item.href : pathname.startsWith(item.href);
        return (
          <Link
            key={item.label}
            to={item.href}
            className={`flex items-center gap-3 border-l-2 px-5 py-2.5 text-[12.5px] transition ${
              active
                ? "border-l-[#b08a5a] bg-[#2d2521] text-[#d4a96a]"
                : "border-l-transparent text-white/60 hover:bg-[#2d2521] hover:text-white"
            }`}
          >
            <Icon size={15} strokeWidth={1.5} className="shrink-0" />
            <span>{item.label}</span>
            {item.count !== undefined ? (
              <span className="ml-auto rounded-full bg-[#b08a5a] px-1.5 py-0.5 text-[9px] font-semibold text-white">
                {item.count}
              </span>
            ) : null}
          </Link>
        );
      })}

      <div className="px-5 pb-2 pt-5 text-[9px] font-medium uppercase tracking-[0.18em] text-white/30">Modules</div>
      {adminModules.map((module) => (
        <div key={module.label} className="px-5 py-1 text-[10px] uppercase tracking-[0.12em] text-white/32">
          {module.label}
        </div>
      ))}
    </>
  );

  return (
    <div className="min-h-[100dvh] bg-[#f8f5f0] text-[#1a1614] md:overflow-hidden">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[220px] flex-col bg-[#1a1614] md:flex">
        <div className="border-b border-white/8 px-5 py-5">
          <Link to="/" className="inline-block text-[#f4e8d4] transition hover:text-white">
            <div className="font-display text-[1.65rem] font-semibold leading-none tracking-[0.03em]">Janjua Tailors</div>
            <div className="mt-1 text-[0.58rem] uppercase tracking-[0.44em] text-[#b08a5a]">Atelier Ledger</div>
          </Link>
          <div className="mt-2 text-[10px] uppercase tracking-[0.18em] text-white/35">Admin Console</div>
        </div>

        <nav className="flex-1 overflow-y-auto py-3">
          {navContent}
        </nav>

        <div className="border-t border-white/8 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#b08a5a] text-[11px] font-semibold text-white">
              {initials}
            </div>
            <div className="min-w-0">
              <div className="truncate text-[12px] font-medium text-white">{userEmail ?? "Admin"}</div>
              <div className="text-[10px] text-white/38">Super Admin</div>
            </div>
          </div>
        </div>
      </aside>

      <div className="flex min-h-[100dvh] min-w-0 flex-1 flex-col md:ml-[220px] md:h-[100dvh]">
        <header className="sticky top-0 z-20 flex min-h-[54px] shrink-0 flex-wrap items-center gap-3 border-b border-[#e8e2d9] bg-white px-4 py-3 md:px-6 md:py-0">
          <button
            type="button"
            onClick={() => setMobileNavOpen((open) => !open)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#e8e2d9] text-[#1a1614] transition hover:bg-[#f8f5f0] md:hidden"
            aria-label={mobileNavOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileNavOpen}
          >
            {mobileNavOpen ? <X size={17} strokeWidth={1.7} /> : <Menu size={17} strokeWidth={1.7} />}
          </button>
          <div className="min-w-0">
            <div className="font-display text-[17px] font-semibold">{title}</div>
            <div className="text-[11px] text-[#6b6560]">{copy}</div>
          </div>
          <div className="ml-auto flex w-full items-center gap-2 sm:w-auto">
            {actions}
            <div className="hidden items-center gap-2 rounded-md border border-[#e8e2d9] px-3 py-1.5 text-[11px] text-[#6b6560] md:flex">
              <Bell size={14} strokeWidth={1.5} />
              Notifications
            </div>
            <div className="hidden items-center gap-2 rounded-md border border-[#e8e2d9] px-3 py-1.5 text-[11px] text-[#6b6560] lg:flex">
              <PanelLeftClose size={14} strokeWidth={1.5} />
              Fixed Sidebar
            </div>
            {onSignOut ? (
              <button
                onClick={onSignOut}
                className="ml-auto inline-flex items-center rounded-md border border-[#e8e2d9] px-3 py-1.5 text-[11px] font-medium text-[#1a1614] transition hover:bg-[#f8f5f0] sm:ml-0"
              >
                Sign out
              </button>
            ) : null}
          </div>

          {mobileNavOpen ? (
            <div className="w-full overflow-hidden rounded-[14px] border border-[#e8e2d9] bg-[#1a1614] pb-3 pt-4 shadow-[0_18px_40px_rgba(26,22,20,0.14)] md:hidden">
              <div className="border-b border-white/8 px-5 pb-4">
                <Link to="/" className="inline-block text-[#f4e8d4]">
                  <div className="font-display text-[1.45rem] font-semibold leading-none tracking-[0.03em]">Janjua Tailors</div>
                  <div className="mt-1 text-[0.55rem] uppercase tracking-[0.42em] text-[#b08a5a]">Atelier Ledger</div>
                </Link>
              </div>
              <nav className="max-h-[50dvh] overflow-y-auto pt-3">{navContent}</nav>
              <div className="mt-3 border-t border-white/8 px-5 pt-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#b08a5a] text-[11px] font-semibold text-white">
                    {initials}
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-[12px] font-medium text-white">{userEmail ?? "Admin"}</div>
                    <div className="text-[10px] text-white/38">Super Admin</div>
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </header>

        <main className="min-h-0 flex-1 overflow-y-auto px-4 py-5 md:px-6">
          {children}
        </main>
      </div>
    </div>
  );
}

export function AdminSectionHeader({
  title,
  actions,
}: {
  title: string;
  actions?: ReactNode;
}) {
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <h2 className="font-display text-[17px] font-semibold text-[#1a1614]">{title}</h2>
      {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
    </div>
  );
}

export function AdminPanel({
  title,
  action,
  children,
}: {
  title?: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="overflow-hidden rounded-[10px] border border-[#e8e2d9] bg-white">
      {title || action ? (
        <div className="flex items-center justify-between border-b border-[#e8e2d9] px-4 py-3">
          {title ? <div className="text-[13px] font-semibold text-[#1a1614]">{title}</div> : <div />}
          {action}
        </div>
      ) : null}
      {children}
    </section>
  );
}

export function AdminField({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#6b6560]">{label}</span>
      {children}
    </label>
  );
}

export function AdminInput(props: ComponentProps<"input">) {
  return (
    <input
      {...props}
      className={`w-full rounded-[7px] border border-[#e8e2d9] bg-white px-3 py-2 text-[13px] text-[#1a1614] outline-none transition focus:border-[#b08a5a] focus:ring-3 focus:ring-[rgba(176,138,90,0.12)] ${props.className ?? ""}`}
    />
  );
}

export function AdminTextarea(props: ComponentProps<"textarea">) {
  return (
    <textarea
      {...props}
      className={`min-h-24 w-full rounded-[7px] border border-[#e8e2d9] bg-white px-3 py-2 text-[13px] text-[#1a1614] outline-none transition focus:border-[#b08a5a] focus:ring-3 focus:ring-[rgba(176,138,90,0.12)] ${props.className ?? ""}`}
    />
  );
}

export function AdminSelect(props: ComponentProps<"select">) {
  return (
    <select
      {...props}
      className={`w-full rounded-[7px] border border-[#e8e2d9] bg-white px-3 py-2 text-[13px] text-[#1a1614] outline-none transition focus:border-[#b08a5a] focus:ring-3 focus:ring-[rgba(176,138,90,0.12)] ${props.className ?? ""}`}
    />
  );
}

export function AdminPrimaryButton({
  children,
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={`inline-flex items-center gap-2 rounded-[6px] bg-[#b08a5a] px-4 py-2 text-[12px] font-medium text-white transition hover:bg-[#d4a96a] ${className}`}
    >
      {children}
    </button>
  );
}

export function AdminSecondaryButton({
  children,
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={`inline-flex items-center gap-2 rounded-[6px] border border-[#e8e2d9] px-3 py-2 text-[11px] font-medium text-[#1a1614] transition hover:bg-[#f8f5f0] ${className}`}
    >
      {children}
    </button>
  );
}

export function AdminDangerButton({
  children,
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={`inline-flex items-center gap-2 rounded-[6px] border border-[rgba(192,57,43,0.2)] bg-[rgba(192,57,43,0.08)] px-3 py-2 text-[11px] font-medium text-[#c0392b] transition hover:bg-[#c0392b] hover:text-white ${className}`}
    >
      {children}
    </button>
  );
}

export function AdminBadge({
  children,
  tone = "muted",
}: {
  children: ReactNode;
  tone?: "success" | "warning" | "danger" | "info" | "muted";
}) {
  const toneClass = {
    success: "bg-[#e8f5e9] text-[#2e7d32]",
    warning: "bg-[#fff8e1] text-[#d4a017]",
    danger: "bg-[rgba(192,57,43,0.1)] text-[#c0392b]",
    info: "bg-[#e3f2fd] text-[#1565c0]",
    muted: "border border-[#e8e2d9] bg-[#f8f5f0] text-[#6b6560]",
  }[tone];

  return <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[10.5px] font-medium ${toneClass}`}>{children}</span>;
}

export function AdminMetric({
  label,
  value,
  accent,
}: {
  label: string;
  value: ReactNode;
  accent: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-[10px] border border-[#e8e2d9] bg-white px-4 py-4">
      <div className="absolute inset-y-0 left-0 w-[3px]" style={{ background: accent }} />
      <div className="text-[10.5px] font-medium uppercase tracking-[0.08em] text-[#6b6560]">{label}</div>
      <div className="mt-2 font-display text-[24px] font-semibold leading-none text-[#1a1614]">{value}</div>
    </div>
  );
}

export function AdminImageCell({
  src,
  alt,
  fallback,
}: {
  src?: string;
  alt: string;
  fallback?: ReactNode;
}) {
  return src ? (
    <img src={src} alt={alt} className="h-[42px] w-[36px] rounded-[5px] border border-[#e8e2d9] object-cover" />
  ) : (
    <div className="flex h-[42px] w-[36px] items-center justify-center rounded-[5px] border border-[#e8e2d9] bg-[#f8f5f0] text-[10px] text-[#6b6560]">
      {fallback ?? <Boxes size={14} strokeWidth={1.5} />}
    </div>
  );
}

export function AdminUserChip({ email }: { email?: string }) {
  return (
    <div className="hidden items-center gap-2 rounded-md border border-[#e8e2d9] px-3 py-1.5 text-[11px] text-[#6b6560] md:flex">
      <UserCircle2 size={14} strokeWidth={1.5} />
      <span className="max-w-[180px] truncate">{email ?? "Admin"}</span>
    </div>
  );
}
