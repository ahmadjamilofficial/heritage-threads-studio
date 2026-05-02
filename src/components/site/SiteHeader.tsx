import { Link } from "@tanstack/react-router";
import { Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import { readCatalogCollections, readCatalogSales } from "@/lib/catalog-store";
import type { SiteCollection, SiteSale } from "@/lib/site-data";

const primaryNav = ["New In", "Men", "Ethnic", "Formal", "Active Wear", "Accessories"];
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

export function SiteHeader() {
  const { count } = useCart();
  const { isAdmin } = useAuth();
  const [open, setOpen] = useState(false);
  const [collections, setCollections] = useState<SiteCollection[]>([]);
  const [sales, setSales] = useState<SiteSale[]>([]);

  useEffect(() => {
    setCollections(readCatalogCollections().filter((item) => item.active));
    setSales(readCatalogSales().filter((item) => item.active));
  }, []);

  const latestSale = useMemo(
    () =>
      [...sales].sort((a, b) => b.startDate.localeCompare(a.startDate))[0] ?? null,
    [sales],
  );

  return (
    <header className="sticky top-0 z-50 bg-white">
      <div className="border-b border-[#e6e0d8] px-4 py-2 text-[10px] uppercase tracking-[0.12em] text-[#67625a] md:px-8">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4">
          <div className="hidden gap-5 md:flex">
            <a href="/auth" className="hover:text-[#111]">Sign In</a>
            <a href="/track" className="hover:text-[#111]">Tracking Info</a>
            <a href="/shipping" className="hover:text-[#111]">All Pakistan Delivery</a>
          </div>
          <div className="flex-1 text-center text-[11px] tracking-[0.04em] text-[#333]">
            {latestSale ? `${latestSale.title} ${latestSale.discountPercent}% Off ` : "Step Into the Season with Our Latest Arrivals "}
            <a href={latestSale ? "/shop?sale=1" : "/shop"} className="font-bold text-[#b38a47]">Shop Now</a>
          </div>
          <div className="hidden gap-5 md:flex">
            <span>+92 322 3213800</span>
            <span>Rawalpindi, Pakistan</span>
          </div>
        </div>
      </div>

      <div className="border-b border-[#e6e0d8] px-4 py-4 md:px-8">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4">
          <button type="button" onClick={() => setOpen((value) => !value)} className="flex items-center gap-3 text-[#3a3835]">
            {open ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
            <span className="text-[11px] uppercase tracking-[0.16em]">Menu</span>
          </button>

          <div className="flex-1 text-center">
            <BrandLogo compact className="justify-center" />
          </div>

          <div className="flex items-center gap-4 text-[#3a3835]">
            <Link to="/shop" aria-label="Search"><Search size={18} strokeWidth={1.5} /></Link>
            <Link to={isAdmin ? "/admin" : "/account"} aria-label="Account"><User size={18} strokeWidth={1.5} /></Link>
            <Link to="/cart" className="relative" aria-label="Bag">
              <ShoppingBag size={18} strokeWidth={1.5} />
              <span className="absolute -right-3 -top-2 text-[10px] font-bold">{count}</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="border-b border-[#e6e0d8] px-4 md:px-8">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 overflow-x-auto py-3">
          <div className="flex gap-6">
            {primaryNav.map((item) => (
              <a key={item} href={item === "Men" ? "/shop" : `/shop?collection=${item.toLowerCase().replaceAll(" ", "-")}`} className="whitespace-nowrap text-[11px] uppercase tracking-[0.12em] text-[#3b3732] hover:text-[#111]">
                {item}
              </a>
            ))}
          </div>
          <span className="hidden text-[10px] uppercase tracking-[0.12em] text-[#777] md:block">PKR</span>
        </div>
        <div className="mx-auto flex max-w-[1200px] gap-6 overflow-x-auto py-2 text-[10px] uppercase tracking-[0.12em] text-[#726d66]">
          {categoryLinks.map((item, index) => (
            <a
              key={item.label}
              href={index === 0 ? "/shop?cat=new" : item.href}
              className={`whitespace-nowrap pb-2 ${index === 0 ? "border-b border-[#111] font-bold text-[#111]" : "hover:text-[#111]"}`}
            >
              {item.label}
            </a>
          ))}
          {collections.map((item) => (
            <a
              key={item.id}
              href={`/shop?collection=${item.slug}`}
              className="whitespace-nowrap pb-2 hover:text-[#111]"
            >
              {item.name}
            </a>
          ))}
        </div>
      </div>

      {open ? (
        <div className="border-b border-[#e6e0d8] bg-[#faf8f4] px-4 py-4 md:hidden">
          <div className="mx-auto max-w-[1200px] space-y-4">
            <div className="grid gap-3">
              {[...primaryNav.map((item) => ({ label: item, href: item === "Men" ? "/shop" : `/shop?collection=${item.toLowerCase().replaceAll(" ", "-")}` })), ...categoryLinks, ...collections.map((item) => ({ label: item.name, href: `/shop?collection=${item.slug}` }))].map((item) => (
                <a key={`${item.label}-${item.href}`} href={item.href} onClick={() => setOpen(false)} className="border-b border-[#e6e0d8] pb-3 text-[11px] uppercase tracking-[0.14em] text-[#3b3732]">
                  {item.label}
                </a>
              ))}
            </div>
            <div className="grid gap-2 text-[11px] uppercase tracking-[0.12em] text-[#6b665f]">
              <a href="/track">Track Order</a>
              <a href="/shipping">Shipping</a>
              <a href="/stores">Store Information</a>
              <a href="/auth">Sign In</a>
              <span>+92 322 3213800</span>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
