export type StoredOrderItem = {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  size?: string;
  color?: string;
  shade?: string;
  image?: string;
  customization?: string;
};

export type StoredOrder = {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: string;
  city: string;
  notes?: string;
  subtotal: number;
  shipping: number;
  total: number;
  phase:
    | "placed"
    | "fabric_cutting"
    | "sewing"
    | "washing"
    | "quality_check"
    | "out_for_delivery"
    | "delivered";
  createdAt: string;
  items: StoredOrderItem[];
};

const KEY = "jt_orders_v1";

export function readStoredOrders(): StoredOrder[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as StoredOrder[]) : [];
  } catch {
    return [];
  }
}

export function writeStoredOrders(orders: StoredOrder[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(orders));
}

export function appendStoredOrder(order: StoredOrder) {
  const orders = readStoredOrders();
  orders.unshift(order);
  writeStoredOrders(orders);
}

export function updateStoredOrder(
  orderId: string,
  updater: (order: StoredOrder) => StoredOrder,
) {
  const orders = readStoredOrders().map((order) => (order.id === orderId ? updater(order) : order));
  writeStoredOrders(orders);
}

export function deleteStoredOrder(orderId: string) {
  writeStoredOrders(readStoredOrders().filter((order) => order.id !== orderId));
}

export function buildOrderNumber() {
  const stamp = new Date().toISOString().slice(2, 10).replaceAll("-", "");
  const tail = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `JT-${stamp}-${tail}`;
}
