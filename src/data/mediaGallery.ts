export interface MediaItem {
  id: string;
  title: string;
  category: 'screens' | 'campaigns' | 'fleet' | 'video' | 'activities';
  categoryLabel: string;
  specs: string;
  location: string;
  description: string;
  aspectRatio: '16:9' | '4:3' | '21:9';
  tag: string;
  highlightStat: string;
}

export const MEDIA_GALLERY_ITEMS: MediaItem[] = [
  {
    id: "media-screen-01",
    title: "1080p Front Ceiling Dual Display Installation",
    category: "screens",
    categoryLabel: "Bus Screens",
    specs: "Full HD 1920x1080 • 1,200 Nits • Anti-Glare Gorilla Glass",
    location: "Kigali Express Luxury Coach Fleet",
    description: "Front-facing dual synchronized transit monitors installed at eye-level above the driver bulkhead, providing unobstructed line of sight for all seated passengers.",
    aspectRatio: "16:9",
    tag: "Hardware Spec",
    highlightStat: "100% Sightline Coverage"
  },
  {
    id: "media-campaign-01",
    title: "Commercial Bank Mobile App Launch Broadcast",
    category: "campaigns",
    categoryLabel: "Campaign Displays",
    specs: "30s Motion Graphic Loop with High-Contrast QR Code",
    location: "Nyabugogo – Musanze Express Route",
    description: "Vibrant brand advertising running during intercity highway transit, allowing commuters ample time to scan and download digital banking services.",
    aspectRatio: "16:9",
    tag: "Financial Services",
    highlightStat: "+142% App Installs"
  },
  {
    id: "media-fleet-01",
    title: "National Intercity Coach Network at Nyabugogo Terminal",
    category: "fleet",
    categoryLabel: "Fleet & Routes",
    specs: "Modern 54-Seater Intercity Fleet • Cloud-Connected In-Vehicle IoT",
    location: "Kigali Central Transit Hub",
    description: "Our partner express fleet departing Nyabugogo terminal, connecting Rwanda's capital city to Northern, Western, and Southern economic hubs.",
    aspectRatio: "16:9",
    tag: "Fleet Infrastructure",
    highlightStat: "500+ Buses Connected"
  },
  {
    id: "media-video-01",
    title: "Telecom 5G Network Awareness Motion Showcase",
    category: "video",
    categoryLabel: "Video Playback Samples",
    specs: "60fps High-Bitrate H.265 Transit Stream • Stereo Audio Sync",
    location: "Kigali – Rubavu Express Corridor",
    description: "Fluid 60 frames-per-second video broadcast delivering dynamic telecom coverage maps and consumer device promotions to cross-border travelers.",
    aspectRatio: "16:9",
    tag: "Telecom Broadcast",
    highlightStat: "94% Video Completion"
  },
  {
    id: "media-screen-02",
    title: "Mid-Cabin Secondary Display for Rear Passenger Visibility",
    category: "screens",
    categoryLabel: "Bus Screens",
    specs: "Ultra-Wide Angle IPS Display • Ambient Light Auto-Dimming",
    location: "Ritco & Volcano Express Intercity Fleets",
    description: "Secondary synchronized screen positioned mid-coach to guarantee that passengers in rear seating rows experience identical visual clarity.",
    aspectRatio: "16:9",
    tag: "In-Cabin Placement",
    highlightStat: "Zero Blind Spots"
  },
  {
    id: "media-activities-01",
    title: "Accelerate Media Engineering Team Screen Calibration",
    category: "activities",
    categoryLabel: "Company Activities",
    specs: "Daily Pre-Departure Hardware Diagnostics & IoT Telemetry Sync",
    location: "Accelerate Technical Facility, Kigali Special Economic Zone",
    description: "Certified hardware technicians conducting rigorous screen stability, audio balance, and GPS geo-fencing checks prior to morning fleet rollouts.",
    aspectRatio: "16:9",
    tag: "Operations & Quality",
    highlightStat: "99.8% Fleet SLA"
  },
  {
    id: "media-campaign-02",
    title: "Premium FMCG Beverage Nationwide Product Rollout",
    category: "campaigns",
    categoryLabel: "Campaign Displays",
    specs: "15s High-Frequency Rotation • Peak Commute Scheduling",
    location: "Kigali – Muhanga – Huye Industrial Artery",
    description: "Vibrant visual creative promoting new retail consumer beverage, driving high purchase intent at destination retail kiosks.",
    aspectRatio: "16:9",
    tag: "FMCG Retail",
    highlightStat: "1.8M Exposures / 30 Days"
  },
  {
    id: "media-fleet-02",
    title: "Scenic Northern Highway Transit Through Rulindo and Musanze",
    category: "fleet",
    categoryLabel: "Fleet & Routes",
    specs: "Northern Province Route RN4 • Average Transit 110 Mins",
    location: "Kigali – Musanze Highway",
    description: "Captive business and tourist passenger environment traveling through Rwanda's northern commercial and tourism heartland.",
    aspectRatio: "16:9",
    tag: "Route Scenery",
    highlightStat: "72,000 Daily Passengers"
  },
  {
    id: "media-video-02",
    title: "National Road Safety Council Civic Infographic Loop",
    category: "video",
    categoryLabel: "Video Playback Samples",
    specs: "45s Multi-Lingual Infographic (Kinyarwanda / English)",
    location: "All National Routes",
    description: "Government public service announcement delivering high-retention seatbelt and road caution awareness to citizens traveling nationwide.",
    aspectRatio: "16:9",
    tag: "Public Awareness",
    highlightStat: "4.2M Citizens Reached"
  }
];
