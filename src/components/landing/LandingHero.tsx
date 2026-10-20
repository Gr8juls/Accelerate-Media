"use client";

import React, { useState, useEffect, useRef } from "react";
import { ArrowRight, MessageCircle, Volume2, VolumeX } from "lucide-react";

const WA_LINK = `https://wa.me/250796883398?text=Hello%20Accelerate%20Media%2C%20I%27m%20interested%20in%20advertising%20on%20your%20In-Bus%20Digital%20Network.`;

const WA_ICON = (
  <svg className="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24">
    <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.26-1.5-1.41-1.75-.14-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.12-.14.17-.25.25-.42.08-.17.04-.31-.02-.44s-.56-1.35-.77-1.85c-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.12.17 1.78 2.71 4.3 3.8 2.53 1.09 2.53.73 2.98.69.46-.04 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.17-.48-.29z" />
  </svg>
);


export default function LandingHero() {
  const [videoMuted, setVideoMuted] = useState(true);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [mounted, setMounted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoMuted;
      setVideoMuted(!videoMuted);
    }
  };

  return (
    <section id="hero" className="relative flex flex-col overflow-hidden bg-[#050810] min-h-screen">

      {/* ── VIDEO BACKGROUND ── */}
      <div className="absolute inset-0 z-0">
        {/* Poster / fallback image */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/media/v2-scene1-aerial-kigali.jpg"
          alt="Rwanda In-Bus Digital Advertising Network"
          className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ${videoLoaded ? "opacity-0" : "opacity-100"}`}
        />

        {/* Video */}
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          poster="/media/v2-scene1-aerial-kigali.jpg"
          className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ${videoLoaded ? "opacity-100" : "opacity-0"}`}
          onCanPlay={() => setVideoLoaded(true)}
        >
          <source src="/media/hero-reel.mp4" type="video/mp4" />
        </video>

        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050810]/90 via-[#050810]/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050810] via-transparent to-[#050810]/60" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#050810] to-transparent" />
      </div>

      {/* ── CONTENT ── */}
      <div className="relative z-10 flex flex-col justify-center min-h-screen px-6 sm:px-10 lg:px-16 xl:px-20 max-w-[1560px] mx-auto w-full pt-28 pb-20">
        <div className="max-w-2xl xl:max-w-3xl space-y-8">

          {/* Eyebrow */}
          <div className={`flex items-center gap-3 transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
            <span className="block w-8 h-0.5 bg-[#FF004F] shadow-[0_0_12px_#FF004F]" />
            <span className="text-[#FF004F] text-xs font-black tracking-[0.25em] uppercase" style={{ fontFamily: "Montserrat, sans-serif" }}>
              Coming to Kigali
            </span>
          </div>

          {/* Headline */}
          <div className={`space-y-2 transition-all duration-700 delay-100 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
            <h1
              className="text-[44px] sm:text-[58px] lg:text-[74px] xl:text-[86px] font-black uppercase text-white tracking-tight leading-[0.90]"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <span className="block">High-definition</span>
              <span className="block">screens. Zero skips.</span>
              <span className="block text-[#FF004F]">Arriving in Kigali.</span>
            </h1>
          </div>

          {/* Subheadline */}
          <p className={`text-base sm:text-lg lg:text-xl text-slate-300 leading-relaxed max-w-xl transition-all duration-700 delay-200 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
            Rwanda&apos;s first synchronized transit screen network is coming to Kigali&apos;s bus fleet. 45 to 120 minutes of seated passenger dwell time with an audience that can&apos;t swipe away. Join the waitlist before we launch.
          </p>

          {/* CTAs */}
          <div className={`flex flex-col sm:flex-row items-start sm:items-center gap-4 transition-all duration-700 delay-300 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
            <a
              href="#join"
              id="hero-waitlist-cta"
              className="group inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-[#FF004F] hover:bg-[#D10030] text-white font-black text-sm uppercase tracking-wider shadow-2xl shadow-[#FF004F]/40 hover:shadow-[#FF004F]/60 hover:scale-[1.02] active:scale-[0.98] transition-all"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <span>Join the Waitlist</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white/[0.07] hover:bg-white/[0.12] border border-white/20 hover:border-white/35 text-white font-bold text-sm uppercase tracking-wider transition-all"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              {WA_ICON}
              <span>WhatsApp Us</span>
            </a>
          </div>

          {/* Pre-launch status indicator */}
          <div className={`flex items-center gap-3 text-xs text-slate-300 transition-all duration-700 delay-500 ${mounted ? "opacity-100" : "opacity-0"}`}>
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF004F] opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#FF004F]" />
            </span>
            <span className="font-semibold text-slate-200">Accepting Founding Brand Partners &amp; Fleet Operators · Phase 1 Deployment</span>
          </div>
        </div>
      </div>

      {/* Mute toggle */}
      <button
        onClick={toggleMute}
        className="absolute bottom-8 right-6 sm:right-8 z-20 flex items-center justify-center w-10 h-10 rounded-full bg-white/10 border border-white/20 backdrop-blur-md hover:bg-white/20 transition-all"
        aria-label="Toggle video sound"
      >
        {videoMuted ? <VolumeX className="w-4 h-4 text-white" /> : <Volume2 className="w-4 h-4 text-white" />}
      </button>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 hidden sm:flex">
        <div className="w-px h-12 bg-gradient-to-b from-white/30 to-transparent animate-pulse" />
      </div>
    </section>
  );
}