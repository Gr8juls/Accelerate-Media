export interface MetricCard {
  label: string;
  value: string;
  change: string;
  timeframe: string;
  description: string;
}

export const AUDIENCE_OVERVIEW_METRICS: MetricCard[] = [
  {
    label: "Daily Verified Reach",
    value: "854,200",
    change: "+12.4%",
    timeframe: "vs prior quarter",
    description: "Unique commuter transit contacts recorded across active contracted fleets."
  },
  {
    label: "Monthly Gross Impressions",
    value: "25,620,000",
    change: "+18.1%",
    timeframe: "monthly average",
    description: "Total broadcast screen exposures delivered during verified journey operating hours."
  },
  {
    label: "Average Commute Dwell Time",
    value: "38.5 mins",
    change: "+3.2 mins",
    timeframe: "per journey",
    description: "Continuous passive exposure duration inside vehicle cabin without distraction."
  },
  {
    label: "Active Screen Fleet Uptime",
    value: "99.8%",
    change: "+0.3%",
    timeframe: "30-day SLA",
    description: "Cloud-monitored IoT screen operational uptime and hardware health."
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

export const COMMUTER_ENGAGEMENT_METRICS = [
  {
    title: "Screen Attention Rate",
    percentage: 84,
    benchmark: "vs 19% Mobile Social Ads",
    summary: "84% of seated passengers look at the digital screens for more than 5 consecutive minutes during their trip."
  },
  {
    title: "Unaided Brand Recall",
    percentage: 68,
    benchmark: "vs 23% Traditional Billboards",
    summary: "Passengers successfully recalled brand names showcased on screens 24 hours after transit completion."
  },
  {
    title: "Action Taking Propensity",
    percentage: 54,
    benchmark: "vs 12% Static Print",
    summary: "Commuters who visited a website, scanned a QR code, or purchased a product promoted on our screens."
  },
  {
    title: "Positive Commuter Sentiment",
    percentage: 91,
    benchmark: "Certified by Transit Survey",
    summary: "Passengers stated the digital screens made journeys significantly more enjoyable and informative."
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
