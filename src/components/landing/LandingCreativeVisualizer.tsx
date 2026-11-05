"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import {
  Upload,
  Sparkles,
  ArrowRight,
  Eye,
  Tv,
  Volume2,
  VolumeX,
  Sun,
  Moon,
  QrCode,
  Layers,
  MessageCircle,
  RefreshCw,
  Clock,
  MapPin,
  Flame,
} from "lucide-react";

interface CampaignStyle {
  id: string;
  label: string;
  category: string;
  headline: string;
  subhead: string;
  ctaText: string;
  bgGradient: string;
  accentColor: string;
  showQr?: boolean;
}

const CAMPAIGN_STYLES: CampaignStyle[] = [
  {
    id: "your-brand",
    label: "Your Brand Here",
    category: "Exclusive Launch Partner",
    headline: "YOUR BRAND HERE",
    subhead: "Capture 25 to 45 minutes of uninterrupted, captive commuter attention across Kigali.",
    ctaText: "Reserve This Space",
    bgGradient: "from-[#FF004F] via-[#990033] to-[#1a000a]",
    accentColor: "#FFFFFF",
    showQr: true,
  },
  {
    id: "product-launch",
    label: "Product Launch",
    category: "New In Kigali",
    headline: "INTRODUCING KIGALI'S NEXT BIG THING",
    subhead: "Be seen by 850,000+ monthly commuters on their daily journeys across all city corridors.",
    ctaText: "Discover More",
    bgGradient: "from-[#1E3A8A] via-[#1E1B4B] to-[#0A0A1A]",
    accentColor: "#38BDF8",
  },
  {
    id: "mobile-app",
    label: "App & QR Campaign",
    category: "Instant Engagement",
    headline: "SCAN TO DOWNLOAD TODAY",
    subhead: "Turn captive commute time into active downloads, signups, and immediate customer conversions.",
    ctaText: "Scan On Board",
    bgGradient: "from-[#065F46] via-[#064E3B] to-[#022C22]",
    accentColor: "#34D399",
    showQr: true,
  },
  {
    id: "limited-offer",
    label: "Retail & Promotion",
    category: "Special Commuter Offer",
    headline: "EXCLUSIVE 20% DISCOUNT THIS WEEK",
    subhead: "Drive high footfall and retail sales at every major shopping hub across Nyabugogo and Kimironko.",
    ctaText: "Show This Ad In Store",
    bgGradient: "from-[#B45309] via-[#78350F] to-[#291505]",
    accentColor: "#FBBF24",
  },
  {
    id: "brand-awareness",
    label: "Corporate Awareness",
    category: "Enterprise Trust",
    headline: "BUILD UNMATCHED TOP-OF-MIND RECALL",
    subhead: "Zero ad-skipping, zero distraction. Rwanda's highest dwell-time digital advertising network.",
    ctaText: "Partner With Us",
    bgGradient: "from-[#312E81] via-[#1E1B4B] to-[#0F172A]",
    accentColor: "#A78BFA",
  },
];

const ACCENT_COLORS = [
  { name: "Neon Pink", hex: "#FF004F" },
  { name: "Cyan", hex: "#38BDF8" },
  { name: "Amber", hex: "#F59E0B" },
  { name: "Emerald", hex: "#10B981" },
  { name: "White", hex: "#FFFFFF" },
];

