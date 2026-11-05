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
  CheckCircle2,
  Maximize2,
  RefreshCw,
  MessageCircle,
} from "lucide-react";

interface BrandPreset {
  id: string;
  name: string;
  category: string;
  headline: string;
  subhead: string;
  ctaText: string;
  bgColor: string;
  accentColor: string;
  image?: string;
}

const BRAND_PRESETS: BrandPreset[] = [
  {
    id: "bk",
    name: "Bank of Kigali",
    category: "Banking & FinTech",
    headline: "TRANSFORMING RWANDA'S DIGITAL WEALTH",
    subhead: "Open an account in under 3 minutes on the BK App. Anywhere, anytime.",
    ctaText: "Download the BK App",
    bgColor: "from-[#002D62] via-[#004B87] to-[#001833]",
    accentColor: "#F59E0B",
    image: "/industry/banking.jpg",
  },
  {
    id: "mtn",
    name: "MTN Rwanda",
    category: "Telecom & 5G",
    headline: "KIGALI'S UNSTOPPABLE 5G NETWORK",
    subhead: "Stream, connect and power your business across all 11 districts.",
    ctaText: "Dial *154# for 5G Bundles",
    bgColor: "from-[#111111] via-[#1E1E1E] to-[#0A0A0A]",
    accentColor: "#FFCC00",
    image: "/industry/telecoms.jpg",
  },
  {
    id: "inyange",
    name: "Inyange Industries",
    category: "FMCG & Consumer Goods",
    headline: "100% PURE RWANDAN REFRESHMENT",
    subhead: "Made fresh from local farms. Real fruit, pure dairy, real taste.",
    ctaText: "Available at All Stops",
    bgColor: "from-[#0F5132] via-[#198754] to-[#0B3D26]",
    accentColor: "#FFFFFF",
    image: "/industry/retail.jpg",
  },
  {
    id: "airtel",
    name: "Airtel Rwanda",
    category: "Mobile Money & Telco",
    headline: "SEND MONEY FREE WITH AIRTEL MONEY",
    subhead: "Zero transaction fees across all everyday payments in Rwanda.",
    ctaText: "Dial *182# Now",
    bgColor: "from-[#7F0000] via-[#D32F2F] to-[#4A0000]",
    accentColor: "#FFFFFF",
  },
  {
    id: "visit-rwanda",
    name: "Visit Rwanda",
    category: "National Tourism",
    headline: "EXPERIENCE THE LAND OF A THOUSAND HILLS",
    subhead: "From the majestic mountain gorillas to the pristine shores of Lake Kivu.",
    ctaText: "VisitRwanda.com",
    bgColor: "from-[#003B46] via-[#07575B] to-[#001F24]",
    accentColor: "#66A5AD",
    image: "/industry/civic.jpg",
  },
];

