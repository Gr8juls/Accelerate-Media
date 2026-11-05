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
  MapPin,
} from "lucide-react";

/* ─── Generic campaign style templates (no brand names) ─── */
interface Style {
  id: string;
  label: string;
  tag: string;
  headline: string;
  sub: string;
  cta: string;
  bg: string;
  accent: string;
}

const STYLES: Style[] = [
  {
    id: "default",
    label: "Your Brand Here",
    tag: "AVAILABLE NOW",
    headline: "YOUR\nBRAND\nHERE",
    sub: "25–45 mins captive commuter attention across all Kigali bus corridors.",
    cta: "Reserve This Space",
    bg: "from-[#FF004F] via-[#8B0028] to-[#1a000a]",
    accent: "#FFFFFF",
  },
  {
    id: "launch",
    label: "Product Launch",
    tag: "NEW IN KIGALI",
    headline: "LAUNCHING\nACROSS\nKIGALI",
    sub: "Be seen by 850,000+ monthly commuters across every major city corridor.",
    cta: "Discover More →",
    bg: "from-[#1E3A8A] via-[#1E1B4B] to-[#0A0A1A]",
    accent: "#38BDF8",
  },
  {
    id: "app",
    label: "App & QR Code",
    tag: "SCAN ON BOARD",
    headline: "DOWNLOAD\nOUR APP\nTODAY",
    sub: "Turn commute time into downloads, sign-ups & instant conversions.",
    cta: "Scan to Download",
    bg: "from-[#065F46] via-[#064E3B] to-[#022C22]",
    accent: "#34D399",
  },
  {
    id: "promo",
    label: "Retail & Promotion",
    tag: "COMMUTER EXCLUSIVE",
    headline: "20% OFF\nTHIS\nWEEK ONLY",
    sub: "Drive footfall across Nyabugogo, Kimironko and every major shopping hub.",
    cta: "Show This Ad In-Store",
    bg: "from-[#B45309] via-[#78350F] to-[#291505]",
    accent: "#FBBF24",
  },
  {
    id: "trust",
    label: "Corporate Awareness",
    tag: "ENTERPRISE BRAND",
    headline: "TRUSTED\nACROSS\nKIGALI",
    sub: "Zero ad-skipping, zero distraction — Rwanda's highest dwell-time ad network.",
    cta: "Partner With Us",
    bg: "from-[#312E81] via-[#1E1B4B] to-[#0F172A]",
    accent: "#A78BFA",
  },
];

type Tab = "styles" | "type" | "upload";
const ACCENT_OPTS = ["#FF004F","#38BDF8","#FBBF24","#34D399","#A78BFA","#FFFFFF"];