export default function LandingCreativeVisualizer() {
  const [activeStyle, setActiveStyle] = useState<CampaignStyle>(CAMPAIGN_STYLES[0]);
  const [customBrandName, setCustomBrandName] = useState("");
  const [customHeadline, setCustomHeadline] = useState("");
  const [customSubhead, setCustomSubhead] = useState("");
  const [customCta, setCustomCta] = useState("");
  const [customColor, setCustomColor] = useState("#FF004F");
  const [customImage, setCustomImage] = useState<string | null>(null);
  const [isNightMode, setIsNightMode] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [activeTab, setActiveTab] = useState<"templates" | "custom" | "upload">("templates");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setCustomImage(url);
      setActiveTab("upload");
    }
  };

  const currentBrand =
    activeTab === "custom" && customBrandName.trim()
      ? customBrandName.trim()
      : activeStyle.id === "your-brand"
      ? "YOUR BRAND HERE"
      : activeStyle.label;

  const currentHeadline =
    activeTab === "custom" && customHeadline.trim()
      ? customHeadline.trim()
      : activeStyle.headline;

  const currentSubhead =
    activeTab === "custom" && customSubhead.trim()
      ? customSubhead.trim()
      : activeStyle.subhead;

  const currentCta =
    activeTab === "custom" && customCta.trim()
      ? customCta.trim()
      : activeStyle.ctaText;

  const waLink = `https://wa.me/250796883398?text=${encodeURIComponent(
    `Hello Accelerate Media Rwanda, I just tested the in-bus screen visualizer for "${currentBrand}" and would like to inquire about reserving screen space on Kigali bus routes.`
  )}`;

  return (
    <section id="creative-visualizer" className="py-24 md:py-36 bg-[#060913] relative overflow-hidden">
      
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#FF004F]/10 rounded-full blur-[200px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">

        {/* ─── Header: Global Media Visualiser Style ─────────────────── */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.08] border border-white/15 text-white text-[11px] font-black uppercase tracking-[0.2em] backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-[#FF004F]" />
            In-Bus Screen Visualizer
          </div>

          <h2
            className="text-4xl sm:text-6xl font-black text-white uppercase tracking-tight leading-[1.02]"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            See Your Brand Inside The Bus
          </h2>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
            Rwanda&apos;s first in-bus digital advertising network. Experience exactly how your campaign will command 100% captive attention from Kigali commuters on HD commercial screens.
          </p>
        </div>

        {/* ─── The Main Interactive Screen Canvas ────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left (7 cols): The Photorealistic In-Bus Screen Simulator */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
            
            <div className="relative rounded-[2.5rem] overflow-hidden border border-white/20 shadow-2xl bg-black aspect-[16/10] group transition-all duration-700">
              
              {/* Bus Interior Photographic Background */}
              <Image
                src="/hero-bus-center-aisle.jpg"
                alt="Accelerate Media In-Bus Passenger Environment"
                fill
                priority
                className={`object-cover object-center transition-all duration-700 ${
                  isNightMode
                    ? "brightness-[0.35] contrast-125"
                    : "brightness-[0.6] contrast-105"
                }`}
              />

              {/* Day / Night Ambient Atmosphere Lighting */}
              <div
                className={`absolute inset-0 transition-opacity duration-700 pointer-events-none ${
                  isNightMode
                    ? "bg-gradient-to-t from-black via-blue-950/40 to-black/60 opacity-90"
                    : "bg-gradient-to-t from-black/80 via-transparent to-black/20 opacity-80"
                }`}
              />

              {/* ─── The Digital Screen Display (Positioned on the ceiling bracket) ─── */}
              <div className="absolute top-6 left-1/2 -translate-x-1/2 w-[82%] sm:w-[76%] aspect-[16/9] rounded-2xl overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.95)] border-2 border-slate-700/80 bg-black flex flex-col justify-between z-20 transition-all duration-500">
                
                {/* Physical screen glass bezel and subtle lighting gloss */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.08] to-transparent pointer-events-none z-30" />
                
                {/* Screen Hardware Frame Indicators */}
                <div className="absolute top-2.5 left-3 z-30 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  <span className="text-[9px] font-mono text-white/90 bg-black/70 px-2 py-0.5 rounded-full backdrop-blur-md border border-white/10">
                    LIVE HD BROADCAST
                  </span>
                </div>

                <div className="absolute top-2.5 right-3 z-30 flex items-center gap-2">
                  <span className="text-[9px] font-mono text-white/90 bg-black/70 px-2 py-0.5 rounded-full backdrop-blur-md border border-white/10">
                    EYE-LEVEL COMMUTER SCREEN
                  </span>
                </div>

                {/* ─── Content Inside The Screen ─── */}
                {activeTab === "upload" && customImage ? (
                  // Custom uploaded user creative
                  <div className="relative w-full h-full bg-black">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={customImage}
                      alt="Uploaded brand creative"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  // Dynamic campaign graphic canvas
                  <div
                    className={`relative w-full h-full bg-gradient-to-br ${
                      activeTab === "custom"
                        ? "from-[#0F172A] via-[#1E293B] to-[#0A0E1A]"
                        : activeStyle.bgGradient
                    } p-5 sm:p-7 flex flex-col justify-between text-left overflow-hidden`}
                  >
                    {/* Ambient light glow behind ad headline */}
                    <div
                      className="absolute -top-10 -right-10 w-44 h-44 rounded-full blur-3xl opacity-40 pointer-events-none"
                      style={{
                        backgroundColor:
                          activeTab === "custom" ? customColor : activeStyle.accentColor,
                      }}
                    />

                    {/* Top Tag & Category */}
                    <div className="flex items-center justify-between relative z-10 pt-4">
                      <span
                        className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.25em] px-2.5 py-0.5 rounded-full bg-black/40 border border-white/15"
                        style={{
                          color:
                            activeTab === "custom" ? customColor : activeStyle.accentColor,
                        }}
                      >
                        {activeTab === "custom" ? currentBrand : activeStyle.category}
                      </span>

                      {/* Mock Commuter Engagement Counter */}
                      <span className="text-[9px] font-mono text-slate-300 bg-black/50 px-2 py-0.5 rounded-full border border-white/10">
                        100% CAPTIVE SIGHTLINE
                      </span>
                    </div>

                    {/* Center: Main Headline & Pitch */}
                    <div className="space-y-1.5 relative z-10 my-auto py-1">
                      <h3
                        className="text-lg sm:text-2xl font-black text-white leading-tight uppercase tracking-tight"
                        style={{ fontFamily: "Montserrat, sans-serif" }}
                      >
                        {currentHeadline}
                      </h3>
                      <p className="text-[10px] sm:text-xs text-slate-200 line-clamp-2 max-w-[85%] font-normal">
                        {currentSubhead}
                      </p>
                    </div>

                    {/* Bottom: Call To Action Button + QR Scan Badge */}
                    <div className="flex items-center justify-between relative z-10 pt-1">
                      <span
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-black text-[9px] sm:text-[10px] font-black uppercase tracking-wider shadow-lg"
                        style={{
                          backgroundColor:
                            activeTab === "custom" ? customColor : activeStyle.accentColor,
                          color:
                            (activeTab === "custom" ? customColor : activeStyle.accentColor) === "#FFFFFF"
                              ? "#000000"
                              : "#FFFFFF",
                        }}
                      >
                        <span>{currentCta}</span>
                        <ArrowRight className="w-3 h-3" />
                      </span>

                      {/* Mock QR Code for Passenger Action */}
                      <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-black/60 border border-white/15">
                        <QrCode className="w-3.5 h-3.5 text-white" />
                        <span className="text-[8px] font-mono uppercase text-slate-300 hidden sm:inline">
                          Scan With Phone
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* ─── Smart Transit Info Bar (Global DOOH Transit Standard) ─── */}
                <div className="relative z-30 bg-black/90 backdrop-blur-md px-3 py-1.5 flex items-center justify-between text-[8px] sm:text-[9px] font-mono text-slate-300 border-t border-white/10">
                  <div className="flex items-center gap-2 truncate">
                    <span className="flex items-center gap-1 text-[#FF004F] font-bold">
                      <MapPin className="w-2.5 h-2.5" />
                      NEXT STOP:
                    </span>
                    <span className="text-white font-bold truncate">NYABUGOGO TRANSIT HUB</span>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 ml-2">
                    <span className="text-slate-400 hidden sm:inline">24°C KIGALI</span>
                    <span className="text-emerald-400 font-bold">ROTATION 15S</span>
                  </div>
                </div>

              </div>

              {/* Bottom Passenger Controls (Day/Night & Audio) */}
              <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between z-20 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <Eye className="w-4 h-4 text-[#FF004F]" />
                  <span className="font-bold text-[11px] sm:text-xs">
                    Passenger Eye-Level Sightline
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {/* Day / Night Toggle */}
                  <button
                    type="button"
                    onClick={() => setIsNightMode(!isNightMode)}
                    className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/70 border border-white/20 text-[10px] font-bold text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
                  >
                    {isNightMode ? (
                      <>
                        <Moon className="w-3 h-3 text-cyan-400" />
                        <span>Night Commute</span>
                      </>
                    ) : (
                      <>
                        <Sun className="w-3 h-3 text-amber-400" />
                        <span>Day Commute</span>
                      </>
                    )}
                  </button>

                  {/* Audio Toggle */}
                  <button
                    type="button"
                    onClick={() => setAudioEnabled(!audioEnabled)}
                    className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/70 border border-white/20 text-[10px] font-bold text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
                  >
                    {audioEnabled ? (
                      <Volume2 className="w-3 h-3 text-emerald-400" />
                    ) : (
                      <VolumeX className="w-3 h-3 text-slate-400" />
                    )}
                    <span>{audioEnabled ? "Audio On" : "Muted"}</span>
                  </button>
                </div>
              </div>

            </div>

            <div className="flex items-center justify-between text-xs text-slate-500 px-2">
              <span>Simulated 21.5&rdquo; Commercial Transit Display</span>
              <span>Kigali Fleet Deployment 2026</span>
            </div>
          </div>

          {/* Right (5 cols): Interactive Controls Desk */}
          <div className="lg:col-span-5 p-7 sm:p-9 rounded-[2.5rem] bg-[#0A0F1E] border border-white/15 flex flex-col justify-between space-y-6 backdrop-blur-xl shadow-2xl">
            
            <div className="space-y-6">
              
              <div>
                <span className="text-[10px] font-black text-[#FF004F] uppercase tracking-[0.25em]">
                  INTERACTIVE ADVERTISER TOOL
                </span>
                <h3
                  className="text-2xl sm:text-3xl font-black text-white uppercase mt-1 leading-tight"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  Preview Your Campaign
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Test campaign styles, type your brand message live, or upload your artwork to see how it performs inside the bus.
                </p>
              </div>

              {/* Mode Tabs: Templates | Type Your Brand | Upload */}
              <div className="grid grid-cols-3 p-1 rounded-2xl bg-white/[0.05] border border-white/10 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("templates");
                    setCustomImage(null);
                  }}
                  className={`py-2 px-2 rounded-xl transition-all text-center cursor-pointer ${
                    activeTab === "templates"
                      ? "bg-white text-black font-black shadow-md"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  Styles
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("custom");
                    setCustomImage(null);
                    if (!customBrandName) setCustomBrandName("Your Company Name");
                    if (!customHeadline) setCustomHeadline("YOUR ADVERTISING MESSAGE HERE");
                    if (!customSubhead) setCustomSubhead("Reach 850,000+ captive commuters on Kigali's busiest routes.");
                    if (!customCta) setCustomCta("Learn More");
                  }}
                  className={`py-2 px-2 rounded-xl transition-all text-center cursor-pointer ${
                    activeTab === "custom"
                      ? "bg-white text-black font-black shadow-md"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  Type Brand
                </button>

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className={`py-2 px-2 rounded-xl transition-all text-center flex items-center justify-center gap-1 cursor-pointer ${
                    activeTab === "upload"
                      ? "bg-white text-black font-black shadow-md"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload</span>
                </button>
              </div>

              {/* Hidden File Input for Upload */}
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleImageUpload}
                accept="image/*"
                className="hidden"
              />

              {/* ─── TAB 1: Campaign Styles ─── */}
              {activeTab === "templates" && (
                <div className="space-y-2.5">
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-wider">
                    Select A Campaign Format:
                  </div>
                  <div className="space-y-2">
                    {CAMPAIGN_STYLES.map((style) => {
                      const isSelected = activeStyle.id === style.id;
                      return (
                        <button
                          key={style.id}
                          type="button"
                          onClick={() => setActiveStyle(style)}
                          className={`w-full text-left p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                            isSelected
                              ? "bg-white/10 border-white text-white shadow-lg"
                              : "bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.06]"
                          }`}
                        >
                          <div>
                            <div className="text-xs font-black uppercase" style={{ fontFamily: "Montserrat, sans-serif" }}>
                              {style.label}
                            </div>
                            <div className="text-[10px] text-slate-400 font-medium">
                              {style.category}
                            </div>
                          </div>
                          <span
                            className="w-3 h-3 rounded-full border border-white/40"
                            style={{ backgroundColor: isSelected ? "#FF004F" : "transparent" }}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* ─── TAB 2: Type Your Brand Live ─── */}
              {activeTab === "custom" && (
                <div className="space-y-3">
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-wider">
                    Custom Brand Live Editor:
                  </div>

                  <div className="space-y-2">
                    <input
                      type="text"
                      placeholder="Brand Name (e.g. Acme Rwanda)"
                      value={customBrandName}
                      onChange={(e) => setCustomBrandName(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-white/15 text-white text-xs placeholder:text-slate-600 focus:outline-none focus:border-[#FF004F]"
                    />

                    <input
                      type="text"
                      placeholder="Main Headline (e.g. Launching Across Kigali)"
                      value={customHeadline}
                      onChange={(e) => setCustomHeadline(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-white/15 text-white text-xs placeholder:text-slate-600 focus:outline-none focus:border-[#FF004F]"
                    />

                    <input
                      type="text"
                      placeholder="Subtitle / Offer (e.g. 20% off with code KIGALI)"
                      value={customSubhead}
                      onChange={(e) => setCustomSubhead(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-white/15 text-white text-xs placeholder:text-slate-600 focus:outline-none focus:border-[#FF004F]"
                    />

                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="CTA Button (e.g. Download App)"
                        value={customCta}
                        onChange={(e) => setCustomCta(e.target.value)}
                        className="w-2/3 px-3.5 py-2 rounded-xl bg-black/40 border border-white/15 text-white text-xs placeholder:text-slate-600 focus:outline-none focus:border-[#FF004F]"
                      />

                      {/* Accent Color Chooser */}
                      <div className="w-1/3 flex items-center justify-around bg-black/40 border border-white/15 rounded-xl px-2">
                        {ACCENT_COLORS.slice(0, 3).map((col) => (
                          <button
                            key={col.hex}
                            type="button"
                            onClick={() => setCustomColor(col.hex)}
                            className="w-4 h-4 rounded-full border border-white/20 transition-transform hover:scale-125"
                            style={{ backgroundColor: col.hex }}
                            title={col.name}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ─── TAB 3: Upload Artwork ─── */}
              {activeTab === "upload" && (
                <div className="space-y-3">
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-wider">
                    Uploaded 16:9 Artwork:
                  </div>

                  <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/15 text-center space-y-3">
                    <p className="text-xs text-slate-300">
                      {customImage
                        ? "Your poster is currently mapped onto the in-bus screen!"
                        : "Upload any 16:9 JPEG or PNG ad creative to preview."}
                    </p>

                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-black text-xs font-bold uppercase tracking-wider hover:bg-[#FF004F] hover:text-white transition-all cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>{customImage ? "Choose Another Image" : "Upload File"}</span>
                    </button>
                  </div>
                </div>
              )}

            </div>

            {/* ─── Direct Action Channels ────────────────────────────── */}
            <div className="pt-4 border-t border-white/10 space-y-3">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white font-black text-xs uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 transition-all cursor-pointer"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                <MessageCircle className="w-4 h-4" />
                <span>Reserve Screen Space For &ldquo;{currentBrand}&rdquo;</span>
              </a>

              <a
                href="#get-on-board"
                className="w-full py-3.5 rounded-full bg-white hover:bg-[#FF004F] text-black hover:text-white font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                <span>Book Kigali Fleet Space Now</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
