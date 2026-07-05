import type { ButtonHTMLAttributes, ComponentProps, ReactNode } from "react";
import { useEffect, useMemo, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  Boxes,
  ChevronsLeft,
  ChevronsRight,
  FolderKanban,
  Images,
  LayoutDashboard,
  Menu,
  Package,
  ReceiptText,
  ScanBarcode,
  Shirt,
  ShieldCheck,
  Tags,
  Users,
  UserCog,
  BookText,
  Contact2,
  X,
} from "lucide-react";
import { readCatalogCollections, readCatalogProducts, readCatalogSales } from "@/lib/catalog-store";
import { readStoredOrders } from "@/lib/order-store";

type NavItem = { label: string; href: string; icon: typeof LayoutDashboard; count?: number };
type NavSection = { section: string; items: NavItem[] };

const SIDEBAR_STATE_KEY = "jt_admin_sidebar_v1";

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
  const [counts, setCounts] = useState({ products: 0, collections: 0, orders: 0, sales: 0 });
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const saved = localStorage.getItem(SIDEBAR_STATE_KEY);
    if (saved === "collapsed") setCollapsed(true);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    localStorage.setItem(SIDEBAR_STATE_KEY, collapsed ? "collapsed" : "expanded");
  }, [collapsed]);

  useEffect(() => {
    setCounts({
      products: readCatalogProducts().length,
      collections: readCatalogCollections().filter((item) => item.active).length,
      orders: readStoredOrders().length,
      sales: readCatalogSales().length,
    });
  }, [pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const initials = useMemo(() => {
    const source = userEmail?.split("@")[0] ?? "admin";
    return source.split(/[.\s_-]+/).map((p) => p[0]?.toUpperCase() ?? "").join("").slice(0, 2) || "AD";
  }, [userEmail]);

  const sections: NavSection[] = [
    {
      section: "Overview",
      items: [{ label: "Dashboard", href: "/admin", icon: LayoutDashboard }],
    },
    {
      section: "Catalog",
      items: [
        { label: "Products", href: "/admin/products", icon: Package, count: counts.products },
        { label: "Bulk Upload", href: "/admin/bulk-upload", icon: Images },
        { label: "Pages", href: "/admin/collections", icon: FolderKanban, count: counts.collections },
        { label: "Sales", href: "/admin/sales", icon: Tags, count: counts.sales },
      ],
    },
    {
      section: "Operations",
      items: [
        { label: "Orders", href: "/admin/orders", icon: ReceiptText, count: counts.orders },
        { label: "Suit Register", href: "/admin/register", icon: Shirt },
        { label: "Suit Scanner", href: "/admin/scanner", icon: ScanBarcode },
      ],
    },
    {
      section: "Business",
      items: [
        { label: "Customers", href: "/admin/customers", icon: Contact2 },
        { label: "CRM", href: "/admin/crm", icon: Users },
        { label: "Khata", href: "/admin/khata", icon: BookText },
      ],
    },
    {
      section: "Settings",
      items: [{ label: "Team & Admins", href: "/admin/team", icon: UserCog }],
    },
  ];

  const isActive = (href: string) => (href === "/admin" ? pathname === href : pathname.startsWith(href));

  const renderNav = (opts: { showLabels: boolean; onNavigate?: () => void }) => (
    <nav className="flex-1 overflow-y-auto py-3">
      {sections.map((sec) => (
        <div key={sec.section} className="mb-3">
          {opts.showLabels ? (
            <div className="px-4 pb-1.5 pt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#9ca3af]">
              {sec.section}
            </div>
          ) : (
            <div className="mx-3 my-1.5 border-t border-[#eef0f2]" />
          )}
          {sec.items.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                to={item.href}
                onClick={opts.onNavigate}
                title={opts.showLabels ? undefined : item.label}
                className={`group relative mx-2 flex items-center gap-3 rounded-md px-3 py-2 text-[13px] transition ${
                  active
                    ? "bg-gradient-to-r from-[#7367f0] to-[#8f85f5] font-semibold text-white shadow-[0_2px_8px_rgba(115,103,240,0.35)]"
                    : "text-[#4b5563] hover:bg-[#f4f5f7] hover:text-[#111827]"
                } ${opts.showLabels ? "" : "justify-center"}`}
              >
                <Icon size={17} strokeWidth={1.75} className="shrink-0" />
                {opts.showLabels && <span className="truncate">{item.label}</span>}
                {opts.showLabels && item.count !== undefined ? (
                  <span
                    className={`ml-auto rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      active ? "bg-white/25 text-white" : "bg-[#eef0f2] text-[#4b5563]"
                    }`}
                  >
                    {item.count}
                  </span>
                ) : null}
              </Link>
            );
          })}
        </div>
      ))}
    </nav>
  );

  const brand = (showLabels: boolean) => (
    <div className={`flex items-center gap-2.5 border-b border-[#eef0f2] ${showLabels ? "px-5 py-4" : "justify-center px-3 py-4"}`}>
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[#7367f0] to-[#4f46e5] text-white">
        <ShieldCheck size={18} strokeWidth={2} />
      </div>
      {showLabels && (
        <Link to="/" className="min-w-0 leading-tight">
          <div className="truncate text-[14px] font-semibold text-[#111827]">Janjua Tailors</div>
          <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#7367f0]">Admin Suite</div>
        </Link>
      )}
    </div>
  );

  const footer = (showLabels: boolean) => (
    <div className={`border-t border-[#eef0f2] ${showLabels ? "px-4 py-3" : "flex justify-center px-2 py-3"}`}>
      <div className={`flex items-center ${showLabels ? "gap-2.5" : ""}`}>
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#7367f0] to-[#4f46e5] text-[11px] font-bold text-white">
          {initials}
        </div>
        {showLabels && (
          <div className="min-w-0">
            <div className="truncate text-[12px] font-medium text-[#111827]">{userEmail ?? "Admin"}</div>
            <div className="text-[10px] text-[#6b7280]">Super Admin</div>
          </div>
        )}
      </div>
    </div>
  );

  const sidebarWidth = collapsed ? "w-[68px]" : "w-[240px]";

  return (
    <div className="min-h-[100dvh] bg-[#f5f6fa] text-[#111827]">
      {/* Desktop sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-30 hidden flex-col border-r border-[#eef0f2] bg-white shadow-[0_0_20px_rgba(15,23,42,0.04)] transition-[width] duration-200 md:flex ${sidebarWidth}`}
      >
        {brand(!collapsed)}
        {renderNav({ showLabels: !collapsed })}
        {footer(!collapsed)}
        <button
          type="button"
          onClick={() => setCollapsed((v) => !v)}
          className="absolute -right-3 top-16 hidden h-6 w-6 items-center justify-center rounded-full border border-[#eef0f2] bg-white text-[#4b5563] shadow-md transition hover:bg-[#7367f0] hover:text-white md:flex"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <ChevronsRight size={14} /> : <ChevronsLeft size={14} />}
        </button>
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileOpen(false)} aria-hidden />
          <aside className="absolute inset-y-0 left-0 flex w-[260px] flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#eef0f2] px-4 py-3">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#7367f0] to-[#4f46e5] text-white">
                  <ShieldCheck size={16} />
                </div>
                <div className="text-[13px] font-semibold">Admin Suite</div>
              </div>
              <button onClick={() => setMobileOpen(false)} aria-label="Close menu" className="rounded p-1 text-[#4b5563] hover:bg-[#f4f5f7]">
                <X size={18} />
              </button>
            </div>
            {renderNav({ showLabels: true, onNavigate: () => setMobileOpen(false) })}
            {footer(true)}
          </aside>
        </div>
      )}

      <div className={`flex min-h-[100dvh] flex-col transition-[margin] duration-200 ${collapsed ? "md:ml-[68px]" : "md:ml-[240px]"}`}>
        <header className="sticky top-0 z-20 flex min-h-[60px] items-center gap-3 border-b border-[#eef0f2] bg-white/90 px-4 backdrop-blur md:px-6">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#eef0f2] text-[#4b5563] transition hover:bg-[#f4f5f7] md:hidden"
            aria-label="Open navigation menu"
          >
            <Menu size={18} />
          </button>
          <div className="min-w-0 flex-1">
            <div className="truncate text-[16px] font-semibold text-[#111827]">{title}</div>
            {copy && <div className="truncate text-[12px] text-[#6b7280]">{copy}</div>}
          </div>
          <div className="ml-auto flex items-center gap-2">
            {actions}
            {onSignOut ? (
              <button
                onClick={onSignOut}
                className="inline-flex items-center rounded-md border border-[#eef0f2] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#4b5563] transition hover:border-[#7367f0] hover:text-[#7367f0]"
              >
                Sign out
              </button>
            ) : null}
          </div>
        </header>

        <main className="flex-1 px-4 py-5 md:px-6 md:py-6">{children}</main>
      </div>
    </div>
  );
}

/* ---------- reusable primitives (same public API as before) ---------- */

export function AdminSectionHeader({ title, actions }: { title: string; actions?: ReactNode }) {
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <h2 className="text-[15px] font-semibold text-[#111827]">{title}</h2>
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
    <section className="overflow-hidden rounded-lg border border-[#eef0f2] bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      {title || action ? (
        <div className="flex items-center justify-between border-b border-[#eef0f2] px-4 py-3">
          {title ? <div className="text-[13px] font-semibold text-[#111827]">{title}</div> : <div />}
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
      <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6b7280]">{label}</span>
      {children}
    </label>
  );
}

const inputCls =
  "w-full rounded-md border border-[#e5e7eb] bg-white px-3 py-2 text-[13px] text-[#111827] outline-none transition focus:border-[#7367f0] focus:ring-2 focus:ring-[#7367f0]/20";

export function AdminInput(props: ComponentProps<"input">) {
  return <input {...props} className={`${inputCls} ${props.className ?? ""}`} />;
}
export function AdminTextarea(props: ComponentProps<"textarea">) {
  return <textarea {...props} className={`${inputCls} min-h-24 ${props.className ?? ""}`} />;
}
export function AdminSelect(props: ComponentProps<"select">) {
  return <select {...props} className={`${inputCls} ${props.className ?? ""}`} />;
}

export function AdminPrimaryButton({ children, className = "", ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={`inline-flex items-center gap-2 rounded-md bg-[#7367f0] px-4 py-2 text-[12px] font-semibold text-white shadow-[0_2px_6px_rgba(115,103,240,0.4)] transition hover:bg-[#5e50ee] disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
    >
      {children}
    </button>
  );
}
export function AdminSecondaryButton({ children, className = "", ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={`inline-flex items-center gap-2 rounded-md border border-[#e5e7eb] bg-white px-4 py-2 text-[12px] font-medium text-[#374151] transition hover:border-[#7367f0] hover:text-[#7367f0] ${className}`}
    >
      {children}
    </button>
  );
}
export function AdminDangerButton({ children, className = "", ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={`inline-flex items-center gap-2 rounded-md border border-red-200 bg-red-50 px-4 py-2 text-[12px] font-medium text-red-600 transition hover:bg-red-600 hover:text-white ${className}`}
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
    success: "bg-emerald-50 text-emerald-700",
    warning: "bg-amber-50 text-amber-700",
    danger: "bg-red-50 text-red-600",
    info: "bg-sky-50 text-sky-700",
    muted: "bg-[#f4f5f7] text-[#4b5563]",
  }[tone];
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium ${toneClass}`}>
      {children}
    </span>
  );
}

export function AdminMetric({ label, value, accent }: { label: string; value: ReactNode; accent: string }) {
  return (
    <div className="relative overflow-hidden rounded-lg border border-[#eef0f2] bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <div className="absolute inset-y-0 left-0 w-[3px]" style={{ background: accent }} />
      <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#6b7280]">{label}</div>
      <div className="mt-2 text-[22px] font-semibold leading-none text-[#111827]">{value}</div>
    </div>
  );
}

export function AdminImageCell({ src, alt, fallback }: { src?: string; alt: string; fallback?: ReactNode }) {
  return src ? (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className="h-[44px] w-[38px] rounded-md border border-[#eef0f2] object-cover"
    />
  ) : (
    <div className="flex h-[44px] w-[38px] items-center justify-center rounded-md border border-[#eef0f2] bg-[#f4f5f7] text-[10px] text-[#6b7280]">
      {fallback ?? <Boxes size={14} strokeWidth={1.5} />}
    </div>
  );
}

export function AdminUserChip({ email }: { email?: string }) {
  return (
    <div className="hidden items-center gap-2 rounded-md border border-[#eef0f2] px-3 py-1.5 text-[11px] text-[#4b5563] md:flex">
      <Contact2 size={14} strokeWidth={1.5} />
      <span className="max-w-[180px] truncate">{email ?? "Admin"}</span>
    </div>
  );
}
