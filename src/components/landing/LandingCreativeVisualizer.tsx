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
  RefreshCw,
  X,
} from "lucide-react";

/* ─── Generic campaign style templates ─── */
interface Style {
  id: string;
  label: string;
  tag: string;
  headlineTop: string;
  headlineBottom: string;
  accent: string;
}

const STYLES: Style[] = [
  {
    id: "default",
    label: "Original — Your Brand Here",
    tag: "AUTHENTIC TERMINAL DISPLAY",
    headlineTop: "YOUR BRAND",
    headlineBottom: "HERE",
    accent: "#FF004F",
  },
  {
    id: "launch",
    label: "Product Launch",
    tag: "NEW IN KIGALI",
    headlineTop: "LAUNCHING ACROSS",
    headlineBottom: "KIGALI",
    accent: "#38BDF8",
  },
  {
    id: "app",
    label: "App & QR Promotion",
    tag: "SCAN ON BOARD",
    headlineTop: "DOWNLOAD OUR APP",
    headlineBottom: "TODAY",
    accent: "#34D399",
  },
  {
    id: "promo",
    label: "Retail Promotion",
    tag: "COMMUTER EXCLUSIVE",
    headlineTop: "SPECIAL OFFER",
    headlineBottom: "THIS WEEK ONLY",
    accent: "#FBBF24",
  },
  {
    id: "trust",
    label: "Corporate Awareness",
    tag: "ENTERPRISE BRAND",
    headlineTop: "KIGALI'S TRUSTED",
    headlineBottom: "MARKET LEADER",
    accent: "#A78BFA",
  },
];

type Tab = "styles" | "type" | "upload";
const ACCENT_OPTS = ["#FF004F", "#38BDF8", "#FBBF24", "#34D399", "#A78BFA", "#FFFFFF"];

