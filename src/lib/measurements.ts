export const TAILORING_GARMENT_TYPES = [
  "Formal Suit",
  "Dress Shirt",
  "Dress Pant",
  "Waistcoat",
  "Sherwani",
  "Shalwar Suit",
  "Wedding Dress",
  "Prince Coat",
  "Pant Shirt",
] as const;

export const TAILORING_COLOR_OPTIONS = [
  "Black",
  "Charcoal",
  "Deep Navy",
  "Warm Ivory",
  "Stone",
  "Olive",
  "Burgundy",
  "Chocolate Brown",
] as const;

export const TAILORING_POCKET_OPTIONS = [
  "No exterior pockets",
  "Two side pockets",
  "Two side + one chest pocket",
  "Three exterior pockets",
  "Four-pocket utility layout",
] as const;

export const TAILORING_COLLAR_OPTIONS = [
  "Classic spread",
  "Band collar",
  "Peak sherwani collar",
  "Wing collar",
  "Soft casual collar",
] as const;

export const TAILORING_SLEEVE_OPTIONS = [
  "Full sleeve",
  "Half sleeve",
  "Rounded cuff sleeve",
  "French cuff sleeve",
  "Sherwani structured sleeve",
] as const;

export const TAILORING_BUTTON_OPTIONS = [
  "Horn finish",
  "Matte metal",
  "Fabric-covered",
  "Pearl finish",
  "Minimal hidden placket",
] as const;

export const MEASUREMENT_FIELDS = [
  { key: "neck", label: "Neck", placeholder: "15.5" },
  { key: "chest", label: "Chest", placeholder: "40" },
  { key: "waist", label: "Waist", placeholder: "34" },
  { key: "hips", label: "Hips", placeholder: "40" },
  { key: "shoulder", label: "Shoulder", placeholder: "18" },
  { key: "sleeveLength", label: "Sleeve Length", placeholder: "24.5" },
  { key: "bicep", label: "Bicep", placeholder: "13" },
  { key: "wrist", label: "Wrist", placeholder: "7" },
  { key: "shirtLength", label: "Shirt Length", placeholder: "30" },
  { key: "jacketLength", label: "Jacket Length", placeholder: "29" },
  { key: "trouserWaist", label: "Trouser Waist", placeholder: "34" },
  { key: "seat", label: "Seat", placeholder: "41" },
  { key: "thigh", label: "Thigh", placeholder: "24" },
  { key: "inseam", label: "Inseam", placeholder: "31" },
  { key: "outseam", label: "Outseam", placeholder: "41" },
  { key: "shalwarLength", label: "Shalwar Length", placeholder: "39" },
] as const;

export type MeasurementFieldKey = (typeof MEASUREMENT_FIELDS)[number]["key"];

export type MeasurementProfile = Record<MeasurementFieldKey, string> & {
  notes: string;
};

export type TailoringSelections = {
  garmentType: string;
  color: string;
  pockets: string;
  collar: string;
  sleeves: string;
  buttons: string;
  appointmentDate: string;
  eventDate?: string;
};

const MEASUREMENT_PROFILE_KEY = "jt_measurement_profile_v1";

export function createEmptyMeasurementProfile(): MeasurementProfile {
  return {
    neck: "",
    chest: "",
    waist: "",
    hips: "",
    shoulder: "",
    sleeveLength: "",
    bicep: "",
    wrist: "",
    shirtLength: "",
    jacketLength: "",
    trouserWaist: "",
    seat: "",
    thigh: "",
    inseam: "",
    outseam: "",
    shalwarLength: "",
    notes: "",
  };
}

export function readStoredMeasurements(): MeasurementProfile | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(MEASUREMENT_PROFILE_KEY);
    return raw ? ({ ...createEmptyMeasurementProfile(), ...JSON.parse(raw) } as MeasurementProfile) : null;
  } catch {
    return null;
  }
}

export function writeStoredMeasurements(profile: MeasurementProfile) {
  if (typeof window === "undefined") return;
  localStorage.setItem(MEASUREMENT_PROFILE_KEY, JSON.stringify(profile));
}

export function measurementProfileHasValues(profile: MeasurementProfile | null | undefined) {
  if (!profile) return false;
  return [...MEASUREMENT_FIELDS.map((field) => field.key), "notes"].some((key) => profile[key as keyof MeasurementProfile].trim());
}

export function formatMeasurementSummary(profile: MeasurementProfile | null | undefined) {
  if (!measurementProfileHasValues(profile)) return "No saved measurements yet.";
  const highlights = [
    profile?.chest ? `Chest ${profile.chest}in` : null,
    profile?.waist ? `Waist ${profile.waist}in` : null,
    profile?.shoulder ? `Shoulder ${profile.shoulder}in` : null,
    profile?.inseam ? `Inseam ${profile.inseam}in` : null,
  ].filter(Boolean);
  return highlights.join(" / ");
}
