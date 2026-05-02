import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export interface CartItem {
  id: string; // unique cart line id
  productId: string;
  name: string;
  price: number;
  quantity: number;
  size?: string;
  color?: string;
  shade?: string;
  image?: string;
  customization?: string;
}

interface CartCtx {
  items: CartItem[];
  add: (item: Omit<CartItem, "id" | "quantity"> & { quantity?: number }) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  count: number;
  subtotal: number;
}

const Ctx = createContext<CartCtx | undefined>(undefined);
const KEY = "jt_cart_v1";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = typeof window !== "undefined" ? localStorage.getItem(KEY) : null;
      if (raw) setItems(JSON.parse(raw));
    } catch {}
    setHydrated(true);
  }, []);
  useEffect(() => {
    if (hydrated && typeof window !== "undefined") localStorage.setItem(KEY, JSON.stringify(items));
  }, [items, hydrated]);

  const add: CartCtx["add"] = (it) => {
    setItems((prev) => {
      const existing = prev.find(
        (p) =>
          p.productId === it.productId &&
          p.size === it.size &&
          p.color === it.color &&
          p.shade === it.shade &&
          p.customization === it.customization,
      );
      if (existing) {
        return prev.map(p => p === existing ? { ...p, quantity: p.quantity + (it.quantity ?? 1) } : p);
      }
      return [...prev, { ...it, id: crypto.randomUUID(), quantity: it.quantity ?? 1 }];
    });
  };
  const remove = (id: string) => setItems(prev => prev.filter(p => p.id !== id));
  const setQty = (id: string, qty: number) => setItems(prev => prev.map(p => p.id === id ? { ...p, quantity: Math.max(1, qty) } : p));
  const clear = () => setItems([]);

  const count = items.reduce((s, i) => s + i.quantity, 0);
  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);

  return <Ctx.Provider value={{ items, add, remove, setQty, clear, count, subtotal }}>{children}</Ctx.Provider>;
}

export function useCart() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCart must be inside CartProvider");
  return ctx;
}
