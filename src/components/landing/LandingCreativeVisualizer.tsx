"use client";

import React, { useState, useRef, useCallback } from "react";
import Image from "next/image";
import {
  Upload,
  Sparkles,
  ArrowRight,
  MessageCircle,
  Sun,
  Moon,
  QrCode,
  RefreshCw,
  MapPin,
  X,
} from "lucide-react";

/* ─── The five generic campaign styles ─── */
interface CampaignStyle {
  id: string;
  label: string;
  category: string;
  headline: string;
  subhead: string;
  ctaText: string;
  bg: string;          // tailwind gradient classes
  accentHex: string;
}

const STYLES: CampaignStyle[] = [
  {
    id: "default",
    label: "Your Brand Here",
    category: "LAUNCH PARTNER SLOT",
    headline: "YOUR\nBRAND\nHERE",
    subhead: "25–45 mins captive commuter attention across all Kigali corridors.",
    ctaText: "Reserve This Space",
    bg: "from-[#FF004F] via-[#8B0028] to-[#1a000a]",
    accentHex: "#FFFFFF",
  },
  {
    id: "launch",
    label: "Product Launch",
    category: "NEW IN KIGALI",
    headline: "INTRODUCING\nKIGALI'S\nNEXT BIG THING",
    subhead: "Reach 850,000+ monthly commuters on their daily journeys across all city corridors.",
    ctaText: "Discover More",
    bg: "from-[#1E3A8A] via-[#1E1B4B] to-[#0A0A1A]",
    accentHex: "#38BDF8",
  },
  {
    id: "app",
    label: "App & QR Campaign",
    category: "INSTANT ENGAGEMENT",
    headline: "SCAN TO\nDOWNLOAD\nTODAY",
    subhead: "Turn commute time into downloads, sign-ups and instant conversions.",
    ctaText: "Scan On Board",
    bg: "from-[#065F46] via-[#064E3B] to-[#022C22]",
    accentHex: "#34D399",
  },
  {
    id: "promo",
    label: "Retail Promotion",
    category: "COMMUTER EXCLUSIVE",
    headline: "EXCLUSIVE\n20% OFF\nTHIS WEEK",
    subhead: "Drive footfall across Nyabugogo, Kimironko and every major shopping corridor.",
    ctaText: "Show This Ad In-Store",
    bg: "from-[#B45309] via-[#78350F] to-[#291505]",
    accentHex: "#FBBF24",
  },
  {
    id: "corporate",
    label: "Corporate Awareness",
    category: "ENTERPRISE TRUST",
    headline: "TOP-OF-MIND\nRECALL\nACROSS KIGALI",
    subhead: "Zero ad-skipping, zero distraction — Rwanda's highest dwell-time ad network.",
    ctaText: "Partner With Us",
    bg: "from-[#312E81] via-[#1E1B4B] to-[#0F172A]",
    accentHex: "#A78BFA",
  },
];

type Tab = "styles" | "type" | "upload";

