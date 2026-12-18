export const CITIES = ["Rawalpindi", "Islamabad", "Lahore", "Karachi", "Peshawar", "Faisalabad", "Multan", "Sialkot"];

export const formatPKR = (n: number) =>
  new Intl.NumberFormat("en-PK", { style: "currency", currency: "PKR", maximumFractionDigits: 0 }).format(n);

/** Junaid Jamshed–style price line: PKR.11,990 */
export const formatPKRDisplay = (n: number) => `PKR.${n.toLocaleString("en-PK", { maximumFractionDigits: 0 })}`;
