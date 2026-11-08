"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";

export default function LandingReel() {
  const [showReel, setShowReel] = useState(false);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      <Image
        src="/media/video-thumbnail.png"
        alt=""
        fill
        preload
        sizes="100vw"
        className="object-cover object-center brightness-[0.70] contrast-105"
      />

      {showReel && (
        <video
          autoPlay
          controls
          loop
          muted
          playsInline
          preload="none"
          poster="/media/video-thumbnail.png"
          aria-label="Kigali transit fleet reel"
          className="absolute inset-0 h-full w-full object-cover object-center brightness-[0.70] contrast-105"
        >
          <source src="/media/hero-reel-web.mp4" type="video/mp4" />
        </video>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-[#060913] via-[#060913]/30 to-black/40" />
      <div className="absolute inset-0 bg-radial-[circle_at_center,transparent_40%,rgba(6,9,19,0.6)_100%]" />

      {!showReel && (
        <button
          type="button"
          onClick={() => setShowReel(true)}
          className="absolute bottom-6 right-6 z-10 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/60 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:bg-black/80 sm:bottom-10 sm:right-12"
          aria-label="Play Kigali fleet reel"
        >
          <Play className="h-4 w-4" aria-hidden="true" />
          <span>Play fleet reel</span>
        </button>
      )}
    </div>
  );
}