export default function LandingCreativeVisualizer() {
  const [selectedPreset, setSelectedPreset] = useState<BrandPreset>(BRAND_PRESETS[0]);
  const [customBrandName, setCustomBrandName] = useState("");
  const [customHeadline, setCustomHeadline] = useState("");
  const [customImage, setCustomImage] = useState<string | null>(null);
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [isCustomMode, setIsCustomMode] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setCustomImage(url);
      setIsCustomMode(true);
    }
  };

  const activeBrandName = isCustomMode ? (customBrandName || "Your Brand Name") : selectedPreset.name;
  const activeHeadline = isCustomMode ? (customHeadline || "Your Captive Message Here") : selectedPreset.headline;

  const waLink = `https://wa.me/250796883398?text=${encodeURIComponent(
    `Hello Accelerate Media Rwanda, I just tested my creative for "${activeBrandName}" on your In-Bus Creative Visualizer and would like to discuss campaign flighting in Kigali.`
  )}`;

  return (
    <section id="creative-visualizer" className="py-24 md:py-36 bg-[#060913] relative overflow-hidden">
      
      {/* Background Ambient Glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-[#FF004F]/10 rounded-full blur-[190px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">

        {/* ─── Header: Global Media Visualiser Style ─────────────────── */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.08] border border-white/15 text-white text-[11px] font-black uppercase tracking-[0.2em] backdrop-blur-md">
            Interactive Ad Visualizer
          </div>

          <h2
            className="text-4xl sm:text-6xl font-black text-white uppercase tracking-tight leading-[1.02]"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            See Your Brand Inside The Bus
          </h2>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
            As Rwanda&apos;s first in-bus digital screen network, we make it easy to see exactly how your brand captures commuter attention. Test our live enterprise presets or upload your own creative.
          </p>
        </div>

        {/* ─── The Main Interactive Screen Canvas ────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left (7 cols): The Photorealistic In-Bus Screen Simulator */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="relative rounded-[2.5rem] overflow-hidden border border-white/20 shadow-2xl bg-black aspect-[16/10] group">
              
              {/* Bus Interior Photographic Background */}
              <Image
                src="/hero-bus-center-aisle.jpg"
                alt="Accelerate Media In-Bus Passenger Environment"
                fill
                priority
                className="object-cover object-center filter brightness-[0.55] contrast-110"
              />

              {/* Passenger ambient gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />

              {/* ─── The Digital Screen Display (Positioned on the ceiling bracket) ─── */}
              <div className="absolute top-7 left-1/2 -translate-x-1/2 w-[78%] sm:w-[72%] aspect-[16/9] rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.9)] border-2 border-slate-700/80 bg-black flex flex-col justify-between z-20 transition-all duration-500">
                
                {/* Physical screen glass bezel and subtle lighting gloss */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.07] to-transparent pointer-events-none z-30" />
                
                {/* Screen Hardware Frame Indicators */}
                <div className="absolute top-2.5 left-3 z-30 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  <span className="text-[9px] font-mono text-white/90 bg-black/60 px-2 py-0.5 rounded-full backdrop-blur-md">
                    LIVE • 1080p FHD
                  </span>
                </div>

                <div className="absolute top-2.5 right-3 z-30 flex items-center gap-2">
                  <span className="text-[9px] font-mono text-white/90 bg-black/60 px-2 py-0.5 rounded-full backdrop-blur-md">
                    SCREEN 01 • EYE LEVEL
                  </span>
                </div>

                {/* Content inside the screen */}
                {customImage ? (
                  // Custom uploaded user creative
                  <div className="relative w-full h-full">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={customImage}
                      alt="Uploaded brand creative"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : selectedPreset.image ? (
                  // Preset with photo background
                  <div className="relative w-full h-full">
                    <Image
                      src={selectedPreset.image}
                      alt={selectedPreset.name}
                      fill
                      className="object-cover object-center filter brightness-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-5 sm:p-6 flex flex-col justify-end text-left space-y-1.5">
                      <div className="text-[10px] font-black uppercase tracking-wider text-[#FF004F]">
                        {selectedPreset.category}
                      </div>
                      <div
                        className="text-base sm:text-xl font-black text-white leading-tight uppercase"
                        style={{ fontFamily: "Montserrat, sans-serif" }}
                      >
                        {activeHeadline}
                      </div>
                      <div className="text-[10px] sm:text-xs text-slate-300 font-medium line-clamp-2">
                        {selectedPreset.subhead}
                      </div>
                      <div className="pt-2">
                        <span className="inline-block px-3 py-1 rounded-full bg-white text-black text-[9px] font-black uppercase tracking-wider">
                          {selectedPreset.ctaText}
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  // Preset with stylized gradient
                  <div className={`w-full h-full bg-gradient-to-br ${selectedPreset.bgColor} p-6 flex flex-col justify-between text-left relative overflow-hidden`}>
                    <div className="text-[10px] font-black uppercase tracking-widest text-[#FF004F]">
                      {selectedPreset.category}
                    </div>
                    <div className="space-y-2">
                      <h3
                        className="text-lg sm:text-2xl font-black text-white leading-tight tracking-tight uppercase"
                        style={{ fontFamily: "Montserrat, sans-serif" }}
                      >
                        {activeHeadline}
                      </h3>
                      <p className="text-xs text-slate-200">
                        {selectedPreset.subhead}
                      </p>
                    </div>
                    <div>
                      <span className="inline-block px-3.5 py-1 rounded-full bg-white text-black text-[10px] font-black uppercase tracking-wider">
                        {selectedPreset.ctaText}
                      </span>
                    </div>
                  </div>
                )}

                {/* Subtitle / Broadcast ticker along bottom of screen */}
                <div className="relative z-30 bg-black/85 backdrop-blur-md px-3 py-1.5 flex items-center justify-between text-[9px] font-mono text-slate-300 border-t border-white/10">
                  <span className="truncate">ACCELERATE MEDIA NETWORK • KIGALI COMMUTER BROADCAST</span>
                  <span className="text-[#FF004F] font-bold shrink-0 ml-2">ROTATION 15S</span>
                </div>

              </div>

              {/* Passenger Environment Caption */}
              <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between z-20 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <Eye className="w-4 h-4 text-[#FF004F]" />
                  <span className="font-bold">Real In-Bus Passenger Sightline</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setAudioEnabled(!audioEnabled)}
                    className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 border border-white/20 text-[10px] font-bold text-white hover:bg-white hover:text-black transition-colors"
                  >
                    {audioEnabled ? <Volume2 className="w-3 h-3 text-emerald-400" /> : <VolumeX className="w-3 h-3 text-slate-400" />}
                    <span>{audioEnabled ? "Stereo Audio ON" : "Muted"}</span>
                  </button>
                </div>
              </div>

            </div>

            <p className="text-xs text-slate-500 text-center mt-3">
              Simulated 21.5-inch commercial transit display inside Kigali municipal buses.
            </p>
          </div>

          {/* Right (5 cols): Interactive Brand Selector & Upload Desk */}
          <div className="lg:col-span-5 p-8 sm:p-10 rounded-[2.5rem] bg-[#0A0F1E] border border-white/15 flex flex-col justify-between space-y-8 backdrop-blur-xl shadow-2xl">
            
            <div className="space-y-6">
              
              <div>
                <span className="text-[10px] font-black text-[#FF004F] uppercase tracking-[0.25em]">
                  LIVE ADVERTISER BENCHMARK
                </span>
                <h3
                  className="text-2xl font-black text-white uppercase mt-1"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  Choose A Brand to Preview
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  See how Rwanda&apos;s enterprise leaders look on screen, or preview your own brand below.
                </p>
              </div>

              {/* Preset Brand Pills */}
              <div className="flex flex-wrap gap-2">
                {BRAND_PRESETS.map((preset) => {
                  const isSelected = !isCustomMode && selectedPreset.id === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => {
                        setSelectedPreset(preset);
                        setIsCustomMode(false);
                        setCustomImage(null);
                      }}
                      className={`px-4 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                        isSelected
                          ? "bg-white text-black shadow-lg scale-105"
                          : "bg-white/[0.06] hover:bg-white/10 text-slate-300 border border-white/10"
                      }`}
                      style={{ fontFamily: "Montserrat, sans-serif" }}
                    >
                      {preset.name}
                    </button>
                  );
                })}
              </div>

              {/* ─── Try Your Own Brand Tool ────────────────────────────── */}
              <div className="pt-4 border-t border-white/10 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="text-xs font-black text-white uppercase tracking-wider">
                    Or Test Your Own Creative
                  </div>
                  <span className="text-[10px] text-[#FF004F] font-bold">16:9 Format</span>
                </div>

                {/* Upload Button */}
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleImageUpload}
                  accept="image/*"
                  className="hidden"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full py-3 px-4 rounded-2xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <Upload className="w-4 h-4 text-[#FF004F]" />
                    <span>Upload Ad Poster</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setIsCustomMode(true);
                      setCustomImage(null);
                      if (!customBrandName) setCustomBrandName("Your Company Ltd");
                      if (!customHeadline) setCustomHeadline("KIGALI'S NEWEST INNOVATION IS HERE");
                    }}
                    className={`w-full py-3 px-4 rounded-2xl border text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      isCustomMode && !customImage
                        ? "bg-[#FF004F] text-white border-[#FF004F]"
                        : "bg-white/[0.06] hover:bg-white/[0.12] border-white/15 text-white"
                    }`}
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Type Brand Name</span>
                  </button>
                </div>

                {/* Custom text inputs when active */}
                {isCustomMode && !customImage && (
                  <div className="space-y-3 pt-2">
                    <input
                      type="text"
                      placeholder="Brand Name (e.g. Acme Rwanda)"
                      value={customBrandName}
                      onChange={(e) => setCustomBrandName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#060913] border border-white/10 text-white text-xs placeholder:text-slate-600 focus:outline-none focus:border-white"
                    />
                    <input
                      type="text"
                      placeholder="Campaign Headline (e.g. Launching Across Kigali)"
                      value={customHeadline}
                      onChange={(e) => setCustomHeadline(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#060913] border border-white/10 text-white text-xs placeholder:text-slate-600 focus:outline-none focus:border-white"
                    />
                  </div>
                )}
              </div>

            </div>

            {/* ─── Action Channels ────────────────────────────────────── */}
            <div className="pt-6 border-t border-white/10 space-y-3">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white font-black text-xs uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 transition-all"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                <MessageCircle className="w-4 h-4" />
                <span>Request Flighting For &ldquo;{activeBrandName}&rdquo;</span>
              </a>

              <a
                href="#get-on-board"
                className="w-full py-3.5 rounded-full bg-white hover:bg-[#FF004F] text-black hover:text-white font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                <span>Book Screen Space on Kigali Corridors</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
