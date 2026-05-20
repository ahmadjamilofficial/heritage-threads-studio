export const ORDER_PHASES = [
  { key: "placed", label: "Order Placed" },
  { key: "fabric_cutting", label: "Fabric Cutting" },
  { key: "sewing", label: "Sewing" },
  { key: "washing", label: "Washing" },
  { key: "quality_check", label: "Quality Check" },
  { key: "out_for_delivery", label: "Out for Delivery" },
  { key: "delivered", label: "Delivered" },
] as const;

export type OrderPhaseKey = typeof ORDER_PHASES[number]["key"];

export const CITIES = ["Rawalpindi", "Islamabad", "Lahore", "Karachi", "Peshawar", "Faisalabad", "Multan", "Sialkot"];

export const formatPKR = (n: number) =>
  new Intl.NumberFormat("en-PK", { style: "currency", currency: "PKR", maximumFractionDigits: 0 }).format(n);

/** Junaid Jamshed–style price line: PKR.11,990 */
export const formatPKRDisplay = (n: number) => `PKR.${n.toLocaleString("en-PK", { maximumFractionDigits: 0 })}`;