export default function LandingCreativeVisualizer() {
  const [activeStyle, setActiveStyle] = useState<CampaignStyle>(STYLES[0]);
  const [tab, setTab] = useState<Tab>("styles");
  const [uploadedImg, setUploadedImg] = useState<string | null>(null);
  const [night, setNight] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  /* Custom brand inputs */
  const [brandName, setBrandName] = useState("");
  const [headline, setHeadline] = useState("");
  const [subhead, setSubhead] = useState("");
  const [cta, setCta] = useState("");
  const [accentHex, setAccentHex] = useState("#FF004F");

  const fileInputRef = useRef<HTMLInputElement>(null);

  /* ─── File handling (click + drag-and-drop) ─── */
  const processFile = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) return;
    const url = URL.createObjectURL(file);
    setUploadedImg(url);
    setTab("upload");
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  const handleDragOver = (e: React.DragEvent) => { e.preventDefault(); setIsDragging(true); };
  const handleDragLeave = () => setIsDragging(false);

  /* ─── Active screen content ─── */
  const isUploadMode  = tab === "upload" && uploadedImg;
  const isCustomMode  = tab === "type";

  const displayHeadline = isCustomMode && headline.trim() ? headline.trim() : activeStyle.headline;
  const displaySubhead  = isCustomMode && subhead.trim()  ? subhead.trim()  : activeStyle.subhead;
  const displayCta      = isCustomMode && cta.trim()      ? cta.trim()      : activeStyle.ctaText;
  const displayCategory = isCustomMode && brandName.trim() ? brandName.trim().toUpperCase() : activeStyle.category;
  const displayAccent   = isCustomMode ? accentHex : activeStyle.accentHex;
  const displayBg       = isCustomMode ? "from-[#0F172A] via-[#1E293B] to-[#0A0E1A]" : activeStyle.bg;

  const activeBrand =
    isUploadMode          ? (brandName || "Your Uploaded Brand")
    : isCustomMode        ? (brandName || "Your Brand")
    : "YOUR BRAND HERE";

  const waLink = `https://wa.me/250796883398?text=${encodeURIComponent(
    `Hello Accelerate Media Rwanda, I just previewed my creative for "${activeBrand}" in your In-Bus Screen Visualizer and would like to inquire about reserving screen space on Kigali bus routes.`
  )}`;

  const ACCENT_OPTIONS = [
    "#FF004F", "#38BDF8", "#FBBF24", "#34D399", "#A78BFA", "#FFFFFF",
  ];

  return (
    <section
      id="creative-visualizer"
      className="py-24 md:py-32 bg-[#060913] relative overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-[#FF004F]/10 rounded-full blur-[200px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-14">

        {/* ─── Header ───────────────────────────────────────────── */}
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
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Upload your ad poster or type your campaign message to see it live inside a real
            Kigali in-bus screen — exactly as your audience will see it.
          </p>
        </div>

        {/* ─── Main Interactive Layout ───────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

          {/* ════════════════════════════════════════════════════════
              LEFT: Bus Interior Photo + Interactive Screen Overlay
              ════════════════════════════════════════════════════════ */}
          <div className="lg:col-span-7 space-y-4">

            {/*
              CONTAINER — this is the click/drag target and the
              positioning root for the screen overlay.
              aspect-[16/9] matches the 1024×576 source image.
            */}
            <div
              className={`relative w-full aspect-[16/9] rounded-[2.5rem] overflow-hidden border-2 shadow-2xl cursor-pointer select-none transition-all duration-300 ${
                isDragging
                  ? "border-[#FF004F] scale-[1.01] shadow-[0_0_60px_rgba(255,0,79,0.35)]"
                  : "border-white/15"
              }`}
              onClick={() => fileInputRef.current?.click()}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
            >
              {/* ── Photographic Bus Interior Background ── */}
              <Image
                src="/bus-interior-screen-mockup.jpg"
                alt="Accelerate Media — In-Bus Digital Screen Kigali"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 60vw"
                className={`object-cover object-center transition-all duration-700 pointer-events-none ${
                  night ? "brightness-[0.45] contrast-125" : "brightness-[0.90]"
                }`}
              />

              {/* Night warm-glow overlay */}
              {night && (
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/60 via-transparent to-black/40 pointer-events-none" />
              )}

              {/*
                ══════════════════════════════════════════════════════
                THE SCREEN OVERLAY

                The physical screen in the 1024×576 photo sits at:
                  x ≈  248–650px  → left: 24.2% | right: 36.5%  (width: 39.3%)
                  y ≈   38–234px  → top:   6.6% | bottom: 59.4% (height: 33.9%)

                We replicate that rectangle precisely, then fill it
                with the user's creative (upload, typed, or preset).
                ══════════════════════════════════════════════════════
              */}
              <div
                className="absolute z-20 overflow-hidden"
                style={{
                  left:   "24.2%",
                  top:    "6.6%",
                  width:  "39.3%",
                  height: "40.3%",
                  /* Subtle perspective tilt to match the ceiling-mount angle */
                  transform: "perspective(900px) rotateX(-4deg)",
                  transformOrigin: "top center",
                  borderRadius: "6px",
                  boxShadow: night
                    ? "0 0 40px 8px rgba(255,0,79,0.35), 0 20px 60px rgba(0,0,0,0.9)"
                    : "0 10px 40px rgba(0,0,0,0.7)",
                }}
              >
                {/* Glass bezel sheen */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.09] to-transparent z-30 pointer-events-none" />

                {/* ── UPLOAD MODE: show user's image ── */}
                {isUploadMode ? (
                  <div className="relative w-full h-full bg-black">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={uploadedImg}
                      alt="Your uploaded brand creative"
                      className="w-full h-full object-cover"
                    />
                    {/* Remove button */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setUploadedImg(null);
                        setTab("styles");
                      }}
                      className="absolute top-1.5 right-1.5 z-40 w-6 h-6 rounded-full bg-black/80 border border-white/30 flex items-center justify-center hover:bg-[#FF004F] transition-colors cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5 text-white" />
                    </button>
                  </div>
                ) : (
                  /* ── STYLES / TYPE MODE: dynamic brand canvas ── */
                  <div
                    className={`relative w-full h-full bg-gradient-to-br ${displayBg} flex flex-col justify-between overflow-hidden`}
                    style={{ padding: "8% 10% 7%" }}
                  >
                    {/* Accent glow */}
                    <div
                      className="absolute -top-8 -right-8 w-32 h-32 rounded-full blur-2xl opacity-50 pointer-events-none"
                      style={{ backgroundColor: displayAccent }}
                    />

                    {/* Category / Brand Tag */}
                    <div
                      className="text-[7px] sm:text-[10px] font-black uppercase tracking-[0.2em] leading-none"
                      style={{ color: displayAccent }}
                    >
                      {displayCategory}
                    </div>

                    {/* Main Headline */}
                    <div
                      className="text-white font-black uppercase leading-none whitespace-pre-line"
                      style={{
                        fontFamily: "Montserrat, sans-serif",
                        fontSize: "clamp(10px, 3.4vw, 22px)",
                        lineHeight: 1.05,
                      }}
                    >
                      {displayHeadline}
                    </div>

                    {/* CTA + QR strip at bottom */}
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="inline-flex items-center gap-1 rounded-full font-black uppercase text-black"
                        style={{
                          backgroundColor: displayAccent,
                          color: displayAccent === "#FFFFFF" ? "#000" : "#fff",
                          fontSize: "clamp(6px, 1.5vw, 11px)",
                          padding: "3px 10px",
                        }}
                      >
                        {displayCta}
                        <ArrowRight style={{ width: "8px", height: "8px" }} />
                      </span>
                      <div className="flex items-center gap-1 bg-black/50 rounded px-1.5 py-0.5 border border-white/15">
                        <QrCode style={{ width: "8px", height: "8px", color: "#fff" }} />
                        <span
                          className="text-white uppercase font-mono hidden sm:inline"
                          style={{ fontSize: "6px" }}
                        >
                          Scan
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* ── Transit Info Bar (mimics real DOOH network bar) ── */}
                <div className="absolute bottom-0 left-0 right-0 z-30 bg-black/90 backdrop-blur-md flex items-center justify-between"
                  style={{ padding: "2px 8px" }}
                >
                  <span
                    className="flex items-center gap-1 font-mono font-bold uppercase text-white"
                    style={{ fontSize: "clamp(5px, 1.1vw, 8px)" }}
                  >
                    <MapPin style={{ width: "7px", height: "7px", color: "#FF004F" }} />
                    NEXT: NYABUGOGO HUB
                  </span>
                  <span
                    className="text-emerald-400 font-mono font-bold uppercase"
                    style={{ fontSize: "clamp(5px, 1.1vw, 8px)" }}
                  >
                    LIVE • 1080p
                  </span>
                </div>

              </div>
              {/* END Screen Overlay */}

              {/* ── Drag-to-Upload Hint (bottom bar) ── */}
              <div className="absolute bottom-4 inset-x-0 flex justify-center z-20 pointer-events-none">
                <div
                  className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold backdrop-blur-md border transition-all duration-300 ${
                    isDragging
                      ? "bg-[#FF004F] text-white border-[#FF004F]"
                      : "bg-black/70 text-slate-300 border-white/20"
                  }`}
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>{isDragging ? "Drop To Load On Screen" : "Click or Drag Your Ad Poster Here"}</span>
                </div>
              </div>

              {/* Night/Day pill — top right */}
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); setNight(!night); }}
                className="absolute top-4 right-4 z-30 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/70 border border-white/20 text-[10px] font-bold text-white hover:bg-white hover:text-black transition-colors cursor-pointer backdrop-blur-md"
              >
                {night ? <Moon className="w-3 h-3 text-cyan-400" /> : <Sun className="w-3 h-3 text-amber-400" />}
                <span>{night ? "Night Commute" : "Day Commute"}</span>
              </button>

            </div>
            {/* END Bus Photo Container */}

            <p className="text-xs text-slate-500 text-center">
              Simulated 21.5&rdquo; FHD Commercial Transit Display · Accelerate Media Network · Kigali 2026
            </p>
          </div>

          {/* ════════════════════════════════════════════════════════
              RIGHT: Controls Panel
              ════════════════════════════════════════════════════════ */}
          <div className="lg:col-span-5 rounded-[2.5rem] bg-[#0A0F1E] border border-white/15 shadow-2xl p-7 sm:p-9 flex flex-col space-y-7">

            {/* Header */}
            <div>
              <span className="text-[10px] font-black text-[#FF004F] uppercase tracking-[0.25em]">
                Interactive Advertiser Tool
              </span>
              <h3
                className="text-2xl sm:text-3xl font-black text-white uppercase mt-1 leading-tight"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                Preview Your Campaign
              </h3>
              <p className="text-xs text-slate-400 mt-1.5">
                Choose a style, type your brand message live, or upload your artwork — watch it appear inside the Kigali bus screen in real time.
              </p>
            </div>

            {/* ── Mode Tabs ── */}
            <div className="grid grid-cols-3 gap-1 p-1 rounded-2xl bg-white/[0.05] border border-white/10 text-xs font-bold">
              {(["styles", "type", "upload"] as Tab[]).map((t) => {
                const labels: Record<Tab, string> = { styles: "Styles", type: "Type Brand", upload: "Upload Ad" };
                const icons: Record<Tab, React.ReactNode> = {
                  styles: <Sparkles className="w-3 h-3" />,
                  type: <RefreshCw className="w-3 h-3" />,
                  upload: <Upload className="w-3 h-3" />,
                };
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => {
                      if (t === "upload") {
                        fileInputRef.current?.click();
                      } else {
                        setTab(t);
                        if (t === "type" && !headline) {
                          setBrandName("Your Company Name");
                          setHeadline("YOUR ADVERTISING\nMESSAGE HERE");
                          setSubhead("Reach 850,000+ captive commuters on Kigali's busiest routes.");
                          setCta("Learn More");
                        }
                      }
                    }}
                    className={`py-2 px-1 rounded-xl transition-all flex items-center justify-center gap-1 cursor-pointer ${
                      tab === t
                        ? "bg-white text-black font-black shadow-md"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {icons[t]}
                    <span className="hidden sm:inline">{labels[t]}</span>
                  </button>
                );
              })}
            </div>

            {/* Hidden file input */}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
            />

            {/* ── TAB: Campaign Styles ── */}
            {tab === "styles" && (
              <div className="space-y-2 flex-1 overflow-y-auto">
                {STYLES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveStyle(s)}
                    className={`w-full text-left p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      activeStyle.id === s.id
                        ? "bg-white/10 border-white"
                        : "bg-white/[0.03] border-white/10 hover:bg-white/[0.06]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {/* Color swatch */}
                      <span
                        className="w-5 h-5 rounded-full border border-white/30 shrink-0"
                        style={{ backgroundColor: s.accentHex }}
                      />
                      <div>
                        <div className="text-xs font-black uppercase text-white" style={{ fontFamily: "Montserrat, sans-serif" }}>
                          {s.label}
                        </div>
                        <div className="text-[10px] text-slate-400">{s.category}</div>
                      </div>
                    </div>
                    <span
                      className="w-3 h-3 rounded-full border border-white/40 shrink-0"
                      style={{ backgroundColor: activeStyle.id === s.id ? "#FF004F" : "transparent" }}
                    />
                  </button>
                ))}
              </div>
            )}

            {/* ── TAB: Type Your Brand ── */}
            {tab === "type" && (
              <div className="space-y-3 flex-1">
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-wider">
                  Live Brand Editor — updates the screen instantly:
                </div>
                <input
                  type="text"
                  placeholder="Brand / Company Name"
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/15 text-white text-sm placeholder:text-slate-600 focus:outline-none focus:border-[#FF004F]"
                />
                <input
                  type="text"
                  placeholder="Main Headline (e.g. LAUNCHING ACROSS KIGALI)"
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/15 text-white text-sm placeholder:text-slate-600 focus:outline-none focus:border-[#FF004F]"
                />
                <input
                  type="text"
                  placeholder="Subtext / Offer (e.g. 20% off with code KIGALI)"
                  value={subhead}
                  onChange={(e) => setSubhead(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/15 text-white text-sm placeholder:text-slate-600 focus:outline-none focus:border-[#FF004F]"
                />
                <input
                  type="text"
                  placeholder="Call-To-Action (e.g. Download App, Dial *123#)"
                  value={cta}
                  onChange={(e) => setCta(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/15 text-white text-sm placeholder:text-slate-600 focus:outline-none focus:border-[#FF004F]"
                />
                {/* Accent Color */}
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Brand Colour:</span>
                  <div className="flex items-center gap-2">
                    {ACCENT_OPTIONS.map((hex) => (
                      <button
                        key={hex}
                        type="button"
                        onClick={() => setAccentHex(hex)}
                        className="w-5 h-5 rounded-full border-2 transition-transform hover:scale-125 cursor-pointer"
                        style={{
                          backgroundColor: hex,
                          borderColor: accentHex === hex ? "#FF004F" : "rgba(255,255,255,0.2)",
                        }}
                        title={hex}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ── TAB: Upload Ad ── */}
            {tab === "upload" && (
              <div className="flex-1 space-y-3">
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-wider">
                  Uploaded Creative:
                </div>
                <div className="p-5 rounded-2xl bg-white/[0.04] border-2 border-dashed border-white/20 text-center space-y-3">
                  {uploadedImg ? (
                    <>
                      <p className="text-xs text-emerald-400 font-bold">
                        ✓ Your poster is live on the in-bus screen!
                      </p>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={uploadedImg} alt="Uploaded" className="w-full h-20 object-cover rounded-xl opacity-70" />
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white text-xs font-bold uppercase hover:bg-white hover:text-black transition-all cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        Replace Image
                      </button>
                    </>
                  ) : (
                    <>
                      <Upload className="w-8 h-8 text-slate-500 mx-auto" />
                      <p className="text-xs text-slate-400">Upload your 16:9 ad poster or creative</p>
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FF004F] text-white text-xs font-black uppercase tracking-wider hover:bg-white hover:text-black transition-all cursor-pointer"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        Choose File
                      </button>
                      <p className="text-[10px] text-slate-600">
                        JPEG, PNG or GIF · Recommended 1920×1080
                      </p>
                    </>
                  )}
                </div>

                {/* Optional brand name even in upload mode */}
                <input
                  type="text"
                  placeholder="Brand Name (optional — for WhatsApp message)"
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/15 text-white text-sm placeholder:text-slate-600 focus:outline-none focus:border-[#FF004F]"
                />
              </div>
            )}

            {/* ── Action Buttons ── */}
            <div className="space-y-3 pt-2 border-t border-white/10">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white font-black text-xs uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 transition-all"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                <MessageCircle className="w-4 h-4" />
                <span>Enquire About This Screen Space</span>
              </a>

              <a
                href="#get-on-board"
                className="w-full py-3.5 rounded-full bg-white hover:bg-[#FF004F] text-black hover:text-white font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                <span>Book Kigali Fleet Space Now</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

          </div>
          {/* END Right Panel */}

        </div>
      </div>
    </section>
  );
}
