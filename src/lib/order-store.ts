import type { MeasurementProfile, TailoringSelections } from "@/lib/measurements";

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
  kind?: "catalog" | "custom-tailoring";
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
  browserAccessKey?: string;
  orderType?: "standard" | "custom-tailoring";
  garmentType?: string;
  measurementProfile?: MeasurementProfile;
  tailoringSelections?: TailoringSelections;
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

export type StoredCustomerProfile = {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: string;
  city: string;
};

const KEY = "jt_orders_v1";
const CUSTOMER_PROFILE_KEY = "jt_customer_profile_v1";
const BROWSER_ACCESS_KEY = "jt_browser_access_key_v1";
const LAST_ORDER_KEY = "jt_last_order_number_v1";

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
  writeLastOrderNumber(order.orderNumber);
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

export function buildBrowserAccessKey() {
  const head = Math.random().toString(36).slice(2, 6).toUpperCase();
  const tail = Math.random().toString(36).slice(2, 10).toUpperCase();
  return `JT-KEY-${head}-${tail}`;
}

export function readStoredCustomerProfile(): StoredCustomerProfile | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(CUSTOMER_PROFILE_KEY);
    return raw ? (JSON.parse(raw) as StoredCustomerProfile) : null;
  } catch {
    return null;
  }
}

export function writeStoredCustomerProfile(profile: StoredCustomerProfile) {
  if (typeof window === "undefined") return;
  localStorage.setItem(CUSTOMER_PROFILE_KEY, JSON.stringify(profile));
}

export function clearStoredCustomerProfile() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(CUSTOMER_PROFILE_KEY);
}

export function readBrowserAccessKey() {
  if (typeof window === "undefined") return "";
  return localStorage.getItem(BROWSER_ACCESS_KEY) ?? "";
}

export function writeBrowserAccessKey(accessKey: string) {
  if (typeof window === "undefined") return;
  localStorage.setItem(BROWSER_ACCESS_KEY, accessKey);
}

export function clearBrowserAccessKey() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(BROWSER_ACCESS_KEY);
}

export function getOrCreateBrowserAccessKey() {
  const current = readBrowserAccessKey();
  if (current) return current;
  const next = buildBrowserAccessKey();
  writeBrowserAccessKey(next);
  return next;
}

export function rememberCustomerInBrowser(profile: StoredCustomerProfile) {
  writeStoredCustomerProfile(profile);
  return getOrCreateBrowserAccessKey();
}

export function clearRememberedCustomer() {
  clearStoredCustomerProfile();
  clearBrowserAccessKey();
}

export function readLastOrderNumber() {
  if (typeof window === "undefined") return "";
  return localStorage.getItem(LAST_ORDER_KEY) ?? "";
}

export function writeLastOrderNumber(orderNumber: string) {
  if (typeof window === "undefined") return;
  localStorage.setItem(LAST_ORDER_KEY, orderNumber);
}

export function readOrdersForCustomer(params: {
  customerEmail?: string;
  browserAccessKey?: string;
}) {
  const email = params.customerEmail?.trim().toLowerCase();
  const browserAccessKey = params.browserAccessKey?.trim().toUpperCase();
  return readStoredOrders().filter((order) => {
    const emailMatch = email ? order.customerEmail.trim().toLowerCase() === email : false;
    const keyMatch = browserAccessKey ? order.browserAccessKey?.trim().toUpperCase() === browserAccessKey : false;
    return emailMatch || keyMatch;
  });
}

export function findStoredOrder(params: {
  orderNumber: string;
  customerEmail?: string;
  browserAccessKey?: string;
}) {
  const orderNumber = params.orderNumber.trim().toLowerCase();
  const email = params.customerEmail?.trim().toLowerCase();
  const browserAccessKey = params.browserAccessKey?.trim().toUpperCase();
  return readStoredOrders().find((order) => {
    if (order.orderNumber.trim().toLowerCase() !== orderNumber) return false;
    if (browserAccessKey && order.browserAccessKey?.trim().toUpperCase() === browserAccessKey) return true;
    if (email && order.customerEmail.trim().toLowerCase() === email) return true;
    return false;
  });
}

export function findStoredOrderByNumber(orderNumber: string) {
  const normalized = orderNumber.trim().toLowerCase();
  return readStoredOrders().find((order) => order.orderNumber.trim().toLowerCase() === normalized) ?? null;
}