export default function LandingCreativeVisualizer() {
  const [activeStyle, setActiveStyle] = useState<Style>(STYLES[0]);
  const [tab, setTab]                 = useState<Tab>("styles");
  const [uploadedImg, setUploadedImg] = useState<string | null>(null);
  const [night, setNight]             = useState(false);
  const [isDragging, setIsDragging]   = useState(false);

  const [brandName, setBrandName] = useState("");
  const [headline, setHeadline]   = useState("");
  const [accentHex, setAccentHex] = useState("#FF004F");

  const fileRef = useRef<HTMLInputElement>(null);

  const processFile = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) return;
    setUploadedImg(URL.createObjectURL(file));
    setTab("upload");
  }, []);

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) processFile(e.target.files[0]);
  };
  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files?.[0]) processFile(e.dataTransfer.files[0]);
  };

  const isUpload = tab === "upload" && Boolean(uploadedImg);
  const isType   = tab === "type";
  const hasCustomTyped = isType && (Boolean(brandName.trim()) || Boolean(headline.trim()));
  const isStyleModified = tab === "styles" && activeStyle.id !== "default";

  // If on default style and nothing typed or uploaded, show the 100% original photo screen!
  const showCustomOverlay = isUpload || hasCustomTyped || isStyleModified;

  const dispTop = isType && brandName.trim()
    ? brandName.trim().toUpperCase()
    : activeStyle.headlineTop;

  const dispBottom = isType && headline.trim()
    ? headline.trim().toUpperCase()
    : activeStyle.headlineBottom;

  const dispAccent = isType ? accentHex : activeStyle.accent;

  const activeBrandName =
    isUpload
      ? "Uploaded Creative"
      : isType && brandName.trim()
      ? brandName.trim()
      : isStyleModified
      ? activeStyle.label
      : "YOUR BRAND HERE";

  const waLink = `https://wa.me/250796883398?text=${encodeURIComponent(
    `Hello Accelerate Media Rwanda, I just tested the In-Bus Screen Visualizer for "${activeBrandName}" and would like to inquire about reserving advertising space on Kigali bus routes.`
  )}`;

  return (
    <section id="creative-visualizer" className="py-24 md:py-32 bg-[#060913] relative overflow-hidden">

      {/* Ambient background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-[#FF004F]/10 rounded-full blur-[200px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-14">

        {/* ─── Section Header ─── */}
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
            Rwanda&apos;s first in-bus digital screen network. Upload your ad creative or type your campaign message to see it live on the overhead screen inside the bus.
          </p>
        </div>

        {/* ─── Main Interactive Two-Column Grid ─── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

          {/*
            ════════════════════════════════════════════════════════
            LEFT: Real Bus Interior Photo + Pixel-Accurate Screen Overlay
            Image resolution: 1024 × 878 px (aspect 1024 / 878)
            Screen Inner Display Measured Pixels:
              left: 350px  →  34.18%
              top:   89px  →  10.14%
              width: 318px →  31.05%
              height: 173px→  19.70%
            ════════════════════════════════════════════════════════
          */}
          <div className="lg:col-span-7">
            <div
              className={`relative w-full overflow-hidden rounded-[2rem] border-2 shadow-2xl select-none transition-all duration-300 ${
                isDragging
                  ? "border-[#FF004F] shadow-[0_0_60px_rgba(255,0,79,0.5)] scale-[1.01]"
                  : "border-white/15"
              }`}
              style={{ aspectRatio: "1024 / 878" }}
              onDrop={onDrop}
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
            >

              {/* ── Authentic Full-Resolution Bus Interior Photo ── */}
              <Image
                src="/bus-interior-your-brand.jpg"
                alt="Inside Kigali municipal bus — overhead digital screen view"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 60vw"
                className={`object-cover object-center pointer-events-none transition-all duration-700 ${
                  night ? "brightness-[0.65] saturate-75" : "brightness-100"
                }`}
              />

              {/* Night Commute Ambient Tint */}
              {night && (
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/40 via-transparent to-blue-950/30 pointer-events-none" />
              )}

              {/*
                ══════════════════════════════════════════════════════
                DYNAMIC SCREEN OVERLAY
                Sits precisely inside the monitor bezel:
                  left: 34.18%, top: 10.14%, width: 31.05%, height: 19.70%
                When on default, this is hidden so the original photo shows 100% naturally!
                ══════════════════════════════════════════════════════
              */}
              {showCustomOverlay && (
                <div
                  className="absolute z-20 overflow-hidden cursor-pointer rounded-[2px]"
                  style={{
                    left:   "34.18%",
                    top:    "10.14%",
                    width:  "31.05%",
                    height: "19.70%",
                    boxShadow: `0 0 25px ${dispAccent}40, inset 0 0 15px rgba(0,0,0,0.8)`,
                  }}
                  onClick={() => fileRef.current?.click()}
                >
                  {/* Glass sheen / reflection reflection */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.08] to-transparent z-30 pointer-events-none" />

                  {isUpload ? (
                    /* ── UPLOAD MODE: Custom Image ── */
                    <div className="relative w-full h-full bg-black">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={uploadedImg!}
                        alt="Uploaded brand creative"
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setUploadedImg(null);
                          setTab("styles");
                        }}
                        className="absolute top-1 right-1 z-40 w-5 h-5 rounded-full bg-black/80 border border-white/30 flex items-center justify-center hover:bg-[#FF004F] transition-colors cursor-pointer"
                        title="Remove image"
                      >
                        <X className="w-3 h-3 text-white" />
                      </button>
                    </div>
                  ) : (
                    /* ── TYPED OR SELECTED STYLE: Matches the original visual aesthetic ── */
                    <div className="relative w-full h-full bg-[#070709] flex flex-col items-center justify-center overflow-hidden">
                      {/* Deep red/accent ambient vignette glow */}
                      <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          background: `radial-gradient(ellipse 90% 70% at 50% 60%, ${dispAccent}55 0%, #1a0208 60%, #050507 100%)`,
                        }}
                      />

                      {/* Glowing energy wave line (like the original visual) */}
                      <div
                        className="absolute w-[160%] h-[35%] bottom-[12%] -left-[30%] pointer-events-none blur-[0.5px]"
                        style={{
                          background: `radial-gradient(ellipse 100% 60% at 50% 50%, ${dispAccent}99 0%, transparent 70%)`,
                          transform: "rotate(-4deg)",
                        }}
                      />
                      <div
                        className="absolute w-[140%] h-[1px] bottom-[28%] -left-[20%] pointer-events-none"
                        style={{
                          background: `linear-gradient(90deg, transparent 10%, ${dispAccent} 50%, transparent 90%)`,
                          boxShadow: `0 0 10px ${dispAccent}`,
                          transform: "rotate(-3deg)",
                        }}
                      />

                      {/* Text content matching original typography */}
                      <div className="relative z-10 text-center px-2 space-y-0.5">
                        <div
                          className="text-white font-black uppercase tracking-tight"
                          style={{
                            fontFamily: "Montserrat, sans-serif",
                            fontSize: "clamp(9px, 1.9vw, 19px)",
                            lineHeight: 1.05,
                            textShadow: "0 2px 10px rgba(0,0,0,0.9)",
                          }}
                        >
                          {dispTop}
                        </div>
                        <div
                          className="font-black uppercase tracking-tight"
                          style={{
                            fontFamily: "Montserrat, sans-serif",
                            fontSize: "clamp(9px, 2.1vw, 21px)",
                            lineHeight: 1.05,
                            color: dispAccent,
                            textShadow: `0 0 16px ${dispAccent}, 0 2px 8px rgba(0,0,0,0.9)`,
                          }}
                        >
                          {dispBottom}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* ── Click Target on the screen (when in default mode) ── */}
              {!showCustomOverlay && (
                <div
                  className="absolute z-20 cursor-pointer rounded-[2px] transition-all hover:ring-2 hover:ring-[#FF004F]/60"
                  style={{
                    left:   "34.18%",
                    top:    "10.14%",
                    width:  "31.05%",
                    height: "19.70%",
                  }}
                  onClick={() => fileRef.current?.click()}
                  title="Click to upload your ad poster on this screen"
                />
              )}

              {/* ── Day / Night Commute Toggle Button ── */}
              <button
                type="button"
                onClick={() => setNight(!night)}
                className="absolute top-4 right-4 z-30 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/70 border border-white/20 text-[10px] font-bold text-white hover:bg-white hover:text-black transition-colors cursor-pointer backdrop-blur-md"
              >
                {night
                  ? <><Moon className="w-3.5 h-3.5 text-cyan-400" /><span>Night Commute</span></>
                  : <><Sun  className="w-3.5 h-3.5 text-amber-400"/><span>Day Commute</span></>
                }
              </button>

              {/* ── Drag & Drop / Upload Hint ── */}
              <div className="absolute bottom-4 inset-x-0 flex justify-center z-30 pointer-events-none">
                <div className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold backdrop-blur-md border transition-all ${
                  isDragging
                    ? "bg-[#FF004F] text-white border-[#FF004F]"
                    : "bg-black/70 text-slate-300 border-white/20"
                }`}>
                  <Upload className="w-3.5 h-3.5 text-[#FF004F]" />
                  <span>{isDragging ? "Drop to load on screen" : "Click screen or drag ad poster here"}</span>
                </div>
              </div>

            </div>

            <p className="text-xs text-slate-500 text-center mt-3">
              Actual passenger perspective · 21.5&rdquo; commercial transit display · Accelerate Media Network
            </p>
          </div>

          {/*
            ════════════════════════════════════════════════════════
            RIGHT: Advertiser Interactive Sandbox
            ════════════════════════════════════════════════════════
          */}
          <div className="lg:col-span-5 rounded-[2.5rem] bg-[#0A0F1E] border border-white/15 shadow-2xl p-7 sm:p-9 flex flex-col space-y-6">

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
                Upload your ad poster or type your brand name — see how your creative captures captive commuter attention across Kigali.
              </p>
            </div>

            {/* ── Mode Switcher Tabs ── */}
            <div className="grid grid-cols-3 gap-1 p-1 rounded-2xl bg-white/[0.05] border border-white/10">
              {(["styles", "type", "upload"] as Tab[]).map((t) => {
                const labels: Record<Tab, string> = { styles: "Styles", type: "Type Brand", upload: "Upload Ad" };
                const icons: Record<Tab, React.ReactNode> = {
                  styles: <Sparkles  className="w-3.5 h-3.5" />,
                  type:   <RefreshCw className="w-3.5 h-3.5" />,
                  upload: <Upload    className="w-3.5 h-3.5" />,
                };
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => {
                      if (t === "upload") { fileRef.current?.click(); return; }
                      setTab(t);
                      if (t === "type" && !brandName) {
                        setBrandName("YOUR BRAND");
                        setHeadline("ACROSS KIGALI");
                      }
                    }}
                    className={`py-2.5 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer text-xs font-bold ${
                      tab === t ? "bg-white text-black font-black shadow-md" : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {icons[t]}
                    <span>{labels[t]}</span>
                  </button>
                );
              })}
            </div>

            <input type="file" ref={fileRef} onChange={onFileChange} accept="image/*" className="hidden" />

            {/* ── TAB 1: Campaign Styles ── */}
            {tab === "styles" && (
              <div className="space-y-2 flex-1">
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-wider">
                  Select a template:
                </div>
                {STYLES.map((s) => {
                  const isSelected = activeStyle.id === s.id && !uploadedImg;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        setActiveStyle(s);
                        setUploadedImg(null);
                      }}
                      className={`w-full text-left px-4 py-3 rounded-2xl border transition-all cursor-pointer flex items-center gap-3 ${
                        isSelected
                          ? "bg-white/10 border-white"
                          : "bg-white/[0.03] border-white/10 hover:bg-white/[0.06]"
                      }`}
                    >
                      <span
                        className="w-4 h-4 rounded-full border border-white/30 shrink-0"
                        style={{ backgroundColor: s.accent }}
                      />
                      <div className="flex-1 min-w-0">
                        <div
                          className="text-xs font-black uppercase text-white truncate"
                          style={{ fontFamily: "Montserrat, sans-serif" }}
                        >
                          {s.label}
                        </div>
                        <div className="text-[10px] text-slate-400">{s.tag}</div>
                      </div>
                      <span
                        className="w-3 h-3 rounded-full border border-white/40 shrink-0"
                        style={{ backgroundColor: isSelected ? "#FF004F" : "transparent" }}
                      />
                    </button>
                  );
                })}
              </div>
            )}

            {/* ── TAB 2: Type Brand ── */}
            {tab === "type" && (
              <div className="space-y-3 flex-1">
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-wider">
                  Live Brand Editor — updates screen instantly:
                </div>

                <div className="space-y-2">
                  <input
                    type="text"
                    placeholder="Brand Name (e.g. YOUR BRAND / ACME)"
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/15 text-white text-sm placeholder:text-slate-600 focus:outline-none focus:border-[#FF004F]"
                  />

                  <input
                    type="text"
                    placeholder="Tagline or Headline (e.g. HERE / LAUNCHING NOW)"
                    value={headline}
                    onChange={(e) => setHeadline(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/15 text-white text-sm placeholder:text-slate-600 focus:outline-none focus:border-[#FF004F]"
                  />
                </div>

                <div className="flex items-center gap-3 pt-1">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider shrink-0">
                    Accent Glow:
                  </span>
                  <div className="flex gap-2">
                    {ACCENT_OPTS.map((hex) => (
                      <button
                        key={hex}
                        type="button"
                        onClick={() => setAccentHex(hex)}
                        className="w-5 h-5 rounded-full border-2 cursor-pointer transition-transform hover:scale-125"
                        style={{
                          backgroundColor: hex,
                          borderColor: accentHex === hex ? "#FF004F" : "rgba(255,255,255,0.2)",
                        }}
                      />
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setBrandName("");
                    setHeadline("");
                    setTab("styles");
                    setActiveStyle(STYLES[0]);
                  }}
                  className="text-[11px] text-slate-400 hover:text-white underline pt-1 cursor-pointer"
                >
                  Reset to Original Visual
                </button>
              </div>
            )}

            {/* ── TAB 3: Upload ── */}
            {tab === "upload" && (
              <div className="flex-1 space-y-3">
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-wider">
                  Your Uploaded Ad Artwork:
                </div>
                <div className="p-5 rounded-2xl bg-white/[0.04] border-2 border-dashed border-white/20 text-center space-y-3">
                  {uploadedImg ? (
                    <>
                      <p className="text-xs text-emerald-400 font-bold">
                        ✓ Your ad is live on the bus screen!
                      </p>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={uploadedImg}
                        alt="Uploaded"
                        className="w-full h-20 object-cover rounded-xl opacity-85"
                      />
                      <button
                        type="button"
                        onClick={() => fileRef.current?.click()}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white text-xs font-bold uppercase hover:bg-white hover:text-black transition-all cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        Replace Image
                      </button>
                    </>
                  ) : (
                    <>
                      <Upload className="w-8 h-8 text-slate-500 mx-auto" />
                      <p className="text-xs text-slate-400">
                        Upload your 16:9 poster or flyer artwork
                      </p>
                      <button
                        type="button"
                        onClick={() => fileRef.current?.click()}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FF004F] text-white text-xs font-black uppercase tracking-wider hover:bg-white hover:text-black transition-all cursor-pointer"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        Choose File
                      </button>
                      <p className="text-[10px] text-slate-600">
                        JPEG or PNG · Fits right inside the bus screen
                      </p>
                    </>
                  )}
                </div>
              </div>
            )}

            {/* ── Direct Action Buttons ── */}
            <div className="space-y-3 pt-2 border-t border-white/10">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                <MessageCircle className="w-4 h-4" />
                <span>Enquire On WhatsApp About This Space</span>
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
