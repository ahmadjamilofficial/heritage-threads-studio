export const SIZE_GUIDE_ORDER = [
  "Shalwar Kameez",
  "Formal Suits",
  "Dress Shirts",
  "Sherwani",
  "Pants",
  "Waistcoats",
] as const;

export type SizeGuideCategory = (typeof SIZE_GUIDE_ORDER)[number];

export type SizeGuideChart = {
  tip: string;
  rows: Array<[string, string, string, string, string]>;
};

export const SIZE_GUIDE_INTRO = {
  title: "How to Find Your Perfect Fit",
  copy: "All measurements below are finished garment measurements in inches. When between sizes, always size up. If you need help, WhatsApp us or email us and we will help you find your fit.",
  steps: [
    "Collar: wrap a tape around the base of your neck, just below the Adam's apple. Keep one finger's gap for ease.",
    "Chest: measure across the fullest part of your chest, with the tape parallel to the ground and under both arms.",
    "Waist: for kameez, measure at the narrowest point above the hips. For shalwar or pants, measure where you tie the cord.",
    "Shoulder: measure from one shoulder tip straight across the back to the other shoulder tip.",
    "Sleeve: measure from the outside shoulder tip down to the wrist over the elbow.",
    "Length: for kameez or sherwani, measure from the shoulder seam straight down to where you want the hem.",
  ],
};

export const SIZE_GUIDE_CHARTS: Record<SizeGuideCategory, SizeGuideChart> = {
  "Shalwar Kameez": {
    tip: "Measure chest at fullest point. Shalwar waist is where you tie the cord. Front length from shoulder seam to hem.",
    rows: [
      ["Collar (in)", "14.5", "15.5", "16", "16.5"],
      ["Shoulder (in)", "17", "17.75", "19", "19.75"],
      ["Chest (in)", "41", "42", "45.5", "48.5"],
      ["Waist (in)", "39.5", "41.5", "44.5", "47"],
      ["Front Length (in)", "41", "41.5", "43", "43.5"],
      ["Sleeve Length (in)", "24", "25", "25.5", "26.25"],
      ["Arm Hole (in)", "9.5", "9.5", "10.5", "11.25"],
      ["Bottom Hem (in)", "43", "45", "48", "50.5"],
      ["Shalwar Waist (in)", "38", "40", "42", "44"],
      ["Shalwar Length (in)", "40", "41", "43", "44"],
    ],
  },
  "Formal Suits": {
    tip: "Chest is the primary sizing measurement. Sleeve from armhole seam to cuff. Trouser waist at natural relaxed waist.",
    rows: [
      ["Collar / Neck (in)", "15", "15.5", "16.5", "17.5"],
      ["Shoulder (in)", "17.5", "18", "19", "20"],
      ["Chest (in)", "38", "40", "44", "48"],
      ["Waist (in)", "34", "36", "38", "42"],
      ["Jacket Length (in)", "29", "30", "31", "32"],
      ["Sleeve Length (in)", "24", "24.5", "25.5", "26"],
      ["Trouser Waist (in)", "32", "34", "36", "40"],
      ["Trouser Length (in)", "42", "42.5", "43", "44"],
      ["Trouser Bottom (in)", "17", "17.5", "18", "18.5"],
    ],
  },
  "Dress Shirts": {
    tip: "Collar is the most critical measure at the base of the neck with 0.5in ease. Sleeve from shoulder point to wrist.",
    rows: [
      ["Collar (in)", "15", "15.5", "16.5", "17.5"],
      ["Shoulder (in)", "17", "17.5", "18.5", "19.5"],
      ["Chest (in)", "39", "41", "43", "46"],
      ["Waist (in)", "37", "39", "41", "44"],
      ["Shirt Length (in)", "30", "31", "32", "33"],
      ["Sleeve Length (in)", "24", "24.5", "25", "25.5"],
      ["Arm Hole (in)", "9", "9.5", "10", "10.5"],
    ],
  },
  Sherwani: {
    tip: "Length measured from shoulder top to ankle. Cross back across shoulder blades.",
    rows: [
      ["Collar (in)", "16", "16.5", "17", "17.5"],
      ["Shoulder (in)", "19", "20", "21", "22"],
      ["Cross Back (in)", "16.5", "17", "17.5", "18"],
      ["Chest (in)", "42", "44", "46", "48"],
      ["Waist (in)", "38", "40", "42", "44"],
      ["Length (in)", "45", "46", "47", "47"],
      ["Sleeve Length (in)", "24.5", "25", "25.5", "26"],
      ["Sleeve Round (in)", "5.75", "6", "6.25", "6.5"],
    ],
  },
  Pants: {
    tip: "Waist at natural waistline standing relaxed. Inseam from crotch to ankle.",
    rows: [
      ["Waist (in)", "32", "34", "36", "40"],
      ["Hip (in)", "40", "42", "44", "46"],
      ["Inseam (in)", "30", "30.5", "31", "31.5"],
      ["Total Length (in)", "41", "41.5", "42", "42.5"],
      ["Rise (in)", "10.5", "11", "11.5", "12"],
      ["Thigh (in)", "23", "24", "25", "26"],
      ["Knee (in)", "18", "18.5", "19", "19.5"],
      ["Bottom Opening (in)", "17", "17.5", "18", "18.5"],
    ],
  },
  Waistcoats: {
    tip: "Chest measured over shirt at fullest point. Length from shoulder to bottom hem.",
    rows: [
      ["Chest (in)", "38", "40", "44", "46"],
      ["Shoulder (in)", "16.5", "17", "18", "19"],
      ["Length (in)", "24", "25", "26", "27"],
      ["Waist (in)", "35", "37", "39", "43"],
      ["Arm Hole (in)", "9", "9.5", "10", "10.5"],
      ["Bottom Hem (in)", "38", "40", "44", "46"],
    ],
  },
};

export const SIZE_GUIDE_NOTE = "All measurements are finished garment measurements in inches. Size up if between sizes.";

export const BULK_UPLOAD_CATEGORY_OPTIONS: Array<{ label: SizeGuideCategory; slug: string }> = [
  { label: "Shalwar Kameez", slug: "shalwar-kameez" },
  { label: "Formal Suits", slug: "suits" },
  { label: "Dress Shirts", slug: "dress-shirts" },
  { label: "Sherwani", slug: "sherwanis" },
  { label: "Pants", slug: "dress-pants" },
  { label: "Waistcoats", slug: "waistcoats" },
];

export function resolveSizeGuideCategory(category?: string | null): SizeGuideCategory {
  const normalized = category?.trim().toLowerCase() ?? "";

  switch (normalized) {
    case "shalwar-kameez":
    case "shalwar kameez":
      return "Shalwar Kameez";
    case "suits":
    case "formal suits":
    case "formal suit":
      return "Formal Suits";
    case "dress-shirts":
    case "dress shirts":
    case "shirts":
      return "Dress Shirts";
    case "sherwanis":
    case "sherwani":
      return "Sherwani";
    case "dress-pants":
    case "pants":
      return "Pants";
    case "waistcoat":
    case "waistcoats":
      return "Waistcoats";
    default:
      return "Shalwar Kameez";
  }
}

export function resolveCategorySlug(category: SizeGuideCategory) {
  return BULK_UPLOAD_CATEGORY_OPTIONS.find((item) => item.label === category)?.slug ?? "shalwar-kameez";
}
