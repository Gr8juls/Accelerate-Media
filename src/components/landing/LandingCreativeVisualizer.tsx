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
  X,
} from "lucide-react";

/* ─── Generic campaign style templates ─── */
interface Style {
  id: string;
  label: string;
  tag: string;
  headline: string;
  cta: string;
  bg: string;
  accent: string;
}

const STYLES: Style[] = [
  {
    id: "default",
    label: "Your Brand Here",
    tag: "AVAILABLE NOW",
    headline: "YOUR BRAND\nHERE",
    cta: "Reserve This Space",
    bg: "from-[#1a000a] via-[#8B0028] to-[#1a000a]",
    accent: "#FF004F",
  },
  {
    id: "launch",
    label: "Product Launch",
    tag: "NEW IN KIGALI",
    headline: "LAUNCHING\nACROSS KIGALI",
    cta: "Discover More",
    bg: "from-[#0A0A1A] via-[#1E1B4B] to-[#0A0A1A]",
    accent: "#38BDF8",
  },
  {
    id: "app",
    label: "App & QR Code",
    tag: "SCAN ON BOARD",
    headline: "DOWNLOAD\nOUR APP TODAY",
    cta: "Scan to Download",
    bg: "from-[#022C22] via-[#064E3B] to-[#022C22]",
    accent: "#34D399",
  },
  {
    id: "promo",
    label: "Retail Promotion",
    tag: "COMMUTER EXCLUSIVE",
    headline: "20% OFF\nTHIS WEEK ONLY",
    cta: "Show Ad In-Store",
    bg: "from-[#291505] via-[#78350F] to-[#291505]",
    accent: "#FBBF24",
  },
  {
    id: "trust",
    label: "Corporate Awareness",
    tag: "ENTERPRISE BRAND",
    headline: "TRUSTED\nACROSS KIGALI",
    cta: "Partner With Us",
    bg: "from-[#0F172A] via-[#1E1B4B] to-[#0F172A]",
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
  const [cta, setCta]             = useState("");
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
    e.preventDefault(); setIsDragging(false);
    if (e.dataTransfer.files?.[0]) processFile(e.dataTransfer.files[0]);
  };

  const isUpload = tab === "upload" && Boolean(uploadedImg);
  const isType   = tab === "type";

  const dispHeadline = isType && headline.trim() ? headline.trim() : activeStyle.headline;
  const dispCta      = isType && cta.trim()      ? cta.trim()      : activeStyle.cta;
  const dispTag      = isType && brandName.trim() ? brandName.toUpperCase() : activeStyle.tag;
  const dispAccent   = isType ? accentHex : activeStyle.accent;
  const dispBg       = isType ? "from-[#0F172A] via-[#1E293B] to-[#0A0E1A]" : activeStyle.bg;

  const activeBrand = (isType || isUpload) && brandName.trim() ? brandName.trim() : "YOUR BRAND HERE";

  const waLink = `https://wa.me/250796883398?text=${encodeURIComponent(
    `Hello Accelerate Media Rwanda, I just previewed my creative for "${activeBrand}" in your In-Bus Screen Visualizer and would like to inquire about reserving screen space on Kigali bus routes.`
  )}`;

  /*
    ─── SCREEN OVERLAY COORDINATES ───────────────────────────────
    Source image: 1024×878 px
    Container aspect-ratio: 1024/878 (pixel-accurate mapping)

    The overhead screen inner display area:
      left edge  ≈ 295px → 28.8%
      right edge ≈ 725px → 70.8%  → width:  42.0%
      top edge   ≈  80px →  9.1%
      bottom edge≈ 290px → 33.0%  → height: 23.9%
    ────────────────────────────────────────────────────────────────
  */

  return (
    <section id="creative-visualizer" className="py-24 md:py-32 bg-[#060913] relative overflow-hidden">

      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-[#FF004F]/10 rounded-full blur-[200px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-14">

        {/* ─── Header ─── */}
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
            Upload your ad creative or type your campaign message — watch it appear live on
            Rwanda&apos;s first in-bus digital screen, exactly as your audience sees it.
          </p>
        </div>

        {/* ─── Main Two-Column Layout ─── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

          {/*
            ════════════════════════════════════════════════════════
            LEFT — Real Bus Interior Photo + Screen Overlay
            ════════════════════════════════════════════════════════
          */}
          <div className="lg:col-span-7">
            <div
              className={`relative w-full overflow-hidden rounded-[2rem] border-2 shadow-2xl select-none transition-all duration-300 ${
                isDragging
                  ? "border-[#FF004F] shadow-[0_0_60px_rgba(255,0,79,0.4)]"
                  : "border-white/15"
              }`}
              style={{ aspectRatio: "1024 / 878" }}
              onDrop={onDrop}
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
            >

              {/* ── Full Brightness Bus Interior Photo ── */}
              <Image
                src="/bus-interior-your-brand.jpg"
                alt="Inside Kigali bus — passengers viewing overhead digital screen"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 60vw"
                className={`object-cover object-center pointer-events-none transition-all duration-700 ${
                  night ? "brightness-[0.6] saturate-75" : "brightness-100"
                }`}
              />

              {night && (
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/40 via-transparent to-blue-950/20 pointer-events-none" />
              )}

              {/*
                ══════════════════════════════════════════════════════
                SCREEN OVERLAY — sits precisely on the overhead display
                in the photograph. The container aspect-ratio matches
                the image exactly so these percentages are pixel-accurate.
                ══════════════════════════════════════════════════════
              */}
              <div
                className="absolute z-20 overflow-hidden cursor-pointer"
                style={{
                  left:   "28.8%",
                  top:    "9.1%",
                  width:  "42.0%",
                  height: "23.9%",
                  borderRadius: "3px",
                }}
                onClick={() => fileRef.current?.click()}
              >
                {/* Subtle glass reflection sheen */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.06] to-transparent z-30 pointer-events-none" />

                {isUpload ? (
                  /* ── UPLOAD MODE: user's creative fills the screen ── */
                  <div className="relative w-full h-full bg-black">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={uploadedImg!}
                      alt="Your brand creative"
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
                    >
                      <X className="w-3 h-3 text-white" />
                    </button>
                  </div>
                ) : (
                  /* ── STYLES / TYPE MODE: dynamic brand canvas ── */
                  <div
                    className={`relative w-full h-full bg-gradient-to-r ${dispBg} flex items-center justify-center overflow-hidden`}
                  >
                    {/* Animated neon accent glow (like the red wave in the photo) */}
                    <div
                      className="absolute inset-0 opacity-30 pointer-events-none"
                      style={{
                        background: `radial-gradient(ellipse 80% 60% at 50% 50%, ${dispAccent}44, transparent)`,
                      }}
                    />
                    {/* Flowing wave accent lines */}
                    <div
                      className="absolute w-[140%] h-[50%] top-[15%] -left-[20%] opacity-20 pointer-events-none"
                      style={{
                        background: `linear-gradient(135deg, transparent 30%, ${dispAccent}33 45%, transparent 55%, ${dispAccent}22 65%, transparent 80%)`,
                        transform: "rotate(-5deg)",
                      }}
                    />

                    {/* Text content */}
                    <div className="relative z-10 text-center px-[8%]">
                      <div
                        className="text-white font-black uppercase whitespace-pre-line leading-none"
                        style={{
                          fontFamily: "Montserrat, sans-serif",
                          fontSize: "clamp(10px, 3.5vw, 28px)",
                          lineHeight: 1.15,
                          textShadow: `0 0 30px ${dispAccent}66, 0 2px 10px rgba(0,0,0,0.8)`,
                        }}
                      >
                        {dispHeadline}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* ── Day / Night Toggle ── */}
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

              {/* ── Upload Hint (bottom) ── */}
              <div className="absolute bottom-4 inset-x-0 flex justify-center z-30 pointer-events-none">
                <div className={`flex items-center gap-2 px-5 py-2 rounded-full text-xs font-bold backdrop-blur-md border transition-all ${
                  isDragging
                    ? "bg-[#FF004F] text-white border-[#FF004F]"
                    : "bg-black/70 text-slate-300 border-white/25"
                }`}>
                  <Upload className="w-3.5 h-3.5" />
                  <span>{isDragging ? "Drop to load on screen" : "Click screen or drag your ad poster here"}</span>
                </div>
              </div>

            </div>

            <p className="text-xs text-slate-500 text-center mt-3">
              Actual passenger perspective · 21.5&rdquo; FHD transit display · Accelerate Media Network · Kigali 2026
            </p>
          </div>

          {/*
            ════════════════════════════════════════════════════════
            RIGHT — Interactive Controls Panel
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
                Choose a campaign style, type your brand live, or upload your artwork —
                watch it appear on the overhead screen inside the bus.
              </p>
            </div>

            {/* ── Mode Tabs ── */}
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
                      if (t === "type" && !headline) {
                        setBrandName("Your Company");
                        setHeadline("YOUR BRAND\nMESSAGE HERE");
                        setCta("Learn More");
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

            {/* ── Campaign Styles ── */}
            {tab === "styles" && (
              <div className="space-y-2.5 flex-1">
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-wider">
                  Select a campaign format:
                </div>
                {STYLES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveStyle(s)}
                    className={`w-full text-left px-4 py-3 rounded-2xl border transition-all cursor-pointer flex items-center gap-3 ${
                      activeStyle.id === s.id
                        ? "bg-white/10 border-white"
                        : "bg-white/[0.03] border-white/10 hover:bg-white/[0.06]"
                    }`}
                  >
                    <span className="w-5 h-5 rounded-full border border-white/30 shrink-0" style={{ backgroundColor: s.accent }} />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-black uppercase text-white truncate" style={{ fontFamily: "Montserrat, sans-serif" }}>{s.label}</div>
                      <div className="text-[10px] text-slate-400">{s.tag}</div>
                    </div>
                    <span className="w-3 h-3 rounded-full border border-white/40 shrink-0" style={{ backgroundColor: activeStyle.id === s.id ? "#FF004F" : "transparent" }} />
                  </button>
                ))}
              </div>
            )}

            {/* ── Type Brand ── */}
            {tab === "type" && (
              <div className="space-y-3 flex-1">
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-wider">
                  Live Brand Editor — updates screen instantly:
                </div>
                {[
                  { ph: "Brand / Company Name",                         val: brandName, set: setBrandName },
                  { ph: "Main Headline (e.g. YOUR BRAND LAUNCHES NOW)", val: headline,  set: setHeadline  },
                  { ph: "Call-to-Action (e.g. Download App)",           val: cta,       set: setCta       },
                ].map(({ ph, val, set }) => (
                  <input
                    key={ph}
                    type="text"
                    placeholder={ph}
                    value={val}
                    onChange={(e) => set(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/15 text-white text-sm placeholder:text-slate-600 focus:outline-none focus:border-[#FF004F]"
                  />
                ))}
                <div className="flex items-center gap-3 pt-1">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider shrink-0">Brand Colour:</span>
                  <div className="flex gap-2">
                    {ACCENT_OPTS.map((hex) => (
                      <button
                        key={hex}
                        type="button"
                        onClick={() => setAccentHex(hex)}
                        className="w-5 h-5 rounded-full border-2 cursor-pointer transition-transform hover:scale-125"
                        style={{ backgroundColor: hex, borderColor: accentHex === hex ? "#FF004F" : "rgba(255,255,255,0.2)" }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ── Upload ── */}
            {tab === "upload" && (
              <div className="flex-1 space-y-3">
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Your Uploaded Creative:</div>
                <div className="p-5 rounded-2xl bg-white/[0.04] border-2 border-dashed border-white/20 text-center space-y-3">
                  {uploadedImg ? (
                    <>
                      <p className="text-xs text-emerald-400 font-bold">✓ Your creative is live on the bus screen!</p>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={uploadedImg} alt="Uploaded" className="w-full h-20 object-cover rounded-xl opacity-80" />
                      <button type="button" onClick={() => fileRef.current?.click()}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white text-xs font-bold uppercase hover:bg-white hover:text-black transition-all cursor-pointer">
                        <RefreshCw className="w-3.5 h-3.5" /> Replace Image
                      </button>
                    </>
                  ) : (
                    <>
                      <Upload className="w-8 h-8 text-slate-500 mx-auto" />
                      <p className="text-xs text-slate-400">Upload your 16:9 ad poster or creative</p>
                      <button type="button" onClick={() => fileRef.current?.click()}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FF004F] text-white text-xs font-black uppercase tracking-wider hover:bg-white hover:text-black transition-all cursor-pointer">
                        <Upload className="w-3.5 h-3.5" /> Choose File
                      </button>
                      <p className="text-[10px] text-slate-600">JPEG, PNG or GIF · Recommended 1920×1080</p>
                    </>
                  )}
                </div>
                <input
                  type="text"
                  placeholder="Your Brand Name (optional)"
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
                className="w-full py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                <MessageCircle className="w-4 h-4" />
                Enquire About This Screen Space
              </a>
              <a
                href="#get-on-board"
                className="w-full py-3.5 rounded-full bg-white hover:bg-[#FF004F] text-black hover:text-white font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                Book Kigali Fleet Space Now
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
