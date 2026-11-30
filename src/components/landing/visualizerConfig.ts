export interface CampaignTemplate {
  id: string;
  label: string;
  tag: string;
  headlineTop: string;
  headlineBottom: string;
  accent: string;
  bgImageSrc: string;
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
    accent: "#FF4D84",
    bgImageSrc: "/images/hero/kigali-skyline-aerial.webp?v=hd2",
    showQr: false,
  },
  {
    id: "growth-savings",
    label: "Financial & Growth",
    tag: "BANKING & FINTECH",
    headlineTop: "Tegura ejo heza",
    headlineBottom: "ryawe n'ubwizigame",
    accent: "#FF6B9D",
    bgImageSrc: "/images/sectors/sector-banking.webp?v=hd2",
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
    bgImageSrc: "/images/sectors/sector-telecoms.webp?v=hd2",
    showQr: false,
  },
  {
    id: "promo",
    label: "Retail Promotion",
    tag: "COMMUTER EXCLUSIVE",
    headlineTop: "SPECIAL OFFER",
    headlineBottom: "THIS WEEK ONLY",
    accent: "#F59E0B",
    bgImageSrc: "/images/sectors/sector-consumer.webp?v=hd2",
    showQr: false,
  },
  {
    id: "corporate",
    label: "Corporate Awareness",
    tag: "ENTERPRISE BRAND",
    headlineTop: "KIGALI'S TRUSTED",
    headlineBottom: "MARKET LEADER",
    accent: "#A78BFA",
    bgImageSrc: "/images/routes/dest-convention-area.webp?v=hd2",
    showQr: false,
  },
  {
    id: "app-qr",
    label: "App & QR Campaign",
    tag: "SCAN TO DOWNLOAD",
    headlineTop: "SCAN & CONNECT",
    headlineBottom: "ON EVERY JOURNEY",
    accent: "#34D399",
    bgImageSrc: "/images/routes/area-commercial-districts.webp?v=hd2",
    showQr: true,
    qrCaption: "Scan to download",
  },
];

export const ACCENT_SWATCHES = [
  "#FF4D84",
  "#38BDF8",
  "#F59E0B",
  "#34D399",
  "#A78BFA",
  "#FFFFFF",
];

/** Exact screen coordinates covering the 1248x1008 close-up Kigali bus monitor bezel */
export const BUS_PHOTO_DIMENSIONS = {
  width: 1248,
  height: 1008,
  screenCss: {
    left: "32.61%",
    top: "19.15%",
    width: "49.92%",
    height: "36.41%",
    clipPath: "polygon(0% 6.54%, 100% 0%, 100% 97.55%, 0% 100%)",
  },
  screenCanvas: {
    x: 407,
    y: 193,
    w: 623,
    h: 367,
  },
};

export function pickTemplateForObjective(objective: string): CampaignTemplate {
  const lower = objective.toLowerCase();
  if (lower.includes("launch")) return CAMPAIGN_TEMPLATES[2];
  if (lower.includes("sales") || lower.includes("promo")) return CAMPAIGN_TEMPLATES[3];
  if (lower.includes("app") || lower.includes("qr")) return CAMPAIGN_TEMPLATES[5];
  if (lower.includes("event") || lower.includes("civic")) return CAMPAIGN_TEMPLATES[4];
  return CAMPAIGN_TEMPLATES[0];
}
