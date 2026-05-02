import { Link } from "@tanstack/react-router";
import { Menu, Search, ShoppingBag, User } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { useCart } from "@/contexts/CartContext";

const primaryNav = ["New In", "Men", "Ethnic", "Formal", "Active Wear", "Accessories"];
const secondaryNav = ["Polo Shirts", "Shirts", "Kurta", "Shalwar Kameez", "Sherwanis", "Customized Stitching", "Gurkha Pants", "Relaxed Fit"];

export function SiteHeader() {
  const { count } = useCart();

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
            Step Into the Season with Our Latest Arrivals <a href="/shop" className="font-bold text-[#b38a47]">Shop Now</a>
          </div>
          <div className="hidden gap-5 md:flex">
            <span>042 111 789 456</span>
            <span>+92 345 4037778</span>
          </div>
        </div>
      </div>

      <div className="border-b border-[#e6e0d8] px-4 py-4 md:px-8">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-[#3a3835]">
            <Menu size={18} strokeWidth={1.5} />
            <span className="text-[11px] uppercase tracking-[0.16em]">Menu</span>
          </div>

          <div className="flex-1 text-center">
            <BrandLogo compact className="justify-center" />
          </div>

          <div className="flex items-center gap-4 text-[#3a3835]">
            <Link to="/shop" aria-label="Search"><Search size={18} strokeWidth={1.5} /></Link>
            <Link to="/account" aria-label="Account"><User size={18} strokeWidth={1.5} /></Link>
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
          {secondaryNav.map((item, index) => (
            <a
              key={item}
              href={index === 0 ? "/shop?cat=new" : `/shop?collection=${item.toLowerCase().replaceAll(" ", "-")}`}
              className={`whitespace-nowrap pb-2 ${index === 0 ? "border-b border-[#111] font-bold text-[#111]" : "hover:text-[#111]"}`}
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
