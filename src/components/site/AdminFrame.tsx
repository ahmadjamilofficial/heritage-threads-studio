import type { ButtonHTMLAttributes, ComponentProps, ReactNode } from "react";
import { useEffect, useMemo, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  Boxes,
  FolderKanban,
  Images,
  LayoutGrid,
  Menu,
  Package,
  ReceiptText,
  ScanBarcode,
  Shirt,
  X,
  Tags,
  UserCircle2,
} from "lucide-react";
import { readCatalogCollections, readCatalogProducts, readCatalogSales } from "@/lib/catalog-store";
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
  });
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    setCounts({
      products: readCatalogProducts().length,
      collections: readCatalogCollections().filter((item) => item.active).length,
      orders: readStoredOrders().length,
      sales: readCatalogSales().length,
    });
  }, [pathname]);

  useEffect(() => {
    setMobileNavOpen(false);
  }, [pathname]);

  const initials = useMemo(() => {
    const source = userEmail?.split("@")[0] ?? "admin";
    return (
      source
        .split(/[.\s_-]+/)
        .map((part) => part[0]?.toUpperCase() ?? "")
        .join("")
        .slice(0, 2) || "AD"
    );
  }, [userEmail]);

  const navItems = [
    { label: "Dashboard", href: "/admin", icon: LayoutGrid, count: undefined },
    { label: "Products", href: "/admin/products", icon: Package, count: counts.products },
    { label: "Bulk Upload", href: "/admin/bulk-upload", icon: Images, count: undefined },
    { label: "Pages", href: "/admin/collections", icon: FolderKanban, count: counts.collections },
    { label: "Orders", href: "/admin/orders", icon: ReceiptText, count: counts.orders },
    { label: "Suit Register", href: "/admin/register", icon: Shirt, count: undefined },
    { label: "Suit Scanner", href: "/admin/scanner", icon: ScanBarcode, count: undefined },
    { label: "Sales", href: "/admin/sales", icon: Tags, count: counts.sales },
  ];

  const navContent = (
    <>
      <div className="px-4 pb-1 pt-2 text-[9px] font-bold uppercase tracking-[0.16em] text-[#999999]">
        Overview
      </div>
      {navItems.map((item) => {
        const Icon = item.icon;
        const active =
          item.href === "/admin" ? pathname === item.href : pathname.startsWith(item.href);
        return (
          <Link
            key={item.label}
            to={item.href}
            className={`flex items-center gap-2.5 border-l-2 px-4 py-2 text-[12px] transition ${
              active
                ? "border-l-brand bg-[#fafafa] font-semibold text-[#1a1a1a]"
                : "border-l-transparent text-[#666666] hover:bg-[#fafafa] hover:text-[#1a1a1a]"
            }`}
          >
            <Icon size={14} strokeWidth={1.5} className="shrink-0" />
            <span>{item.label}</span>
            {item.count !== undefined ? (
              <span className="ml-auto bg-[#1a1a1a] px-1.5 py-0.5 text-[9px] font-semibold text-white">
                {item.count}
              </span>
            ) : null}
          </Link>
        );
      })}

      <div className="px-4 pb-1 pt-4 text-[9px] font-bold uppercase tracking-[0.16em] text-[#999999]">
        Modules
      </div>
      {adminModules.map((module) => (
        <div key={module.label} className="px-4 py-1 text-[10px] text-[#888888]">
          {module.label}
        </div>
      ))}
    </>
  );

  return (
    <div className="min-h-[100dvh] bg-[#f5f5f5] text-[#1a1a1a] md:overflow-hidden">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[200px] flex-col border-r border-[#e5e5e5] bg-white md:flex">
        <div className="border-b border-[#e5e5e5] px-4 py-4">
          <Link to="/" className="inline-block transition hover:opacity-80">
            <div className="text-[15px] font-semibold leading-none text-[#1a1a1a]">
              Janjua Tailors
            </div>
            <div className="mt-1 text-[9px] font-bold uppercase tracking-[0.14em] text-brand">
              Admin
            </div>
          </Link>
        </div>

        <nav className="flex-1 overflow-y-auto py-2">{navContent}</nav>

        <div className="border-t border-[#e5e5e5] px-4 py-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center bg-[#1a1a1a] text-[10px] font-semibold text-white">
              {initials}
            </div>
            <div className="min-w-0">
              <div className="truncate text-[11px] font-medium text-[#1a1a1a]">
                {userEmail ?? "Admin"}
              </div>
              <div className="text-[9px] text-[#888888]">Super Admin</div>
            </div>
          </div>
        </div>
      </aside>

      <div className="flex min-h-[100dvh] min-w-0 flex-1 flex-col md:ml-[200px] md:h-[100dvh]">
        <header className="sticky top-0 z-20 flex min-h-[48px] shrink-0 flex-wrap items-center gap-2 border-b border-[#e5e5e5] bg-white px-3 py-2 md:px-5 md:py-0">
          <button
            type="button"
            onClick={() => setMobileNavOpen((open) => !open)}
            className="inline-flex h-8 w-8 items-center justify-center border border-[#e5e5e5] text-[#1a1a1a] transition hover:bg-[#f5f5f5] md:hidden"
            aria-label={mobileNavOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileNavOpen}
          >
            {mobileNavOpen ? (
              <X size={17} strokeWidth={1.7} />
            ) : (
              <Menu size={17} strokeWidth={1.7} />
            )}
          </button>
          <div className="min-w-0">
            <div className="text-[14px] font-semibold text-[#1a1a1a]">{title}</div>
            <div className="text-[11px] text-[#888888]">{copy}</div>
          </div>
          <div className="ml-auto flex w-full items-center gap-2 sm:w-auto">
            {actions}
            {onSignOut ? (
              <button
                onClick={onSignOut}
                className="ml-auto inline-flex items-center border border-[#e5e5e5] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#1a1a1a] transition hover:border-[#1a1a1a] sm:ml-0"
              >
                Sign out
              </button>
            ) : null}
          </div>

          {mobileNavOpen ? (
            <div className="w-full overflow-hidden border border-[#e5e5e5] bg-white pb-2 pt-3 shadow-[0_8px_24px_rgba(0,0,0,0.08)] md:hidden">
              <div className="border-b border-[#e5e5e5] px-4 pb-3">
                <Link to="/" className="inline-block">
                  <div className="text-[14px] font-semibold text-[#1a1a1a]">Janjua Tailors</div>
                  <div className="mt-0.5 text-[9px] font-bold uppercase tracking-[0.14em] text-brand">
                    Admin
                  </div>
                </Link>
              </div>
              <nav className="max-h-[50dvh] overflow-y-auto pt-2">{navContent}</nav>
              <div className="mt-2 border-t border-[#e5e5e5] px-4 pt-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-7 w-7 items-center justify-center bg-[#1a1a1a] text-[10px] font-semibold text-white">
                    {initials}
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-[11px] font-medium">{userEmail ?? "Admin"}</div>
                    <div className="text-[9px] text-[#888888]">Super Admin</div>
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </header>

        <main className="min-h-0 flex-1 overflow-y-auto px-3 py-4 md:px-5">{children}</main>
      </div>
    </div>
  );
}

export function AdminSectionHeader({ title, actions }: { title: string; actions?: ReactNode }) {
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <h2 className="text-[14px] font-semibold text-[#1a1a1a]">{title}</h2>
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
    <section className="overflow-hidden border border-[#e5e5e5] bg-white">
      {title || action ? (
        <div className="flex items-center justify-between border-b border-[#e5e5e5] px-3 py-2.5">
          {title ? (
            <div className="text-[12px] font-semibold text-[#1a1a1a]">{title}</div>
          ) : (
            <div />
          )}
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
      <span className="mb-2 block text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#6b6560]">
        {label}
      </span>
      {children}
    </label>
  );
}

export function AdminInput(props: ComponentProps<"input">) {
  return (
    <input
      {...props}
      className={`w-full border border-[#e5e5e5] bg-white px-3 py-2 text-[12px] text-[#1a1a1a] outline-none transition focus:border-brand ${props.className ?? ""}`}
    />
  );
}

export function AdminTextarea(props: ComponentProps<"textarea">) {
  return (
    <textarea
      {...props}
      className={`min-h-24 w-full border border-[#e5e5e5] bg-white px-3 py-2 text-[12px] text-[#1a1a1a] outline-none transition focus:border-brand ${props.className ?? ""}`}
    />
  );
}

export function AdminSelect(props: ComponentProps<"select">) {
  return (
    <select
      {...props}
      className={`w-full border border-[#e5e5e5] bg-white px-3 py-2 text-[12px] text-[#1a1a1a] outline-none transition focus:border-brand ${props.className ?? ""}`}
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
      className={`inline-flex items-center gap-2 bg-[#1a1a1a] px-3 py-1.5 text-[11px] font-semibold text-white transition hover:bg-brand ${className}`}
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

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-[10.5px] font-medium ${toneClass}`}
    >
      {children}
    </span>
  );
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
    <div className="relative overflow-hidden border border-[#e5e5e5] bg-white px-3 py-3">
      <div className="absolute inset-y-0 left-0 w-[3px]" style={{ background: accent }} />
      <div className="text-[9px] font-bold uppercase tracking-[0.1em] text-[#888888]">{label}</div>
      <div className="mt-1.5 text-[20px] font-semibold leading-none text-[#1a1a1a]">{value}</div>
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
    <img
      src={src}
      alt={alt}
      className="h-[42px] w-[36px] rounded-[5px] border border-[#e8e2d9] object-cover"
    />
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
