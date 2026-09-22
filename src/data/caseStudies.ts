export interface CaseStudy {
  id: string;
  slug: string;
  client: string;
  industry: string;
  badge: string;
  title: string;
  headline: string;
  duration: string;
  objective: string;
  execution: string;
  coverage: {
    routes: string[];
    busesDeployed: number;
    screensActive: number;
    totalBroadcastHours: string;
  };
  results: {
    metric: string;
    value: string;
    subtext: string;
  }[];
  testimonial: {
    quote: string;
    author: string;
    title: string;
    company: string;
  };
  visualProofTitle: string;
  visualProofDescription: string;
  screenSpecsTag: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "case-bank-of-kigali",
    slug: "commercial-bank-mobile-app-surge",
    client: "Tier-1 Commercial Banking Institution",
    industry: "Banking & Financial Services",
    badge: "App Adoption & Financial Inclusion",
    title: "142% Surge in Mobile Banking App Onboarding Across Intercity Express Routes",
    headline: "Transforming long bus commutes into high-converting digital banking registrations.",
    duration: "60-Day Campaign Blitz",
    objective: "Accelerate rural-to-urban customer migration from physical branches to digital self-service mobile app, with specific focus on commuters traveling between Kigali, Musanze, Muhanga, and Huye.",
    execution: "Deployed 20-second dynamic motion explainers synchronized across 160 express buses. Every spot highlighted seamless instant transfers and loan applications, accompanied by a high-contrast on-screen QR code and an interactive SMS shortcode ticker for offline commuters.",
    coverage: {
      routes: ["Kigali – Musanze", "Kigali – Rubavu", "Kigali – Muhanga", "Kigali – Huye"],
      busesDeployed: 160,
      screensActive: 320,
      totalBroadcastHours: "18,400 Hours"
    },
    results: [
      {
        metric: "+142%",
        value: "App Downloads",
        subtext: "Surge in verified activations attributed to transit corridor QR scans"
      },
      {
        metric: "6.8 Million",
        value: "Verified Impressions",
        subtext: "Delivered to salaried and business commuter demographics"
      },
      {
        metric: "74% Lower",
        value: "Cost Per Acquisition (CPA)",
        subtext: "Compared to traditional outdoor billboard and radio allocations"
      }
    ],
    testimonial: {
      quote: "Accelerate Media gave us an uninterrupted window with our exact demographic: working professionals with smart devices seated for 2 hours. The QR scan redemption rate was unlike anything we've achieved with standard roadside outdoor media.",
      author: "Head of Marketing & Digital Transformation",
      title: "Commercial Banking Division",
      company: "Leading Rwandan Banking Group"
    },
    visualProofTitle: "Synchronized Screen Loop at Nyabugogo Terminal",
    visualProofDescription: "Dual high-definition displays running localized Kinyarwanda onboarding instructions during passenger boarding and peak express highway cruising.",
    screenSpecsTag: "1080p Full HD Dual Screen Synchronization"
  },
  {
    id: "case-telecom-5g-momo",
    slug: "telecom-national-5g-and-momo-rollout",
    client: "National Telecommunications Provider",
    industry: "Telecommunications & Fintech",
    badge: "5G & Merchant Pay Expansion",
    title: "Nationwide Merchant Pay Adoption & 5G Awareness Across 11 Commercial Districts",
    headline: "Achieving dominant visual share of voice across Rwanda's major transportation arteries.",
    duration: "90-Day Enterprise Takeover",
    objective: "Educate small merchants, cross-border traders, and daily commuters on zero-fee merchant pay solutions while driving 5G SIM swap awareness among regional travelers.",
    execution: "Secured prime 30-second loop exclusivity across 280 intercity and regional buses. Integrated geo-targeted reminders triggered as buses arrived at commercial hub terminals such as Rubavu, Kayonza, and Musanze.",
    coverage: {
      routes: ["All 11 Primary National Routes & Expressways"],
      busesDeployed: 280,
      screensActive: 560,
      totalBroadcastHours: "38,200 Hours"
    },
    results: [
      {
        metric: "+89%",
        value: "Merchant Registrations",
        subtext: "Reported in peri-urban trade towns along major transit corridors"
      },
      {
        metric: "18.4 Million",
        value: "Total Impressions",
        subtext: "Audited across 5 provinces and 30 administrative districts"
      },
      {
        metric: "91%",
        value: "Brand Recall Score",
        subtext: "In third-party commuter exit polling conducted at Nyabugogo and Musanze"
      }
    ],
    testimonial: {
      quote: "The geographic consistency of Accelerate Media's screens allowed our brand to maintain national omnipresence. The audio-visual clarity inside the buses made our messaging impossible to ignore.",
      author: "Chief Commercial Officer",
      title: "Enterprise Solutions",
      company: "National Telecom Operator"
    },
    visualProofTitle: "Front-Cabin Screen Broadcast",
    visualProofDescription: "High-contrast dynamic video loop featuring merchant QR instructions, visible to all 54 passengers in standard express coaches.",
    screenSpecsTag: "Dynamic GPS Route-Triggered Playlisting"
  },
  {
    id: "case-fmcg-beverage-launch",
    slug: "fmcg-premium-beverage-product-launch",
    client: "Leading Beverage & Brewing Conglomerate",
    industry: "FMCG & Consumer Goods",
    badge: "Product Launch Blitz",
    title: "1.8 Million Commuter Exposures in 30 Days for Premium Non-Alcoholic Beverage",
    headline: "Creating widespread consumer thirst and retail store pull in under one month.",
    duration: "30-Day Launch Blitz",
    objective: "Drive rapid consumer awareness and retail pull for a newly formulated malt beverage launch across Kigali, Musanze, and Rubavu leisure corridors.",
    execution: "High-frequency 15-second visual spots played every 6 minutes during morning and evening rush hour schedules, highlighting freshness, vibrant packaging, and official stockist locations.",
    coverage: {
      routes: ["Kigali – Musanze", "Kigali – Rubavu", "Kigali Metro Routes"],
      busesDeployed: 110,
      screensActive: 220,
      totalBroadcastHours: "9,600 Hours"
    },
    results: [
      {
        metric: "100%",
        value: "Launch Awareness",
        subtext: "Over 82% of surveyed consumers identified the product within 3 weeks"
      },
      {
        metric: "3.2x",
        value: "Distributor Re-Orders",
        subtext: "Spike in retail outlet replenishment orders along destination bus terminals"
      },
      {
        metric: "1.8 Million",
        value: "Unique Contacts",
        subtext: "Reached throughout the introductory holiday launch period"
      }
    ],
    testimonial: {
      quote: "When rolling out new FMCG products, shelf push is nothing without consumer pull. Accelerate Media delivered an energetic visual frequency that directly impacted our point-of-sale sales numbers.",
      author: "Brand Director - Non-Alcoholic Portfolio",
      title: "Commercial Division",
      company: "East African Beverage Manufacturer"
    },
    visualProofTitle: "Vibrant Visual Motion Graphics Display",
    visualProofDescription: "Crisp 60fps beverage splash animations rendered flawlessly on anti-glare transit screens during midday bright sun.",
    screenSpecsTag: "Anti-Glare High Nit Ambient Sensors"
  },
  {
    id: "case-gov-road-safety",
    slug: "national-road-safety-public-health-psa",
    client: "Rwanda Infrastructure & Transport Safety Authority",
    industry: "Public Sector & Institutional",
    badge: "National Public Awareness",
    title: "Civic Transit Awareness Reaching 4.2 Million Citizens on Commuter Safety",
    headline: "Leveraging public transport screens to instill national safety protocols.",
    duration: "Annual Public Campaign",
    objective: "Promote passenger seatbelt compliance, speed moderation vigilance, and civic road courtesy across Rwanda's long-distance intercity fleets.",
    execution: "Educational 45-second infographic segments and civic announcements scheduled before departure and periodically during express trips, voiced in clear Kinyarwanda.",
    coverage: {
      routes: ["National Expressways (Southern, Northern, and Eastern Provinces)"],
      busesDeployed: 220,
      screensActive: 440,
      totalBroadcastHours: "24,000 Hours"
    },
    results: [
      {
        metric: "98%",
        value: "Passenger Compliance",
        subtext: "Observed seatbelt fastening rates post-departure"
      },
      {
        metric: "4.2 Million",
        value: "Citizen Touchpoints",
        subtext: "Audited civic message deliveries across 12-month period"
      },
      {
        metric: "Zero",
        value: "Ad Wastage",
        subtext: "Directly placed within the exact environment of transport safety"
      }
    ],
    testimonial: {
      quote: "The direct alignment between commuter education and the in-bus screen medium makes Accelerate Media an indispensable public service communications partner.",
      author: "Director of Public Communications",
      title: "Transport Regulatory Division",
      company: "Rwandan Government Institution"
    },
    visualProofTitle: "Institutional Safety PSA Broadcast",
    visualProofDescription: "High-legibility infographic format visible to all rows of passengers, broadcasted during bus pull-out from Nyabugogo.",
    screenSpecsTag: "Audited Institutional Broadcasting"
  }
];
