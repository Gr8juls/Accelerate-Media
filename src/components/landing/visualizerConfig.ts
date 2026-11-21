export interface CampaignTemplate {
  id: string;
  label: string;
  tag: string;
  headlineTop: string;
  headlineBottom: string;
  accent: string;
  showSkyline?: boolean;
  showQr?: boolean;
  qrCaption?: string;
  showGrowthChart?: boolean;
}

export interface VisualizerLead {
  firstName: string;
  lastName: string;
  companyName: string;
  email: string;
  dialCode: string;
  whatsapp: string;
  objective: string;
}

export type VisualizerTab = "upload" | "templates" | "refine" | "video";

export type MediaFitMode = "cover" | "contain";

export const DIAL_CODES = [
  { code: "+250", label: "RW +250", flag: "🇷🇼" },
  { code: "+254", label: "KE +254", flag: "🇰🇪" },
  { code: "+256", label: "UG +256", flag: "🇺🇬" },
  { code: "+255", label: "TZ +255", flag: "🇹🇿" },
  { code: "+257", label: "BI +257", flag: "🇧🇮" },
  { code: "+243", label: "CD +243", flag: "🇨🇩" },
  { code: "+27", label: "ZA +27", flag: "🇿🇦" },
  { code: "+44", label: "UK +44", flag: "🇬🇧" },
  { code: "+1", label: "US +1", flag: "🇺🇸" },
];

export const CAMPAIGN_OBJECTIVES = [
  "Brand Awareness",
  "Product Launch",
  "Sales & Promotions",
  "App Downloads & QR Engagement",
  "Event Promotion",
  "Public / Civic Awareness",
];

export const CAMPAIGN_TEMPLATES: CampaignTemplate[] = [
  {
    id: "kigali-skyline",
    label: "Kigali Skyline",
    tag: "SIGNATURE TRANSIT",
    headlineTop: "",
    headlineBottom: "",
    accent: "#E60050",
    showSkyline: true,
    showQr: false,
  },
  {
    id: "growth-savings",
    label: "Financial & Growth",
    tag: "BANKING & FINTECH",
    headlineTop: "Tegura ejo heza",
    headlineBottom: "ryawe n'ubwizigame",
    accent: "#E60050",
    showSkyline: false,
    showQr: false,
    showGrowthChart: true,
  },
  {
    id: "launch",
    label: "Product Launch",
    tag: "NEW IN KIGALI",
    headlineTop: "LAUNCHING ACROSS",
    headlineBottom: "KIGALI",
    accent: "#38BDF8",
    showSkyline: true,
    showQr: false,
  },
  {
    id: "promo",
    label: "Retail Promotion",
    tag: "COMMUTER EXCLUSIVE",
    headlineTop: "SPECIAL OFFER",
    headlineBottom: "THIS WEEK ONLY",
    accent: "#F59E0B",
    showSkyline: false,
    showQr: false,
  },
  {
    id: "corporate",
    label: "Corporate Awareness",
    tag: "ENTERPRISE BRAND",
    headlineTop: "KIGALI'S TRUSTED",
    headlineBottom: "MARKET LEADER",
    accent: "#A78BFA",
    showSkyline: true,
    showQr: false,
  },
];

export const ACCENT_SWATCHES = [
  "#E60050",
  "#38BDF8",
  "#F59E0B",
  "#10B981",
  "#A78BFA",
  "#FFFFFF",
];

/** Exact screen coordinates on the 1200x896 cleaned Kigali bus photo */
export const BUS_PHOTO_DIMENSIONS = {
  width: 1200,
  height: 896,
  // 1px outward bleed avoids any hairline seam against the dark monitor bezel
  screenCss: {
    left: "33.25%",
    top: "6.47%",
    width: "32.58%",
    height: "23.77%",
  },
  screenCanvas: {
    x: 399,
    y: 58,
    w: 391,
    h: 213,
  },
};

export function pickTemplateForObjective(objective: string): CampaignTemplate {
  const lower = objective.toLowerCase();
  if (lower.includes("launch")) return CAMPAIGN_TEMPLATES[2];
  if (lower.includes("sales") || lower.includes("promo")) return CAMPAIGN_TEMPLATES[3];
  if (lower.includes("app") || lower.includes("qr")) return CAMPAIGN_TEMPLATES[0];
  if (lower.includes("event") || lower.includes("civic")) return CAMPAIGN_TEMPLATES[4];
  return CAMPAIGN_TEMPLATES[0];
}