export default function LandingCreativeVisualizer() {
  const [activeStyle, setActiveStyle] = useState<Style>(STYLES[0]);
  const [tab, setTab]                 = useState<Tab>("styles");
  const [uploadedImg, setUploadedImg] = useState<string | null>(null);
  const [night, setNight]             = useState(false);
  const [isDragging, setIsDragging]   = useState(false);

  const [brandName, setBrandName] = useState("");
  const [headline, setHeadline]   = useState("");
  const [sub, setSub]             = useState("");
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
  const dispSub      = isType && sub.trim()      ? sub.trim()      : activeStyle.sub;
  const dispCta      = isType && cta.trim()      ? cta.trim()      : activeStyle.cta;
  const dispTag      = isType && brandName.trim() ? brandName.toUpperCase() : activeStyle.tag;
  const dispAccent   = isType ? accentHex : activeStyle.accent;
  const dispBg       = isType ? "from-[#0F172A] via-[#1E293B] to-[#0A0E1A]" : activeStyle.bg;

  const activeBrand =
    (isType || isUpload) && brandName.trim() ? brandName.trim() : "YOUR BRAND HERE";

  const waLink = `https://wa.me/250796883398?text=${encodeURIComponent(
    `Hello Accelerate Media Rwanda, I just previewed my creative for "${activeBrand}" in your In-Bus Screen Visualizer and would like to inquire about reserving screen space on Kigali bus routes.`
  )}`;

  return (
    <section id="creative-visualizer" className="py-24 md:py-32 bg-[#060913] relative overflow-hidden">

      {/* Background glow */}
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
            ════════════════════════════════════════════════════
            LEFT — Atmospheric bus environment + CSS screen mock
            ════════════════════════════════════════════════════
          */}
          <div className="lg:col-span-7">
            <div
              className={`relative w-full aspect-[16/11] rounded-[2.5rem] overflow-hidden border-2 shadow-2xl cursor-pointer select-none transition-all duration-300 ${
                isDragging
                  ? "border-[#FF004F] shadow-[0_0_60px_rgba(255,0,79,0.5)]"
                  : "border-white/15"
              }`}
              onClick={() => fileRef.current?.click()}
              onDrop={onDrop}
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
            >

              {/* ── Atmospheric bus photo — deeply dimmed to serve as bg ── */}
              <Image
                src="/real-bus-screen.jpg"
                alt="Accelerate Media bus environment"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 60vw"
                className={`object-cover object-center pointer-events-none transition-all duration-700 ${
                  night ? "brightness-[0.18] saturate-50" : "brightness-[0.22]"
                }`}
              />

              {/* Gradient atmosphere */}
              <div className={`absolute inset-0 pointer-events-none transition-all duration-700 ${
                night
                  ? "bg-gradient-to-t from-blue-950/80 via-black/60 to-black/70"
                  : "bg-gradient-to-t from-black/90 via-black/60 to-black/50"
              }`} />

              {/*
                ══════════════════════════════════════════════════════
                THE CSS-RENDERED BUS SCREEN
                Built entirely in CSS — replicates the Accelerate Media
                screen design exactly:
                  · Left half  = Accelerate Media branding (always visible)
                  · Divider    = thin white vertical line
                  · Right half = interactive brand slot
                Upload mode covers the full screen.
                ══════════════════════════════════════════════════════
              */}
              <div className="absolute inset-0 flex items-center justify-center p-8 sm:p-10 md:p-12">

                {/* Outer bezel — the physical monitor frame */}
                <div
                  className="w-full max-w-[90%] relative"
                  style={{
                    /* Slight mounting angle — matches the hanging screen in the photo */
                    transform: "perspective(1400px) rotateX(2deg)",
                  }}
                >
                  {/* Ceiling mount bracket (decorative) */}
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-10 h-4 bg-gradient-to-b from-slate-600 to-slate-700 rounded-t-sm" />
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-3 h-4 bg-slate-500 rounded-t-sm" />

                  {/* Monitor bezel */}
                  <div
                    className="w-full aspect-[16/9] rounded-[10px] bg-[#111] p-[6px] shadow-[0_30px_80px_rgba(0,0,0,0.9),0_0_60px_rgba(255,0,79,0.15)] border border-slate-700/80"
                    style={{
                      boxShadow: night
                        ? "0 30px 80px rgba(0,0,0,0.95), 0 0 80px rgba(255,0,79,0.30), 0 0 20px rgba(255,0,79,0.15) inset"
                        : "0 30px 80px rgba(0,0,0,0.90), 0 0 40px rgba(255,0,79,0.12)",
                    }}
                  >
                    {/* Inner display area */}
                    <div className="relative w-full h-full rounded-[6px] overflow-hidden bg-black">

                      {/* ── UPLOAD MODE: user's creative fills full screen ── */}
                      {isUpload ? (
                        <div className="relative w-full h-full">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={uploadedImg!}
                            alt="Your brand creative"
                            className="w-full h-full object-cover"
                          />
                          {/* Accelerate Media watermark badge */}
                          <div className="absolute bottom-6 right-4 flex items-center gap-1.5 bg-black/80 backdrop-blur-md border border-white/15 rounded-lg px-2.5 py-1.5 z-20">
                            <Image src="/accelerate-symbol.png" alt="AM" width={14} height={14} className="object-contain" />
                            <span className="text-[8px] font-black text-white uppercase tracking-widest">Accelerate Media</span>
                          </div>
                          {/* Remove button */}
                          <button
                            type="button"
                            onClick={(e) => { e.stopPropagation(); setUploadedImg(null); setTab("styles"); }}
                            className="absolute top-2 right-2 z-30 w-7 h-7 rounded-full bg-black/80 border border-white/30 flex items-center justify-center hover:bg-[#FF004F] transition-colors cursor-pointer"
                          >
                            <X className="w-4 h-4 text-white" />
                          </button>
                        </div>
                      ) : (
                        /* ── STYLES / TYPE MODE: split-screen design ── */
                        <div className="flex h-full">

                          {/* LEFT HALF — Accelerate Media Branding (always fixed) */}
                          <div className="relative w-1/2 h-full overflow-hidden bg-black flex flex-col items-center justify-center">

                            {/* Red diagonal gradient background */}
                            <div className="absolute inset-0 bg-gradient-to-br from-[#8B0000] via-[#CC0033] to-[#1a0008]" />

                            {/* Animated red swirl accent (top-right) */}
                            <div className="absolute -top-6 -right-6 w-32 h-32 rounded-full bg-gradient-to-br from-[#FF004F]/60 to-transparent blur-2xl" />
                            <div className="absolute top-4 right-2 w-16 h-24 rounded-full bg-[#FF004F]/30 blur-xl" />

                            {/* Bottom-left accent */}
                            <div className="absolute -bottom-4 -left-4 w-24 h-24 rounded-full bg-gradient-to-tr from-[#FF004F]/40 to-transparent blur-2xl" />

                            {/* Logo + wordmark */}
                            <div className="relative z-10 flex flex-col items-center gap-2 text-center px-4">
                              <Image
                                src="/accelerate-symbol.png"
                                alt="Accelerate Media"
                                width={42}
                                height={42}
                                className="object-contain drop-shadow-2xl"
                              />
                              <div className="text-white font-semibold tracking-wide" style={{ fontSize: "clamp(10px, 2.2vw, 18px)" }}>
                                Accelerate
                              </div>
                              <div className="text-[#FF004F] font-black uppercase tracking-[0.3em]" style={{ fontSize: "clamp(7px, 1.4vw, 11px)" }}>
                                MEDIA
                              </div>
                            </div>
                          </div>

                          {/* VERTICAL DIVIDER */}
                          <div className="w-px bg-white/60 shrink-0 self-stretch my-3" />

                          {/* RIGHT HALF — Interactive Brand Slot */}
                          <div
                            className={`relative w-1/2 h-full overflow-hidden bg-gradient-to-br ${dispBg} flex flex-col justify-between`}
                            style={{ padding: "10% 10% 9%" }}
                          >
                            {/* Accent glow */}
                            <div
                              className="absolute -top-8 -right-8 w-24 h-24 rounded-full blur-2xl opacity-50 pointer-events-none"
                              style={{ backgroundColor: dispAccent }}
                            />

                            {/* Top tag */}
                            <div
                              className="font-black uppercase tracking-widest z-10"
                              style={{ color: dispAccent, fontSize: "clamp(5px, 1.3vw, 10px)" }}
                            >
                              {dispTag}
                            </div>

                            {/* Headline */}
                            <div
                              className="text-white font-black uppercase whitespace-pre-line leading-tight z-10"
                              style={{
                                fontFamily: "Montserrat, sans-serif",
                                fontSize: "clamp(10px, 3vw, 22px)",
                                lineHeight: 1.1,
                              }}
                            >
                              {dispHeadline}
                            </div>

                            {/* CTA row */}
                            <div className="flex items-center justify-between gap-1 z-10">
                              <span
                                className="inline-flex items-center gap-1 rounded-full font-black uppercase"
                                style={{
                                  backgroundColor: dispAccent,
                                  color: dispAccent === "#FFFFFF" ? "#000" : "#fff",
                                  fontSize: "clamp(5px, 1.1vw, 9px)",
                                  padding: "2px 8px",
                                  letterSpacing: "0.08em",
                                }}
                              >
                                {dispCta}
                                <ArrowRight style={{ width: "7px", height: "7px" }} />
                              </span>
                              <QrCode style={{ width: "10px", height: "10px", color: "rgba(255,255,255,0.5)" }} />
                            </div>

                            {/* Red underline accent (matches the design in the photo) */}
                            <div
                              className="absolute bottom-0 left-0 right-0 h-[3px]"
                              style={{ backgroundColor: dispAccent }}
                            />
                          </div>

                        </div>
                      )}

                      {/* ── Smart Transit Info Bar ── */}
                      <div className="absolute bottom-0 left-0 right-0 z-30 bg-black/90 backdrop-blur-md px-3 py-1 flex items-center justify-between border-t border-white/10">
                        <div className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping shrink-0" />
                          <span className="flex items-center gap-1 font-mono text-white font-bold" style={{ fontSize: "clamp(5px, 0.9vw, 8px)" }}>
                            <MapPin style={{ width: "7px", height: "7px", color: "#FF004F" }} />
                            NEXT: NYABUGOGO TRANSIT HUB
                          </span>
                        </div>
                        <span className="text-emerald-400 font-mono font-bold" style={{ fontSize: "clamp(5px, 0.9vw, 8px)" }}>
                          LIVE · 1080p FHD
                        </span>
                      </div>

                      {/* Glass sheen overlay */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.04] to-transparent pointer-events-none z-10" />

                    </div>
                  </div>

                  {/* Bezel bottom bar / stand */}
                  <div className="w-full h-2 bg-gradient-to-b from-slate-700 to-slate-800 rounded-b-[10px]" />
                </div>

              </div>
              {/* END Screen Mock */}

              {/* ── Upload hint at bottom ── */}
              <div className="absolute bottom-5 inset-x-0 flex justify-center z-20 pointer-events-none">
                <div className={`flex items-center gap-2 px-5 py-2 rounded-full text-xs font-bold backdrop-blur-md border transition-all duration-300 ${
                  isDragging
                    ? "bg-[#FF004F] text-white border-[#FF004F]"
                    : "bg-black/70 text-slate-300 border-white/25"
                }`}>
                  <Upload className="w-3.5 h-3.5" />
                  <span>{isDragging ? "Drop to load on screen" : "Click or drag your ad poster here"}</span>
                </div>
              </div>

              {/* ── Day / Night Toggle ── */}
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); setNight(!night); }}
                className="absolute top-5 right-5 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/70 border border-white/20 text-[10px] font-bold text-white hover:bg-white hover:text-black transition-colors cursor-pointer backdrop-blur-md"
              >
                {night
                  ? <><Moon className="w-3.5 h-3.5 text-cyan-400" /><span>Night Commute</span></>
                  : <><Sun  className="w-3.5 h-3.5 text-amber-400"/><span>Day Commute</span></>
                }
              </button>

            </div>

            <p className="text-xs text-slate-500 text-center mt-3">
              Accelerate Media Network · 21.5&rdquo; FHD Commercial Transit Display · Kigali Fleet 2026
            </p>
          </div>

          {/*
            ════════════════════════════════════════════════════
            RIGHT — Controls Panel
            ════════════════════════════════════════════════════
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
                Choose a campaign style, type your brand message live, or upload your artwork —
                watch it appear inside the real bus screen in real time.
              </p>
            </div>

            {/* ── Mode Tabs ── */}
            <div className="grid grid-cols-3 gap-1 p-1 rounded-2xl bg-white/[0.05] border border-white/10">
              {(["styles","type","upload"] as Tab[]).map((t) => {
                const labels: Record<Tab,string> = { styles:"Styles", type:"Type Brand", upload:"Upload Ad" };
                const icons: Record<Tab,React.ReactNode> = {
                  styles: <Sparkles className="w-3.5 h-3.5" />,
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
                        setBrandName("Your Company Name");
                        setHeadline("YOUR ADVERTISING\nMESSAGE HERE");
                        setSub("Reach 850,000+ captive commuters on Kigali's busiest routes.");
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
                    <span
                      className="w-5 h-5 rounded-full border border-white/30 shrink-0"
                      style={{ backgroundColor: s.accent }}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-black uppercase text-white truncate" style={{ fontFamily: "Montserrat, sans-serif" }}>
                        {s.label}
                      </div>
                      <div className="text-[10px] text-slate-400">{s.tag}</div>
                    </div>
                    <span
                      className="w-3 h-3 rounded-full border border-white/40 shrink-0"
                      style={{ backgroundColor: activeStyle.id === s.id ? "#FF004F" : "transparent" }}
                    />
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
                  { ph: "Brand / Company Name",                      val: brandName, set: setBrandName },
                  { ph: "Main Headline (e.g. LAUNCHING ACROSS KIGALI)", val: headline,  set: setHeadline  },
                  { ph: "Subtext or Offer",                          val: sub,       set: setSub       },
                  { ph: "Call-to-Action (e.g. Download Now)",        val: cta,       set: setCta       },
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
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider shrink-0">Colour:</span>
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
                      <p className="text-xs text-slate-400">Upload your 16:9 ad poster or creative artwork</p>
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
