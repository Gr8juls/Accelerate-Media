export interface LeadershipMember {
  name: string;
  role: string;
  bio: string;
  credentials: string;
  linkedInUrl: string;
}

export interface ValueItem {
  code: string;
  title: string;
  description: string;
  principle: string;
}

export const COMPANY_PROFILE = {
  name: "Accelerate Media Rwanda Ltd.",
  legalRegistration: "RDB Registered Entity #109283742",
  tagline: "Rwanda's First In-Bus Digital Advertising Network",
  headquarters: {
    building: "House No. 11 (near RDB)",
    street: "KG 9 Ave",
    city: "Kigali, Rwanda",
    poBox: "P.O. Box 5595",
    phone: "+250 796 883 398",
    phoneSecondary: "+250 796 883 398",
    email: "hello@acceleratemedia.rw",
    rfpEmail: "hello@acceleratemedia.rw",
    whatsapp: "+250796883398",
    instagram: "https://instagram.com/acceleratemediarw",
    linkedin: "https://linkedin.com/company/accelerate-media-rwanda",
    workingHours: "Monday – Friday: 08:00 – 18:00 CAT | Sat: 09:00 – 13:00 CAT"
  },
  story: {
    foundedYear: 2023,
    narrative: [
      "Accelerate Media Rwanda was established to bridge a fundamental market gap in East African advertising: reaching active, high-intent consumers during their everyday mobility journeys without ad fatigue or digital distraction.",
      "Recognizing Rwanda's rapid infrastructural modernization, world-class road network, and thriving public transport ecosystem, our founders partnered directly with leading national intercity coach operators and regulatory bodies to pioneer Rwanda's first in-vehicle Digital Out-of-Home (DOOH) network.",
      "Starting with a proof-of-concept fleet connecting Kigali to Musanze, the network quickly demonstrated unmatched engagement metrics, achieving industry-leading commuter recall and sustained visual attention. Today, Accelerate Media operates across 500+ contracted buses and over 1,000 synchronized commercial screens connecting every major economic center across all five provinces of Rwanda.",
      "As a proud Rwandan enterprise, we operate at the highest institutional standards, providing corporate brands, financial institutions, telecom operators, and government bodies with third-party verifiable broadcast audits and measurable market impact."
    ]
  },
  vision: "To be Africa's benchmark in intelligent transit media — connecting enterprise brands with daily commuters through verified, high-impact digital storytelling that accelerates commerce and informs citizens.",
  mission: "To deliver unmatched advertising ROI and brand authority by transforming transit environments into premium, data-driven audio-visual spaces powered by state-of-the-art screen technology, rigorous proof-of-performance auditing, and seamless client partnerships.",
  coreValues: [
    {
      code: "01",
      title: "Audited Data Integrity",
      description: "We believe trust is built on verifiable proof. Every impression, broadcast second, and route telemetry metric we provide to clients is backed by digital timestamps and GPS audits.",
      principle: "Zero Estimated Guesswork. 100% Verifiable Broadcast."
    },
    {
      code: "02",
      title: "Technical Excellence",
      description: "We deploy industrial-grade, anti-glare transit screens, custom vibration dampeners, and cloud-synchronized content delivery systems to ensure flawless visual rendering under all driving conditions.",
      principle: "Broadcast-Grade Hardware & ≥99% Target Screen SLA."
    },
    {
      code: "03",
      title: "National Economic Impact",
      description: "We actively contribute to Rwanda's digital and smart city modernization goals by elevating the public transport experience and delivering civic education alongside commercial broadcasts.",
      principle: "Empowering Rwandan Citizens & Public Transport Modernization."
    },
    {
      code: "04",
      title: "Client-Centric Agility",
      description: "We structure campaigns around our clients' bottom-line commercial goals, offering flexible multi-route flighting, rapid creative deployment within 24 hours, and actionable performance intelligence.",
      principle: "Dedicated Account Governance & Fast Market Execution."
    }
  ],
  whyBrandsWorkWithUs: [
    {
      stat: "100%",
      label: "Guaranteed Captive Attention",
      text: "Commuters are seated for 45 to 190 minutes with zero ability to skip, mute, or scroll past your brand message."
    },
    {
      stat: "850K+",
      label: "Daily Verified Reach",
      text: "Direct physical contact with Rwanda's economically active professionals, traders, students, and family decision-makers."
    },
    {
      stat: "11",
      label: "Key Commercial Districts",
      text: "Complete national presence covering Kigali and 10 regional hubs including Musanze, Rubavu, Huye, and Muhanga."
    },
    {
      stat: "74%",
      label: "Lower Effective CPA",
      text: "Dramatically lower cost per acquisition compared to fragmented social media impressions and static billboards."
    }
  ],
  leadership: [
    {
      name: "Emmanuel Mugisha",
      role: "Managing Director & Co-Founder",
      bio: "15+ years executive experience across East African telecommunications, digital infrastructure, and commercial outdoor media.",
      credentials: "MBA, University of Cape Town | B.Sc. Electrical Engineering",
      linkedInUrl: "https://linkedin.com/company/accelerate-media-rwanda"
    },
    {
      name: "Sonia Uwitonze",
      role: "Chief Commercial Officer",
      bio: "Former Head of Corporate Partnerships at leading regional financial institutions, specializing in institutional brand strategy and media acquisition.",
      credentials: "M.Sc. Strategic Marketing, University of Manchester",
      linkedInUrl: "https://linkedin.com/company/accelerate-media-rwanda"
    },
    {
      name: "Patrick Ndayisaba",
      role: "Chief Technology & Operations Officer",
      bio: "Hardware systems architect with expertise in vehicular IoT telematics, low-latency cloud synchronization, and fleet media hardware integration.",
      credentials: "B.Sc. Computer Engineering, University of Rwanda",
      linkedInUrl: "https://linkedin.com/company/accelerate-media-rwanda"
    },
    {
      name: "Diane Karangwa",
      role: "Director of Research & Media Analytics",
      bio: "Specialist in econometric modeling, audience tracking, and consumer mobility behavioral research across East and Central Africa.",
      credentials: "M.Sc. Data Science & Applied Statistics",
      linkedInUrl: "https://linkedin.com/company/accelerate-media-rwanda"
    }
  ],
  featuredPartners: [
    { name: "Tier-1 Commercial Bank", tier: "Corporate Banking", logoText: "BANK" },
    { name: "Leading Telecom Provider", tier: "Telecom & Mobile Money", logoText: "TELCO" },
    { name: "National Mobile Network", tier: "Telecommunications", logoText: "MOBILE" },
    { name: "Major Beverages Conglomerate", tier: "FMCG / Beverages", logoText: "FMCG" },
    { name: "Regional Financial Group", tier: "Financial Services", logoText: "FINANCE" },
    { name: "Community Banking Institution", tier: "Commercial Banking", logoText: "CBANK" },
    { name: "Digital Pay-TV Partner", tier: "Digital Pay TV", logoText: "TV" },
    { name: "Government Institutional Partner", tier: "Institutional Partner", logoText: "GOV" }
  ],
  clientTestimonials: [
    {
      quote: "Accelerate Media has unlocked an entirely new tier of audience engagement for our digital retail banking products. The captive nature of the in-bus screens delivered a sustained 142% uplift in mobile app registrations.",
      author: "Aimable Nkurunziza",
      role: "Head of Marketing & Brand Experience",
      organization: "Tier-1 Commercial Banking Group",
      verifiedFlight: "60-Day Express Corridor Campaign"
    },
    {
      quote: "The geographic consistency across both Kigali urban and intercity routes gave our product launch national ubiquity. Their digital audit logs and proof-of-play timestamps make corporate governance and compliance effortless.",
      author: "Christine Mutoni",
      role: "Marketing Director - East Africa",
      organization: "Multinational FMCG Conglomerate",
      verifiedFlight: "Quarterly Nationwide Product Rollout"
    },
    {
      quote: "For public awareness and road safety initiatives, reaching passengers while they are actively inside public transit provides unrivaled contextual relevance. Accelerate Media is an invaluable civic communications partner.",
      author: "Jean-Baptiste Gasana",
      role: "Director of Communications",
      organization: "National Road Safety Council",
      verifiedFlight: "Annual National Public Service Flight"
    }
  ]
};
