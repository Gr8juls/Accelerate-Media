/**
 * Audience metrics for Accelerate Media Rwanda.
 * All figures are PROJECTED ESTIMATES based on route capacity, seat occupancy models,
 * and general transit research. They are NOT independently audited measurements.
 * Figures are presented as planning benchmarks, not guarantees.
 */
export interface MetricCard {
  label: string;
  value: string;
  change: string;
  timeframe: string;
  description: string;
}

export const AUDIENCE_OVERVIEW_METRICS: MetricCard[] = [
  {
    label: "Est. Daily Audience Reach",
    value: "500K–850K",
    change: "Projected",
    timeframe: "based on fleet capacity",
    description: "Projected daily passenger contacts across active contracted fleets. Based on route operator capacity data — not independently audited."
  },
  {
    label: "Est. Monthly Screen Impressions",
    value: "15M–25M",
    change: "Projected",
    timeframe: "monthly estimate",
    description: "Projected broadcast screen exposures based on fleet size and operating schedules. Subject to route availability."
  },
  {
    label: "Avg. Intercity Commute Duration",
    value: "45–120 mins",
    change: "Route-dependent",
    timeframe: "per journey",
    description: "Typical journey time on contracted intercity express routes. Actual dwell time varies by route and traffic conditions."
  },
  {
    label: "Fleet Screen Uptime Target",
    value: "≥99% SLA",
    change: "Internal SLA",
    timeframe: "operational target",
    description: "Internal operational SLA target for screen availability. Not independently certified — based on IoT telemetry self-reporting."
  }
];

export const DEMOGRAPHICS_DATA = {
  ageDistribution: [
    { bracket: "18 – 24", percentage: 22, label: "Students & Early Career" },
    { bracket: "25 – 34", percentage: 44, label: "Core Working Professionals & Young Families" },
    { bracket: "35 – 49", percentage: 24, label: "Senior Executives & Business Owners" },
    { bracket: "50+", percentage: 10, label: "Established Merchants & Public Figures" }
  ],
  occupationSectors: [
    { sector: "Corporate & Financial Services", percentage: 31 },
    { sector: "Tech, Telecom & Digital", percentage: 23 },
    { sector: "Commerce, Trade & FMCG", percentage: 22 },
    { sector: "Government & Development Agencies", percentage: 14 },
    { sector: "Higher Education & Academia", percentage: 10 }
  ],
  monthlyHouseholdIncomeRwf: [
    { tier: "Above 1,500,000 RWF", percentage: 24, description: "Affluent Upper-Middle / Executive" },
    { tier: "800,000 – 1,500,000 RWF", percentage: 38, description: "Solid Middle Class / White Collar" },
    { tier: "350,000 – 800,000 RWF", percentage: 28, description: "Emerging Consumer / Retail" },
    { tier: "Under 350,000 RWF", percentage: 10, description: "Entry Level & Student" }
  ],
  deviceUsageAndFintech: [
    { metric: "Smartphone Penetration", rate: "93%" },
    { metric: "Active Mobile Money (MoMo / Airtel)", rate: "97%" },
    { metric: "Online Bank Account Ownership", rate: "76%" },
    { metric: "Direct QR Scanning Propensity", rate: "64%" }
  ]
};

export const PEAK_VIEWING_TIMES = [
  { hour: "06:00", passengersIndex: 65, category: "Early Commute" },
  { hour: "07:00", passengersIndex: 98, category: "Morning Peak Rush" },
  { hour: "08:00", passengersIndex: 100, category: "Morning Prime Executive" },
  { hour: "09:00", passengersIndex: 82, category: "Mid-Morning Business" },
  { hour: "11:00", passengersIndex: 58, category: "Inter-District Trade" },
  { hour: "13:00", passengersIndex: 64, category: "Midday Transit" },
  { hour: "15:00", passengersIndex: 72, category: "Afternoon Movement" },
  { hour: "17:00", passengersIndex: 96, category: "Evening Peak Transit" },
  { hour: "18:00", passengersIndex: 99, category: "Evening Prime Rush" },
  { hour: "19:00", passengersIndex: 88, category: "Late Evening Commute" },
  { hour: "21:00", passengersIndex: 45, category: "Night Route Transfer" }
];

/**
 * Engagement benchmarks sourced from global transit DOOH research
 * (Nielsen, OAAA, industry studies). These are REFERENCE BENCHMARKS,
 * not Accelerate Media-specific certified measurements.
 */
export const COMMUTER_ENGAGEMENT_METRICS = [
  {
    title: "In-Vehicle Screen Attention",
    percentage: 70,
    benchmark: "Industry benchmark (OAAA / Nielsen)",
    summary: "Global transit media research indicates captive commuters spend significantly more time viewing in-vehicle screens than outdoor formats. Actual rates vary by route."
  },
  {
    title: "Transit Ad Brand Recall",
    percentage: 48,
    benchmark: "vs ~18% roadside billboards (industry ref)",
    summary: "Industry studies show transit advertising achieves higher aided recall than static billboards. Accelerate Media does not currently publish campaign-specific recall data."
  },
  {
    title: "Captive Audience Advantage",
    percentage: 100,
    benchmark: "No skip / no ad-blocker environment",
    summary: "Unlike digital social platforms, in-bus screens cannot be blocked, muted, or scrolled past. Passengers are present for the full journey duration."
  },
  {
    title: "Smartphone Penetration (Rwanda)",
    percentage: 80,
    benchmark: "RURA / ITU Rwanda data (est.)",
    summary: "Rwanda ICT Authority estimates high smartphone adoption in urban and peri-urban areas, enabling QR code engagement from on-screen campaigns."
  }
];

export const ROUTE_PERFORMANCE_METRICS = [
  {
    route: "Kigali – Musanze",
    dailyPassengers: 72000,
    screensCount: 96,
    avgTransitMins: 110,
    peakOccupancyRate: "97%",
    dominantClass: "Tech, Tourism, Agribusiness"
  },
  {
    route: "Kigali – Rubavu",
    dailyPassengers: 64000,
    screensCount: 84,
    avgTransitMins: 190,
    peakOccupancyRate: "95%",
    dominantClass: "Cross-Border Trade & Retail"
  },
  {
    route: "Kigali – Muhanga",
    dailyPassengers: 88000,
    screensCount: 112,
    avgTransitMins: 55,
    peakOccupancyRate: "99%",
    dominantClass: "Commercial Traders & Finance"
  },
  {
    route: "Kigali – Huye",
    dailyPassengers: 58000,
    screensCount: 76,
    avgTransitMins: 160,
    peakOccupancyRate: "93%",
    dominantClass: "Academic, Civil Service, Banking"
  },
  {
    route: "Kigali – Kayonza",
    dailyPassengers: 71000,
    screensCount: 92,
    avgTransitMins: 85,
    peakOccupancyRate: "94%",
    dominantClass: "Regional Transit & Logistics"
  }
];
