export interface AdvertisingSolution {
  id: string;
  category: string;
  code: string;
  headline: string;
  tagline: string;
  description: string;
  keyBenefits: string[];
  audienceReach: string;
  recommendedFor: string[];
  specs: {
    resolution: string;
    loopFrequency: string;
    slotDuration: string;
    audioSupport: string;
  };
  availablePackages: {
    name: string;
    tier: string;
    busesCount: string;
    dailyLoopsPerBus: string;
    monthlyImpressions: string;
    priceGuideRwf: string;
    features: string[];
    isPopular?: boolean;
  }[];
}

export const ADVERTISING_SOLUTIONS: AdvertisingSolution[] = [
  {
    id: "in-bus-digital",
    category: "In-Bus Digital Advertising",
    code: "SOLUTION-01",
    headline: "Captive Commuter Screen Dominance",
    tagline: "High-impact visual slots positioned directly in the commuter's forward sightline.",
    description: "Accelerate Media places your high-definition brand messages on front-facing and central transit screens across Rwanda's major intercity and urban bus fleets. With passengers seated for 45 to 190 minutes per journey with zero distraction, ad viewing is organic, inescapable, and delivers industry-leading retention rates.",
    keyBenefits: [
      "100% captive audience with zero ad-blockers or skip buttons",
      "Average commuter gaze dwell time exceeds 38 continuous minutes",
      "GPS-triggered dynamic playlisting synchronized across fleets",
      "Digital audit logs confirming exact broadcast time, bus plate, and route"
    ],
    audienceReach: "850,000+ daily commuter impressions across 11 key commercial districts",
    recommendedFor: ["Commercial Banks", "Fintech & Mobile Wallets", "FMCG Staples", "Telecom Providers"],
    specs: {
      resolution: "1920x1080 (16:9 Full HD)",
      loopFrequency: "Every 6 - 8 Minutes",
      slotDuration: "15 or 30 Seconds",
      audioSupport: "Crisp Stereo Synchronized Audio (Optional)"
    },
    availablePackages: [
      {
        name: "Metro Growth Loop",
        tier: "Standard",
        busesCount: "80 Express Buses",
        dailyLoopsPerBus: "90 Playbacks / Bus / Day",
        monthlyImpressions: "3,800,000 Impressions",
        priceGuideRwf: "3,500,000 RWF / month",
        features: [
          "Kigali Urban + Muhanga corridor",
          "15-second visual placement",
          "Weekly broadcast verification reports",
          "Creative swap every 14 days"
        ]
      },
      {
        name: "National Network Prime",
        tier: "Executive",
        isPopular: true,
        busesCount: "250 Intercity Buses",
        dailyLoopsPerBus: "120 Playbacks / Bus / Day",
        monthlyImpressions: "12,500,000 Impressions",
        priceGuideRwf: "8,900,000 RWF / month",
        features: [
          "Full 11-District National Coverage",
          "30-second prime video/motion spot",
          "Audio-sync during high-attention stops",
          "Daily telemetry audit access & live portal",
          "Mid-campaign creative optimization"
        ]
      },
      {
        name: "Full Fleet Exclusive Takeover",
        tier: "Enterprise",
        busesCount: "500+ Buses (Entire Network)",
        dailyLoopsPerBus: "180 Playbacks / Bus / Day",
        monthlyImpressions: "25,000,000+ Impressions",
        priceGuideRwf: "Custom Enterprise Retainer",
        features: [
          "Category exclusivity across all routes",
          "Co-branded infotainment ticker banner",
          "Dedicated brand integration screen time",
          "Quarterly brand recall measurement study"
        ]
      }
    ]
  },
  {
    id: "video-campaigns",
    category: "Video Campaigns",
    code: "SOLUTION-02",
    headline: "Cinematic Motion Storytelling in Transit",
    tagline: "Broadcast-quality commercials delivered in an intimate, high-receptivity commuter environment.",
    description: "Move beyond static billboards. In-bus digital video allows corporate brands to tell rich, emotional, and informative stories that resonate with commuters during long intercity transits between Kigali, Rubavu, Musanze, Huye, and beyond.",
    keyBenefits: [
      "Superior video completion rates (over 94% vs. 18% on digital social channels)",
      "High emotional resonance and brand memorability",
      "Full stereo sound support during boarding and inter-terminal transitions",
      "Format support for Kinyarwanda, French, and English multi-language spots"
    ],
    audienceReach: "650,000+ video views daily with verified physical commuter presence",
    recommendedFor: ["Beverage & Brewing Brands", "Consumer Tech", "Automotive & Insurance", "Airlines"],
    specs: {
      resolution: "1080p MP4 / H.264 (60fps)",
      loopFrequency: "Every 10 Minutes",
      slotDuration: "30 or 60 Seconds",
      audioSupport: "Dedicated transit audio routing"
    },
    availablePackages: [
      {
        name: "30s Prime Storyteller",
        tier: "Standard Video",
        busesCount: "120 Key Route Buses",
        dailyLoopsPerBus: "80 Playbacks / Bus",
        monthlyImpressions: "5,700,000 Impressions",
        priceGuideRwf: "4,800,000 RWF / month",
        features: [
          "Kigali, Musanze & Rubavu routes",
          "Professional audio mastering check",
          "Time-slotted morning & evening commute focus"
        ]
      },
      {
        name: "60s Brand Feature",
        tier: "Premium Feature",
        isPopular: true,
        busesCount: "200 Key Route Buses",
        dailyLoopsPerBus: "100 Playbacks / Bus",
        monthlyImpressions: "10,200,000 Impressions",
        priceGuideRwf: "9,500,000 RWF / month",
        features: [
          "Full national express corridor coverage",
          "Includes 10s teaser loop on alternative intervals",
          "Certified third-party viewership certificate"
        ]
      }
    ]
  },
  {
    id: "brand-awareness-campaigns",
    category: "Brand Awareness Campaigns",
    code: "SOLUTION-03",
    headline: "Top-of-Mind Dominance Across Rwanda",
    tagline: "Establish undeniable brand authority with high-repetition visibility.",
    description: "Designed for corporate giants and financial institutions needing continuous, unshakeable market presence. Keep your institutional brand, trust credentials, and value propositions visible every single day across all demographic cross-sections.",
    keyBenefits: [
      "Continuous market presence without ad fatigue",
      "Deep institutional trust-building through repeat exposure",
      "High geographic penetration from urban professionals to district market leaders",
      "Cross-demographic impact: youth, business owners, senior civil servants"
    ],
    audienceReach: "25,000,000+ cumulative monthly impressions across all 5 Rwandan provinces",
    recommendedFor: ["Major Tier-1 Commercial Banks", "Government Ministries", "Insurance Companies", "Universities"],
    specs: {
      resolution: "1920x1080 Digital Loop",
      loopFrequency: "Continuous Rotation",
      slotDuration: "15s & 30s Alternating",
      audioSupport: "Selective audio accents"
    },
    availablePackages: [
      {
        name: "Quarterly Enterprise Horizon",
        tier: "Quarterly Retainer",
        isPopular: true,
        busesCount: "350 Long-Haul & Urban Buses",
        dailyLoopsPerBus: "110 Loops / Day",
        monthlyImpressions: "18,000,000 Impressions",
        priceGuideRwf: "22,500,000 RWF / quarter",
        features: [
          "Continuous 90-day brand presence",
          "Complimentary monthly creative rotation",
          "Quarterly executive performance brief & analytics deck"
        ]
      }
    ]
  },
  {
    id: "product-launch-campaigns",
    category: "Product Launch Campaigns",
    code: "SOLUTION-04",
    headline: "Explosive New Product Market Entry",
    tagline: "Saturate the market in 14 to 30 days with unmissable digital transit frequency.",
    description: "When launching a new beverage, a revised telecom data bundle, an electric vehicle service, or a digital banking feature, speed and saturation matter. Our Product Launch Blitz mobilizes peak screen frequency to make your product the talk of every commute.",
    keyBenefits: [
      "Maximum frequency burst during critical launch window (days 1 to 30)",
      "High conversion QR-code integrations for instant mobile app downloads or signups",
      "Geo-targeted route alignment for phased geographical rollouts",
      "Surge in retail activation and retailer shelf pull"
    ],
    audienceReach: "Up to 1.2M unique commuter engagements in a 30-day window",
    recommendedFor: ["FMCG Product Rollouts", "Mobile Apps & Wallets", "Electronics & Devices", "New Airlines"],
    specs: {
      resolution: "1920x1080 High Contrast HD",
      loopFrequency: "Every 4 Minutes (Maximum Blitz Frequency)",
      slotDuration: "20s Blitz Spot",
      audioSupport: "Dynamic sound cues"
    },
    availablePackages: [
      {
        name: "30-Day Launch Dominator",
        tier: "High-Frequency Blitz",
        isPopular: true,
        busesCount: "300 High-Capacity Buses",
        dailyLoopsPerBus: "150 Playbacks / Bus",
        monthlyImpressions: "15,000,000 Impressions",
        priceGuideRwf: "11,800,000 RWF / 30 days",
        features: [
          "Interactive on-screen dynamic QR code tracking",
          "Route weighting to your key distribution cities",
          "Weekly performance dashboard and scan tracking"
        ]
      }
    ]
  },
  {
    id: "event-promotions",
    category: "Event Promotions",
    code: "SOLUTION-05",
    headline: "Drive Sold-Out Conferences & Festivals",
    tagline: "Time-critical promotional surges leading up to major national and international gatherings.",
    description: "From international trade summits in Kigali to regional cultural festivals in Rubavu and sports spectacles in Huye, mobilize transit crowds with count-down timers, artist line-ups, ticket links, and corporate invitation loops.",
    keyBenefits: [
      "Real-time countdown overlays ('Only 3 Days Left')",
      "High concentration of ticket-buying mobile phone users with active Mobile Money accounts",
      "Immediate ticket booking via on-screen QR codes",
      "Agile 7-day or 14-day rapid deployment cycles"
    ],
    audienceReach: "350,000 to 1,000,000 targeted exposures during the event lead-up",
    recommendedFor: ["International Summits & Expos (KICC / Kigali Arena)", "Sports Leagues", "Music Festivals", "Trade Fairs"],
    specs: {
      resolution: "1920x1080 Dynamic Artwork",
      loopFrequency: "Every 6 Minutes",
      slotDuration: "15 Seconds",
      audioSupport: "Full music track support"
    },
    availablePackages: [
      {
        name: "14-Day Sprint Countdown",
        tier: "Rapid Event Blitz",
        busesCount: "150 Buses",
        dailyLoopsPerBus: "120 Loops / Bus",
        monthlyImpressions: "3,500,000 Impressions",
        priceGuideRwf: "3,200,000 RWF / 14 days",
        features: [
          "Dynamic date countdown update at Day 7 and Day 3",
          "Direct ticketing portal QR tracking",
          "Post-event proof of broadcast certification"
        ]
      }
    ]
  },
  {
    id: "public-awareness-campaigns",
    category: "Public Awareness Campaigns",
    code: "SOLUTION-06",
    headline: "National Public Service & Civic Impact",
    tagline: "Deliver vital public health, safety, and civic messages to citizens across every province.",
    description: "Public institutions, healthcare agencies, road safety authorities, and NGOs require trustworthy, non-intrusive channels that reach the entire Rwandan populace with clarity and dignity. Accelerate Media provides audited transit broadcasting for national interest campaigns.",
    keyBenefits: [
      "National civic reach spanning all socioeconomic groups",
      "Bilingual and multilingual messaging capabilities (Kinyarwanda, English, French)",
      "Educational format allowances with extended infographic explainers",
      "Special discounted institutional rates for verified public interest initiatives"
    ],
    audienceReach: "Up to 850,000 daily citizens across rural, peri-urban, and metropolitan transit arteries",
    recommendedFor: ["Ministry of Health (RBC)", "Rwanda National Police (Road Safety)", "RRA (Taxpayer Education)", "UN Agencies & NGOs"],
    specs: {
      resolution: "1920x1080 Clear Typography",
      loopFrequency: "Every 8 Minutes",
      slotDuration: "30 or 45 Seconds",
      audioSupport: "Clear voiceover narration"
    },
    availablePackages: [
      {
        name: "National Civic Action",
        tier: "Institutional Public Service",
        isPopular: true,
        busesCount: "400 Buses Nationwide",
        dailyLoopsPerBus: "100 Broadcasts / Bus",
        monthlyImpressions: "20,000,000 Impressions",
        priceGuideRwf: "Subsidized Public Sector Rate",
        features: [
          "All 11 transit corridors covered",
          "Infographic explainers and emergency bulletin capabilities",
          "Formal compliance & reach audit for donor / parliamentary reporting"
        ]
      }
    ]
  }
];
