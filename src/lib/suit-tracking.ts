export const SUIT_STAGES = [
  "registered",
  "tailoring",
  "shrinking",
  "finishing",
  "ready_for_pickup",
] as const;

export type SuitStatus = (typeof SUIT_STAGES)[number];

export type ScannerStageParam = "shrinking" | "finishing" | "ready" | "ready_for_pickup";

export type SuitRecord = {
  id: string;
  customer_name: string;
  customer_phone: string;
  order_date: string;
  barcode_value: string;
  current_status: SuitStatus;
  estimated_completion: string | null;
  updated_at: string;
};

export const SUIT_STATUS_LABELS: Record<SuitStatus, string> = {
  registered: "Registered",
  tailoring: "Tailoring",
  shrinking: "Shrinking",
  finishing: "Finishing",
  ready_for_pickup: "Ready for pickup",
};

export const SCANNER_STATIONS: Record<
  ScannerStageParam,
  {
    target: SuitStatus;
    previous: SuitStatus;
    title: string;
    action: string;
  }
> = {
  shrinking: {
    target: "shrinking",
    previous: "tailoring",
    title: "Tailoring Complete",
    action: "Advance to Shrinking",
  },
  finishing: {
    target: "finishing",
    previous: "shrinking",
    title: "Shrinking Complete",
    action: "Advance to Finishing",
  },
  ready: {
    target: "ready_for_pickup",
    previous: "finishing",
    title: "Finishing Complete",
    action: "Mark Ready for Pickup",
  },
  ready_for_pickup: {
    target: "ready_for_pickup",
    previous: "finishing",
    title: "Finishing Complete",
    action: "Mark Ready for Pickup",
  },
};

export function resolveScannerStation(stage: unknown) {
  if (typeof stage !== "string") return null;
  return SCANNER_STATIONS[stage as ScannerStageParam] ?? null;
}

export function normalizeBarcode(value: string) {
  return value.trim().toUpperCase();
}

export function formatSuitDate(value?: string | null) {
  if (!value) return "Not set";
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));
}

export function formatSuitDateTime(value?: string | null) {
  if (!value) return "Not recorded";
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));
}

export function stageIndex(status: SuitStatus) {
  return SUIT_STAGES.indexOf(status);
}
