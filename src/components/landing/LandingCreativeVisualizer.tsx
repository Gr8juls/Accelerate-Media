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
  Download,
  Play,
  Pause,
  Volume2,
  VolumeX,
  FileText,
  CheckCircle2,
  Copy,
  Check,
  ShieldCheck,
  Film,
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

type Tab = "styles" | "type" | "upload" | "video";
const ACCENT_OPTS = ["#FF004F", "#38BDF8", "#FBBF24", "#34D399", "#A78BFA", "#FFFFFF"];

export default function LandingCreativeVisualizer() {
  const [activeStyle, setActiveStyle]   = useState<Style>(STYLES[0]);
  const [tab, setTab]                   = useState<Tab>("styles");
  const [uploadedMedia, setUploadedMedia] = useState<{ url: string; isVideo: boolean } | null>(null);
  const [night, setNight]               = useState(false);
  const [isDragging, setIsDragging]     = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);
  const [isAudioMuted, setIsAudioMuted]   = useState(true);
  const [showSpecsModal, setShowSpecsModal] = useState(false);
  const [copiedSpecs, setCopiedSpecs]     = useState(false);
  const [isGeneratingMockup, setIsGeneratingMockup] = useState(false);

  const [brandName, setBrandName] = useState("");
  const [headline, setHeadline]   = useState("");
  const [accentHex, setAccentHex] = useState("#FF004F");

  const fileRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const processFile = useCallback((file: File) => {
    const isVideo = file.type.startsWith("video/");
    const isImage = file.type.startsWith("image/");
    if (!isImage && !isVideo) return;

    const url = URL.createObjectURL(file);
    setUploadedMedia({ url, isVideo });
    setTab("upload");
  }, []);

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      processFile(e.target.files[0]);
    }
    e.target.value = "";
  };
  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files?.[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const isUpload = tab === "upload" && Boolean(uploadedMedia);
  const isVideoMode = tab === "video";
  const isType = tab === "type";
  const hasCustomTyped = isType && (Boolean(brandName.trim()) || Boolean(headline.trim()));
  const isStyleModified = tab === "styles" && activeStyle.id !== "default";

  // Screen overlay only activates when user has selected a non-default template, typed custom text,
  // chosen video mode, or uploaded creative — otherwise the baked-in "YOUR BRAND HERE" on the
  // base photo renders crisply with zero pixel ghosting.
  const showCustomOverlay = isUpload || isVideoMode || hasCustomTyped || isStyleModified;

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
      : isVideoMode
      ? "Motion Video Campaign"
      : isType && brandName.trim()
      ? brandName.trim()
      : isStyleModified
      ? activeStyle.label
      : "YOUR BRAND HERE";

  const waLink = `https://wa.me/250796883398?text=${encodeURIComponent(
    `Hello Accelerate Media Rwanda, I just tested the In-Bus Screen Visualizer for "${activeBrandName}" and would like to inquire about reserving advertising space on Kigali bus routes.`
  )}`;

  /* ─── Client-side Canvas Mockup Export (PNG) ─── */
  const downloadMockup = async () => {
    try {
      setIsGeneratingMockup(true);
      const canvas = document.createElement("canvas");
      canvas.width = 957;
      canvas.height = 720;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      // 1. Draw base bus photo
      const baseImg = new window.Image();
      baseImg.crossOrigin = "anonymous";
      baseImg.src = "/bus-interior-your-brand-clean.jpg";
      await new Promise((resolve, reject) => {
        baseImg.onload = resolve;
        baseImg.onerror = reject;
      });
      ctx.drawImage(baseImg, 0, 0, 957, 720);

      // 2. If night mode, add subtle tint
      if (night) {
        ctx.fillStyle = "rgba(15, 23, 42, 0.35)";
        ctx.fillRect(0, 0, 957, 720);
      }

      // 3. Screen display coordinates matching 957x720 photo: x=323, y=48, w=315, h=170
      const sx = 323;
      const sy = 48;
      const sw = 315;
      const sh = 170;

      if (showCustomOverlay && isUpload && uploadedMedia && !uploadedMedia.isVideo) {
        // Draw user uploaded image inside screen
        const userImg = new window.Image();
        userImg.src = uploadedMedia.url;
        await new Promise((resolve) => {
          userImg.onload = resolve;
          userImg.onerror = resolve; // Continue even on error
        });
        ctx.save();
        ctx.beginPath();
        ctx.rect(sx, sy, sw, sh);
        ctx.clip();
        ctx.drawImage(userImg, sx, sy, sw, sh);
        ctx.restore();
      } else if (showCustomOverlay) {
        // Draw styled neon graphic
        ctx.save();
        ctx.beginPath();
        ctx.rect(sx, sy, sw, sh);
        ctx.clip();

        // Dark background
        ctx.fillStyle = "#070709";
        ctx.fillRect(sx, sy, sw, sh);

        // Radial glow
        const radGlow = ctx.createRadialGradient(sx + sw / 2, sy + sh * 0.6, 10, sx + sw / 2, sy + sh * 0.6, sw / 2);
        radGlow.addColorStop(0, dispAccent + "77");
        radGlow.addColorStop(1, "transparent");
        ctx.fillStyle = radGlow;
        ctx.fillRect(sx, sy, sw, sh);

        // Glowing wave line
        ctx.strokeStyle = dispAccent;
        ctx.lineWidth = 2;
        ctx.shadowColor = dispAccent;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.moveTo(sx + 20, sy + sh * 0.75);
        ctx.bezierCurveTo(sx + sw * 0.35, sy + sh * 0.6, sx + sw * 0.65, sy + sh * 0.85, sx + sw - 20, sy + sh * 0.7);
        ctx.stroke();

        // Top text (white bold)
        ctx.shadowColor = "rgba(0,0,0,0.8)";
        ctx.shadowBlur = 6;
        ctx.fillStyle = "#FFFFFF";
        ctx.font = "900 18px Montserrat, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(dispTop, sx + sw / 2, sy + sh * 0.42);

        // Bottom text (accent glowing)
        ctx.shadowColor = dispAccent;
        ctx.shadowBlur = 12;
        ctx.fillStyle = dispAccent;
        ctx.font = "900 20px Montserrat, sans-serif";
        ctx.fillText(dispBottom, sx + sw / 2, sy + sh * 0.60);

        ctx.restore();
      }

      // 4. Add subtle branded presentation frame at the bottom right
      ctx.fillStyle = "rgba(6, 9, 19, 0.85)";
      ctx.fillRect(580, 682, 377, 38);

      ctx.fillStyle = "#FF004F";
      ctx.font = "bold 11px Montserrat, sans-serif";
      ctx.textAlign = "right";
      ctx.fillText("KIGALI TRANSIT NETWORK  •  +250 796 883 398", 942, 705);

      // 5. Trigger download
      const dataUrl = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.download = `accelerate-media-mockup-${activeBrandName.toLowerCase().replace(/\s+/g, "-")}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Failed to generate mockup:", err);
    } finally {
      setIsGeneratingMockup(false);
    }
  };

  const copySpecsToClipboard = () => {
    const text = `ACCELERATE MEDIA — IN-BUS TRANSIT AD SPECS:
• Resolution: 1920 × 1080 (16:9 Full HD)
• Video Format: MP4 (H.264), 30 fps
• Image Format: JPEG / PNG (72–150 DPI)
• Durations: 10s or 15s commercial loops
• Audio: Stereo, 48 kHz, Normalized to -14 LUFS
• Over-The-Air Turnaround: 24 to 48 Hours
• Contact: +250 796 883 398 | info@acceleratemedia.rw`;
    navigator.clipboard.writeText(text);
    setCopiedSpecs(true);
    setTimeout(() => setCopiedSpecs(false), 2500);
  };

  return (
    <section id="creative-visualizer" className="py-24 md:py-32 bg-[#060913] relative overflow-hidden">

      {/* Ambient background glows — radial gradients need no expensive blur-3xl filter */}
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 w-[850px] h-[520px] bg-[radial-gradient(ellipse_at_center,rgba(255,0,79,0.11)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[650px] h-[420px] bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.06)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">

        {/* ─── Section Header ─── */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] backdrop-blur-sm border border-white/15 shadow-sm text-white text-[11px] font-black uppercase tracking-[0.2em]">
            <Sparkles className="w-3.5 h-3.5 text-[#FF004F]" />
            In-Bus Screen Visualizer
          </div>
          <h2
            className="text-4xl sm:text-6xl font-black text-white uppercase tracking-tight leading-[1.02] drop-shadow-sm"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            See Your Brand Inside The Bus
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
            Rwanda&apos;s first in-bus digital screen network. Upload your ad creative, play a video commercial, or type your campaign message to see it live inside the Kigali commuter cabin.
          </p>

          {/* Quick Technical Spec Pill */}
          <div className="pt-1 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setShowSpecsModal(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-full bg-white/[0.06] hover:bg-white/[0.12] backdrop-blur-sm border border-white/15 hover:border-white/25 text-slate-300 hover:text-white text-xs font-bold shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 ease-in-out cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-[#FF004F]" />
              <span>View Technical Ad Specs (1080p FHD)</span>
            </button>
          </div>
        </div>

        {/* ─── Main Interactive Two-Column Grid ─── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">

          {/*
            ════════════════════════════════════════════════════════
            LEFT: Real Bus Interior Photo + Pixel-Accurate Screen Overlay
            Resolution: 1024 × 878 px
            Screen inner box: left: 34.18%, top: 10.14%, width: 31.05%, height: 19.70%
            ════════════════════════════════════════════════════════
          */}
          <div className="lg:col-span-7 space-y-4">
            {/* Outer dark card container matching reference design — supports drag & drop anywhere on card */}
            <div
              className={`relative rounded-3xl sm:rounded-[2.25rem] bg-gradient-to-b from-[#0D1426]/95 to-[#090D1A]/95 backdrop-blur-md border p-4 sm:p-5 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85),inset_0_1px_0_0_rgba(255,255,255,0.1)] space-y-4 transition-all duration-300 ${
                isDragging
                  ? "border-[#FF004F] ring-2 ring-[#FF004F]/50"
                  : "border-white/12"
              }`}
              onDrop={onDrop}
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
            >

              {/* ── Bus Interior Photo + Screen Container ── */}
              <div
                className={`relative w-full rounded-2xl border select-none transition-all duration-300 shadow-inner ${
                  isDragging
                    ? "border-[#FF004F] shadow-[0_0_60px_rgba(255,0,79,0.5)] scale-[1.01]"
                    : "border-white/10"
                }`}
                style={{ aspectRatio: "957 / 720" }}
              >
                {/* ── Image clip layer (pure photo, no outer card border baked in) ── */}
                <div className="absolute inset-0 rounded-2xl overflow-hidden">
                  {/* ── Authentic Full-Resolution Bus Interior Photo ── */}
                  <Image
                    src="/bus-interior-your-brand-clean.jpg"
                    alt="Inside Kigali municipal bus — overhead digital screen view"
                    fill
                    loading="lazy"
                    quality={85}
                    sizes="(max-width: 1024px) 100vw, 58vw"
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
                    INTERACTIVE OVERHEAD SCREEN HOTSPOT & OVERLAY
                    Always mounted and clickable so clicking "YOUR BRAND HERE"
                    in the default state opens the file upload dialog immediately.
                    Coordinates calibrated for pure_bus_cropped photo:
                    left: 33.65%, top: 6.53%, width: 33.23%, height: 24.03%
                    ══════════════════════════════════════════════════════
                  */}
                  <div
                    role="button"
                    tabIndex={0}
                    aria-label="Click in-bus screen to upload your brand creative or video"
                    title="Click screen to upload your ad creative or video"
                    className="group/screen absolute z-20 overflow-hidden cursor-pointer rounded-[3px] transition-all duration-200 hover:ring-2 hover:ring-[#FF004F] focus:outline-none focus:ring-2 focus:ring-[#FF004F]"
                    style={{
                      left:   "33.65%",
                      top:    "6.53%",
                      width:  "33.23%",
                      height: "24.03%",
                      boxShadow: showCustomOverlay
                        ? `0 0 25px ${dispAccent}40, inset 0 0 15px rgba(0,0,0,0.8)`
                        : undefined,
                    }}
                    onClick={() => fileRef.current?.click()}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        fileRef.current?.click();
                      }
                    }}
                  >
                    {showCustomOverlay ? (
                      <>
                        {/* Subtle glass reflection sheen */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.08] to-transparent z-20 pointer-events-none" />

                        {/* ── MODE A: VIDEO LOOP ── */}
                        {(isVideoMode || (isUpload && uploadedMedia?.isVideo)) ? (
                          <div className="relative w-full h-full bg-black">
                            <video
                              ref={videoRef}
                              src={uploadedMedia?.isVideo ? uploadedMedia.url : "/media/hero-reel-web.mp4"}
                              poster="/media/video-thumbnail.png"
                              preload="metadata"
                              autoPlay
                              loop
                              muted={isAudioMuted}
                              playsInline
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute bottom-1 left-1.5 z-30 flex items-center gap-1 bg-black/70 px-1.5 py-0.5 rounded text-[7px] font-mono text-white">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                              <span>VIDEO • 1080p</span>
                            </div>
                            <button
                              type="button"
                              onClick={(e) => { e.stopPropagation(); setIsAudioMuted(!isAudioMuted); }}
                              className="absolute bottom-1 right-1 z-30 p-1 rounded bg-black/70 hover:bg-black text-white cursor-pointer"
                              title={isAudioMuted ? "Unmute commercial audio" : "Mute"}
                            >
                              {isAudioMuted ? <VolumeX className="w-2.5 h-2.5" /> : <Volume2 className="w-2.5 h-2.5 text-emerald-400" />}
                            </button>
                            {isUpload && (
                              <button
                                type="button"
                                onClick={(e) => { e.stopPropagation(); setUploadedMedia(null); setTab("styles"); }}
                                className="absolute top-1 right-1 z-30 w-5 h-5 rounded-full bg-black/80 border border-white/30 flex items-center justify-center hover:bg-[#FF004F] transition-colors cursor-pointer"
                              >
                                <X className="w-3 h-3 text-white" />
                              </button>
                            )}
                          </div>
                        ) : isUpload && uploadedMedia ? (
                          /* ── MODE B: UPLOADED IMAGE ── */
                          <div className="relative w-full h-full bg-black">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={uploadedMedia.url} alt="Uploaded brand creative" className="w-full h-full object-cover" />
                            <button
                              type="button"
                              onClick={(e) => { e.stopPropagation(); setUploadedMedia(null); setTab("styles"); }}
                              className="absolute top-1 right-1 z-30 w-5 h-5 rounded-full bg-black/80 border border-white/30 flex items-center justify-center hover:bg-[#FF004F] transition-colors cursor-pointer"
                              title="Remove image"
                            >
                              <X className="w-3 h-3 text-white" />
                            </button>
                          </div>
                        ) : (
                          /* ── MODE C: CUSTOM TYPED OR STYLED TEMPLATE ── */
                          <div className="relative w-full h-full bg-[#070709] flex flex-col items-center justify-center overflow-hidden">
                            <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 90% 70% at 50% 60%, ${dispAccent}55 0%, #1a0208 60%, #050507 100%)` }} />
                            <div className="absolute w-[160%] h-[35%] bottom-[12%] -left-[30%] pointer-events-none blur-[0.5px]" style={{ background: `radial-gradient(ellipse 100% 60% at 50% 50%, ${dispAccent}99 0%, transparent 70%)`, transform: "rotate(-4deg)" }} />
                            <div className="absolute w-[140%] h-[1px] bottom-[28%] -left-[20%] pointer-events-none" style={{ background: `linear-gradient(90deg, transparent 10%, ${dispAccent} 50%, transparent 90%)`, boxShadow: `0 0 10px ${dispAccent}`, transform: "rotate(-3deg)" }} />
                            <div className="relative z-10 text-center px-2 space-y-0.5">
                              <div className="text-white font-black uppercase tracking-tight" style={{ fontFamily: "Montserrat, sans-serif", fontSize: "clamp(9px, 1.9vw, 19px)", lineHeight: 1.05, textShadow: "0 2px 10px rgba(0,0,0,0.9)" }}>
                                {dispTop}
                              </div>
                              <div className="font-black uppercase tracking-tight" style={{ fontFamily: "Montserrat, sans-serif", fontSize: "clamp(9px, 2.1vw, 21px)", lineHeight: 1.05, color: dispAccent, textShadow: `0 0 16px ${dispAccent}, 0 2px 8px rgba(0,0,0,0.9)` }}>
                                {dispBottom}
                              </div>
                            </div>
                          </div>
                        )}
                      </>
                    ) : (
                      /* Default "YOUR BRAND HERE" interactive hover prompt */
                      <div className="w-full h-full flex items-end justify-center pb-2 bg-black/0 group-hover/screen:bg-black/45 transition-colors duration-200">
                        <span className="opacity-0 group-hover/screen:opacity-100 transition-opacity duration-200 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FF004F] text-white text-[10px] font-black uppercase tracking-wider shadow-lg">
                          <Upload className="w-3 h-3" />
                          <span>Click to Upload</span>
                        </span>
                      </div>
                    )}
                  </div>
                </div>
                {/* ── end image clip layer ── */}

              </div>
              {/* ── end photo wrapper ── */}

              {/* ── Under-Photo Info Bar (inside dark card) ── */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 px-1.5 pt-1">
                <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
                  Actual passenger perspective inside our active transit fleet. 100% captive attention with zero ad-skip ability.
                </p>
                <label
                  htmlFor="bus-screen-creative-upload"
                  className="inline-flex items-center gap-2 px-4 py-2 min-h-[38px] rounded-full bg-white/[0.05] hover:bg-white hover:text-black border border-white/15 text-slate-200 text-xs font-bold shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 ease-in-out cursor-pointer shrink-0 select-none"
                >
                  <Upload className="w-3.5 h-3.5 text-[#FF004F]" />
                  <span>Click screen or drag creative here</span>
                </label>
              </div>

            </div>
            {/* ── end dark card container ── */}

            {/* ── Under-Screen Quick Action Bar ── */}
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400 px-2 pt-1">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>21.5&rdquo; Commercial Transit Display • 1080p FHD</span>
              </span>

              {/* One-Click Download Mockup for Pitch Decks */}
              <button
                type="button"
                onClick={downloadMockup}
                disabled={isGeneratingMockup}
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-white/[0.07] hover:bg-[#FF004F] text-white font-bold transition-all duration-200 ease-in-out hover:-translate-y-0.5 active:translate-y-0 cursor-pointer border border-white/15 hover:border-[#FF004F] shadow-md hover:shadow-[0_10px_25px_-5px_rgba(255,0,79,0.5)] disabled:opacity-50"
              >
                <Download className="w-3.5 h-3.5 text-white" />
                <span>{isGeneratingMockup ? "Generating Mockup..." : "Download Pitch Mockup (PNG)"}</span>
              </button>
            </div>
          </div>

          {/*
            ════════════════════════════════════════════════════════
            RIGHT: Advertiser Interactive Sandbox
            ════════════════════════════════════════════════════════
          */}
          <div className="lg:col-span-5 rounded-3xl sm:rounded-[2.25rem] bg-gradient-to-b from-[#0D1426]/95 to-[#090D1A]/95 backdrop-blur-md border border-white/12 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85),inset_0_1px_0_0_rgba(255,255,255,0.1)] p-7 sm:p-9 flex flex-col space-y-6">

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
              <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                Upload your ad creative, play a motion video commercial, or type your brand name to simulate in-cabin commuter engagement.
              </p>
            </div>

            {/* ── Mode Switcher Tabs (4 Tabs) ── */}
            <div className="grid grid-cols-4 gap-1 p-1.5 rounded-2xl bg-[#050812]/90 border border-white/10 shadow-inner">
              {[
                { id: "styles", label: "Styles", icon: <Sparkles className="w-3.5 h-3.5" /> },
                { id: "type", label: "Type", icon: <RefreshCw className="w-3.5 h-3.5" /> },
                { id: "video", label: "Video", icon: <Film className="w-3.5 h-3.5" /> },
                { id: "upload", label: "Upload", icon: <Upload className="w-3.5 h-3.5" /> },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setTab(t.id as Tab);
                    if (t.id === "upload") {
                      fileRef.current?.click();
                      return;
                    }
                    if (t.id === "type" && !brandName) {
                      setBrandName("YOUR BRAND");
                      setHeadline("ACROSS KIGALI");
                    }
                  }}
                  className={`py-2.5 min-h-[44px] rounded-xl transition-all duration-200 ease-in-out flex items-center justify-center gap-1 cursor-pointer text-xs font-bold ${
                    tab === t.id
                      ? "bg-white text-slate-950 font-black shadow-[0_4px_12px_rgba(255,255,255,0.2)]"
                      : "text-slate-400 hover:text-white hover:bg-white/[0.05]"
                  }`}
                >
                  {t.icon}
                  <span>{t.label}</span>
                </button>
              ))}
            </div>

            <input
              id="bus-screen-creative-upload"
              type="file"
              ref={fileRef}
              onChange={onFileChange}
              accept="image/*,video/*"
              className="sr-only"
            />

            {/* ── TAB 1: Campaign Styles ── */}
            {tab === "styles" && (
              <div className="space-y-2.5 flex-1">
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-wider">
                  Select a template:
                </div>
                {STYLES.map((s) => {
                  const isSelected = activeStyle.id === s.id && !uploadedMedia;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        setActiveStyle(s);
                        setUploadedMedia(null);
                      }}
                      className={`w-full text-left px-4 py-3 min-h-[48px] rounded-2xl border transition-all duration-200 ease-in-out hover:-translate-y-0.5 cursor-pointer flex items-center gap-3.5 ${
                        isSelected
                          ? "bg-white/10 border-white/35 shadow-[0_8px_20px_-4px_rgba(0,0,0,0.5)]"
                          : "bg-white/[0.03] border-white/10 hover:bg-white/[0.07] hover:border-white/20 shadow-sm"
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full shrink-0"
                        style={{ backgroundColor: s.accent }}
                      />
                      <div className="flex-1 min-w-0">
                        <div
                          className="text-xs font-black uppercase text-white truncate"
                          style={{ fontFamily: "Montserrat, sans-serif" }}
                        >
                          {s.label}
                        </div>
                        <div className="text-[10px] text-slate-400 font-medium">{s.tag}</div>
                      </div>
                      <span
                        className="w-4 h-4 rounded-full border flex items-center justify-center shrink-0"
                        style={{
                          borderColor: isSelected ? s.accent : "rgba(255,255,255,0.3)",
                        }}
                      >
                        {isSelected && (
                          <span
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: s.accent }}
                          />
                        )}
                      </span>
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

            {/* ── TAB 3: Video Commercial Preview ── */}
            {tab === "video" && (
              <div className="space-y-3 flex-1">
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-wider">
                  Transit Video Commercial Loop:
                </div>

                <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/15 space-y-3">
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Now playing: 1080p FHD Commercial Video Reel inside the bus screen. In-bus digital displays support full 10s, 15s and 30s video spots with synchronized sound.
                  </p>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setIsAudioMuted(!isAudioMuted)}
                      className="px-3.5 py-2 min-h-[44px] rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-bold flex items-center gap-2 cursor-pointer"
                    >
                      {isAudioMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-emerald-400" />}
                      <span>{isAudioMuted ? "Unmute Commercial Audio" : "Audio Playing"}</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ── TAB 4: Upload Creative / Video ── */}
            {tab === "upload" && (
              <div className="flex-1 space-y-3">
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-wider">
                  Your Uploaded Artwork or Video:
                </div>
                <div
                  className={`p-4 sm:p-5 rounded-2xl bg-white/[0.04] border-2 border-dashed text-center space-y-3 transition-colors ${
                    isDragging ? "border-[#FF004F] bg-[#FF004F]/10" : "border-white/20"
                  }`}
                  onDrop={onDrop}
                  onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                  onDragLeave={() => setIsDragging(false)}
                >
                  {uploadedMedia ? (
                    <div className="space-y-3">
                      <div className="relative aspect-video w-full rounded-xl overflow-hidden border border-white/20 bg-black shadow-lg group">
                        {uploadedMedia.isVideo ? (
                          <video
                            src={uploadedMedia.url}
                            className="w-full h-full object-cover"
                            muted
                            playsInline
                            autoPlay
                            loop
                          />
                        ) : (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={uploadedMedia.url}
                            alt="Uploaded preview"
                            className="w-full h-full object-cover"
                          />
                        )}
                        <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-black/85 text-[9px] font-mono text-emerald-400 border border-emerald-400/30">
                          {uploadedMedia.isVideo ? "MP4 VIDEO" : "16:9 STILL"}
                        </div>
                      </div>

                      <p className="text-xs text-emerald-400 font-bold">
                        ✓ Playing on the in-bus screen
                      </p>

                      <div className="flex items-center justify-center gap-2">
                        <button
                          type="button"
                          onClick={() => fileRef.current?.click()}
                          className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[44px] rounded-full bg-white/10 border border-white/20 text-white text-[11px] font-bold uppercase hover:bg-white hover:text-black transition-all cursor-pointer"
                        >
                          <RefreshCw className="w-3 h-3" />
                          <span>Replace</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setUploadedMedia(null);
                            setTab("styles");
                          }}
                          className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[44px] rounded-full bg-white/[0.06] border border-white/10 text-slate-300 text-[11px] font-bold uppercase hover:bg-rose-500 hover:text-white transition-all cursor-pointer"
                        >
                          <X className="w-3 h-3" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <Upload className="w-8 h-8 text-slate-500 mx-auto" />
                      <p className="text-xs text-slate-400">
                        Upload your 16:9 ad poster (.jpg, .png) or video spot (.mp4)
                      </p>
                      <button
                        type="button"
                        onClick={() => fileRef.current?.click()}
                        className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-full bg-[#FF004F] text-white text-xs font-black uppercase tracking-wider hover:bg-white hover:text-black transition-all cursor-pointer"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        Choose Poster or Video
                      </button>
                      <p className="text-[10px] text-slate-600">
                        Recommended: 1920 × 1080 Full HD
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
                className="w-full py-4 min-h-[48px] rounded-full bg-[#00C853] hover:bg-[#00B548] border border-white/15 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-200 ease-in-out hover:-translate-y-0.5 active:translate-y-0 cursor-pointer shadow-[0_8px_24px_-4px_rgba(0,200,83,0.4)] hover:shadow-[0_12px_30px_-4px_rgba(0,200,83,0.6)]"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                <MessageCircle className="w-4 h-4" />
                <span>Enquire On WhatsApp About This Space</span>
              </a>

              <a
                href="#get-on-board"
                className="w-full py-4 min-h-[48px] rounded-full bg-white hover:bg-slate-100 text-slate-950 font-black text-xs uppercase tracking-wider transition-all duration-200 ease-in-out hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 cursor-pointer shadow-[0_8px_24px_-4px_rgba(255,255,255,0.2)] hover:shadow-[0_12px_30px_-4px_rgba(255,255,255,0.3)]"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                <span>Book Kigali Fleet Space Now</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

          </div>

        </div>
      </div>

      {/* ─── Creative Delivery Specs Modal ─── */}
      {showSpecsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-2xl rounded-[2.5rem] bg-[#0A0F1E] border border-white/20 p-8 sm:p-10 shadow-2xl space-y-6">
            
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2.5">
                <FileText className="w-5 h-5 text-[#FF004F]" />
                <h3 className="text-xl font-black text-white uppercase" style={{ fontFamily: "Montserrat, sans-serif" }}>
                  Transit Creative Guidelines & Specs
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowSpecsModal(false)}
                className="w-11 h-11 min-h-[44px] min-w-[44px] rounded-full bg-white/10 hover:bg-[#FF004F] flex items-center justify-center text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 space-y-1.5">
                <div className="font-black text-white uppercase text-[11px] text-[#FF004F]">Video Specifications</div>
                <div className="text-slate-300">• Resolution: 1920 × 1080 (16:9 FHD)</div>
                <div className="text-slate-300">• Format: MP4 (H.264 / AVC)</div>
                <div className="text-slate-300">• Frame Rate: 30 fps (progressive)</div>
                <div className="text-slate-300">• Bitrate: 8,000–12,000 kbps</div>
              </div>

              <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 space-y-1.5">
                <div className="font-black text-white uppercase text-[11px] text-[#FF004F]">Still Image Specifications</div>
                <div className="text-slate-300">• Resolution: 1920 × 1080 px</div>
                <div className="text-slate-300">• Format: JPEG / PNG (24-bit RGB)</div>
                <div className="text-slate-300">• Max File Size: 15 MB</div>
                <div className="text-slate-300">• Color Profile: sRGB</div>
              </div>

              <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 space-y-1.5">
                <div className="font-black text-white uppercase text-[11px] text-[#FF004F]">Audio Delivery</div>
                <div className="text-slate-300">• Format: Stereo AAC 48 kHz / 320 kbps</div>
                <div className="text-slate-300">• Target Loudness: -14 LUFS (broadcast)</div>
                <div className="text-slate-300">• Max Peak: -1 dBFS</div>
              </div>

              <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 space-y-1.5">
                <div className="font-black text-white uppercase text-[11px] text-[#FF004F]">Broadcast & Turnaround</div>
                <div className="text-slate-300">• Slot Durations: 10s, 15s or 30s loop</div>
                <div className="text-slate-300">• OTA Turnaround: 24 to 48 hours</div>
                <div className="text-slate-300">• Emergency Mid-Flight Swap: Under 2h</div>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/10 flex items-center justify-between text-xs">
              <span className="text-slate-400">Need creative adaptation from TV/Social to Transit?</span>
              <span className="text-white font-bold">In-House Studio Support Available</span>
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={copySpecsToClipboard}
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-full bg-white/10 hover:bg-white text-white hover:text-black font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
              >
                {copiedSpecs ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedSpecs ? "Copied to Clipboard!" : "Copy Spec Sheet"}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowSpecsModal(false)}
                className="px-6 py-2.5 min-h-[44px] rounded-full bg-[#FF004F] hover:bg-[#d00040] text-white font-black text-xs uppercase tracking-wider cursor-pointer"
              >
                Done
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
