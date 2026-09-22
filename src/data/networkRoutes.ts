/**
 * Network route data for Accelerate Media Rwanda.
 * All passenger, impression, and audience figures are PROJECTED ESTIMATES
 * based on route operator capacity data and are subject to change.
 * They do NOT represent independently audited or verified measurements.
 */
export interface RouteData {
  id: string;
  name: string;
  destination: string;
  corridor: string;
  distanceKm: number;
  durationMins: number;
  activeBuses: number;
  screensTotal: number;
  dailyAudience: number;
  monthlyImpressions: string;
  passengersDemographics: string;
  primeScreenResolution: string;
  keyStops: string[];
  status: 'ACTIVE' | 'HIGH_DEMAND' | 'EXPANDING';
  coordinates: { x: number; y: number }; // SVG map coordinates relative to Rwanda bounding box
}

export const RWANDA_HUB_KIGALI = {
  name: "Kigali (National Hub)",
  buses: 320,
  screens: 680,
  dailyAudience: 460000,
  monthlyImpressions: "13,800,000",
  coordinates: { x: 500, y: 440 },
};

export const RWANDA_ROUTES: RouteData[] = [
  {
    id: "route-musanze",
    name: "Kigali – Musanze Expressway",
    destination: "Musanze",
    corridor: "Northern Tourism & Business Corridor",
    distanceKm: 98,
    durationMins: 110,
    activeBuses: 48,
    screensTotal: 96,
    dailyAudience: 72000,
    monthlyImpressions: "2,160,000",
    passengersDemographics: "Corporate Executives, Tourists, Agribusiness Leaders, University Students",
    primeScreenResolution: "1080p Ultra-Bright Synchronized LCDs",
    keyStops: ["Nyabugogo Hub", "Rulindo Commercial Stop", "Musanze Central Terminal"],
    status: "HIGH_DEMAND",
    coordinates: { x: 380, y: 270 }
  },
  {
    id: "route-rubavu",
    name: "Kigali – Rubavu Trans-Border Link",
    destination: "Rubavu",
    corridor: "Western Cross-Border & Trade Corridor",
    distanceKm: 154,
    durationMins: 190,
    activeBuses: 42,
    screensTotal: 84,
    dailyAudience: 64000,
    monthlyImpressions: "1,920,000",
    passengersDemographics: "Regional Traders, Cross-Border Entrepreneurs, Hospitality Professionals",
    primeScreenResolution: "1080p Anti-Glare Transit Screens",
    keyStops: ["Kigali Nyabugogo", "Musanze Junction", "Rubavu Gisenyi Port & Border"],
    status: "ACTIVE",
    coordinates: { x: 230, y: 290 }
  },
  {
    id: "route-huye",
    name: "Kigali – Huye Academic & Heritage Route",
    destination: "Huye",
    corridor: "Southern Economic & Educational Spine",
    distanceKm: 132,
    durationMins: 160,
    activeBuses: 38,
    screensTotal: 76,
    dailyAudience: 58000,
    monthlyImpressions: "1,740,000",
    passengersDemographics: "University Researchers, Gov Delegates, Financial Sector Commuters",
    primeScreenResolution: "Dual HD Central Ceiling Monitors",
    keyStops: ["Kigali Terminal", "Muhanga Inter-District Stop", "Ruhango", "Huye University Hub"],
    status: "ACTIVE",
    coordinates: { x: 420, y: 650 }
  },
  {
    id: "route-muhanga",
    name: "Kigali – Muhanga Industrial Arterial",
    destination: "Muhanga",
    corridor: "Central Industrial & Mining Hub",
    distanceKm: 48,
    durationMins: 55,
    activeBuses: 56,
    screensTotal: 112,
    dailyAudience: 88000,
    monthlyImpressions: "2,640,000",
    passengersDemographics: "Industrial Workers, Wholesale Distributors, Tech Field Teams",
    primeScreenResolution: "1080p Synchronized Dual Display",
    keyStops: ["Nyabugogo", "Kamonyi Trading Center", "Muhanga Downtown Terminal"],
    status: "HIGH_DEMAND",
    coordinates: { x: 410, y: 490 }
  },
  {
    id: "route-karongi",
    name: "Kigali – Karongi Lakeside Transit",
    destination: "Karongi",
    corridor: "Western Green Economy & Eco-Corridor",
    distanceKm: 128,
    durationMins: 175,
    activeBuses: 26,
    screensTotal: 52,
    dailyAudience: 36000,
    monthlyImpressions: "1,080,000",
    passengersDemographics: "Coffee Sector Managers, NGO Directors, Eco-Tourism Travelers",
    primeScreenResolution: "Full HD Low-Vibration Commercial Displays",
    keyStops: ["Kigali", "Muhanga", "Karongi Lake Kivu Waterfront"],
    status: "ACTIVE",
    coordinates: { x: 280, y: 490 }
  },
  {
    id: "route-ngoma",
    name: "Kigali – Ngoma Eastern Commercial Trunk",
    destination: "Ngoma",
    corridor: "Eastern Agricultural & Trade Highway",
    distanceKm: 105,
    durationMins: 130,
    activeBuses: 32,
    screensTotal: 64,
    dailyAudience: 44000,
    monthlyImpressions: "1,320,000",
    passengersDemographics: "Agricultural Traders, Microfinance Teams, Civil Servants",
    primeScreenResolution: "Wide-Angle High Nit Commercial Screens",
    keyStops: ["Rwamagana Express", "Kayonza Junction", "Kibungo Central Market"],
    status: "ACTIVE",
    coordinates: { x: 670, y: 580 }
  },
  {
    id: "route-nyamagabe",
    name: "Kigali – Nyamagabe Tea & Eco Trunk",
    destination: "Nyamagabe",
    corridor: "Southern Highland Forestry & Commerce",
    distanceKm: 152,
    durationMins: 185,
    activeBuses: 24,
    screensTotal: 48,
    dailyAudience: 32000,
    monthlyImpressions: "960,000",
    passengersDemographics: "Commodities Exporters, Tea Factory Staff, Community Leaders",
    primeScreenResolution: "Dual HD Central Ceiling Monitors",
    keyStops: ["Kigali Hub", "Huye South Hub", "Nyamagabe Commercial Center"],
    status: "ACTIVE",
    coordinates: { x: 340, y: 640 }
  },
  {
    id: "route-rulindo",
    name: "Kigali – Rulindo Metro Belt",
    destination: "Rulindo",
    corridor: "Northern Mining & Peri-Urban Zone",
    distanceKm: 35,
    durationMins: 45,
    activeBuses: 44,
    screensTotal: 88,
    dailyAudience: 68000,
    monthlyImpressions: "2,040,000",
    passengersDemographics: "Daily Commuting Professionals, Contractors, SME Entrepreneurs",
    primeScreenResolution: "High-Brightness 1080p Screens",
    keyStops: ["Kigali Gatsata", "Kinihira Terminal", "Tare Commercial Center"],
    status: "HIGH_DEMAND",
    coordinates: { x: 470, y: 350 }
  },
  {
    id: "route-kayonza",
    name: "Kigali – Kayonza Regional Crossroad",
    destination: "Kayonza",
    corridor: "Eastern Transit Hub & Tanzania Link",
    distanceKm: 76,
    durationMins: 85,
    activeBuses: 46,
    screensTotal: 92,
    dailyAudience: 71000,
    monthlyImpressions: "2,130,000",
    passengersDemographics: "Logistics Managers, Cross-Border Freight Agents, Cattle Traders",
    primeScreenResolution: "Dual 1080p Anti-Glare Transit Displays",
    keyStops: ["Kabuga Gateway", "Rwamagana Business Hub", "Kayonza Roundabout"],
    status: "HIGH_DEMAND",
    coordinates: { x: 640, y: 440 }
  },
  {
    id: "route-nyabihu",
    name: "Kigali – Nyabihu Highland Connector",
    destination: "Nyabihu",
    corridor: "Northern Volcanic High-Density Corridor",
    distanceKm: 125,
    durationMins: 145,
    activeBuses: 28,
    screensTotal: 56,
    dailyAudience: 38000,
    monthlyImpressions: "1,140,000",
    passengersDemographics: "Dairy Cooperative Directors, FMCG Sales Agents, Mountain Guides",
    primeScreenResolution: "Vibration-Dampened Full HD Displays",
    keyStops: ["Musanze Interchange", "Mukamira Junction", "Nyabihu District Center"],
    status: "ACTIVE",
    coordinates: { x: 310, y: 280 }
  }
];

export const NETWORK_TOTALS = {
  totalBuses: 520,
  totalScreens: 1040,
  /** Projected based on fleet capacity — not independently audited */
  dailyEstimatedAudience: "Est. 500,000–850,000",
  /** Projected gross impressions — subject to fleet size and route frequency */
  monthlyEstimatedImpressions: "Est. 15M–25M+",
  coverageProvinces: 5,
  districtsConnected: 30,
  /** Internal fleet SLA target — not third-party certified */
  networkUptimeSLA: "99% Target"
};
