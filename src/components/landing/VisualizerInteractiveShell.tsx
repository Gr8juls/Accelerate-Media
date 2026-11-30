"use client";

import React, { useState, useRef, useCallback, useEffect, useMemo, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import {
  Upload,
  Sparkles,
  ArrowRight,
  MessageCircle,
  RefreshCw,
  X,
  Download,
  Volume2,
  VolumeX,
  FileText,
  CheckCircle2,
  Film,
  SlidersHorizontal,
  Loader2,
  ChevronDown,
  Check,
  TrendingUp,
} from "lucide-react";
import { BrandMarkSvg, BrandWordmarkSvg } from "@/components/common/BrandLogo";
import {
  ACCENT_SWATCHES,
  BUS_PHOTO_DIMENSIONS,
  CAMPAIGN_OBJECTIVES,
  CAMPAIGN_TEMPLATES,
  DIAL_CODES,
  pickTemplateForObjective,
  type CampaignTemplate,
  type MediaFitMode,
  type VisualizerLead,
  type VisualizerTab,
} from "./visualizerConfig";

const VisualizerSpecsModal = dynamic(() => import("./VisualizerSpecsModal"), {
  ssr: false,
});

const STORAGE_KEY = "am_visualizer_lead_v1";
const STORAGE_EVENT = "am-visualizer-lead";

function subscribeLeadStore(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(STORAGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(STORAGE_EVENT, onChange);
  };
}

function getLeadSnapshot() {
  try {
    return window.sessionStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function getServerLeadSnapshot() {
  return null;
}

const INITIAL_LEAD: VisualizerLead = {
  firstName: "",
  lastName: "",
  companyName: "",
  email: "",
  dialCode: "+250",
  whatsapp: "",
  objective: "",
};

const INPUT_CLASS =
  "w-full px-3.5 py-2.5 rounded-lg bg-slate-50/70 border border-slate-200 text-slate-900 text-sm placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#E60050] focus:ring-2 focus:ring-[#E60050]/15 transition-[border-color,background-color,box-shadow] duration-200";

interface DropdownOption {
  value: string;
  label: string;
  display?: string;
}

interface CustomSelectProps {
  id?: string;
  ariaLabel: string;
  value: string;
  placeholder?: string;
  options: DropdownOption[];
  onChange: (value: string) => void;
  buttonClassName: string;
  menuClassName?: string;
  placement?: "bottom" | "top";
}

function CustomSelect({
  id,
  ariaLabel,
  value,
  placeholder = "Select an option",
  options,
  onChange,
  buttonClassName,
  menuClassName = "w-full",
  placement = "bottom",
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const selected = options.find((opt) => opt.value === value);

  return (
    <div ref={rootRef} className="relative">
      <button
        id={id}
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`${buttonClassName} focus:outline-none focus-visible:outline-none ${
          open ? "border-[#E60050] ring-2 ring-[#E60050]/15 bg-white" : ""
        } flex items-center justify-between gap-1.5 text-left cursor-pointer`}
      >
        <span className={`truncate ${selected ? "text-slate-900" : "text-slate-400"}`}>
          {selected ? selected.display || selected.label : placeholder}
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-slate-400 shrink-0 transition-transform duration-200 ${
            open ? "rotate-180 text-[#E60050]" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={ariaLabel}
          className={`absolute left-0 ${
            placement === "top" ? "bottom-full mb-1.5" : "top-full mt-1.5"
          } z-50 ${menuClassName} max-h-72 overflow-y-auto rounded-xl bg-white border border-slate-200 shadow-[0_16px_40px_-8px_rgba(15,23,42,0.28)] py-1.5`}
        >
          {options.map((opt) => {
            const isActive = opt.value === value;
            return (
              <li key={opt.value} role="option" aria-selected={isActive}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={`w-full px-3 py-2 text-xs text-left flex items-center justify-between gap-2 transition-colors focus:outline-none focus-visible:outline-none focus-visible:bg-slate-100 cursor-pointer ${
                    isActive
                      ? "bg-[#FFF0F5] text-[#E60050] font-bold"
                      : "text-slate-700 hover:bg-slate-50 hover:text-slate-950 font-medium"
                  }`}
                >
                  <span className="truncate">{opt.label}</span>
                  {isActive && <Check className="w-3.5 h-3.5 text-[#E60050] shrink-0" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

const STEPPER_ITEMS = [
  { num: 1, title: "Your\ndetails" },
  { num: 2, title: "Upload\ncreative" },
  { num: 3, title: "Preview\nyour campaign" },
];

export interface VisualizerInteractiveShellProps {
  initialHasStarted?: boolean;
  initialOpenSpecs?: boolean;
  initialFocusFirstName?: boolean;
}

export default function VisualizerInteractiveShell({
  initialHasStarted = false,
  initialOpenSpecs = false,
  initialFocusFirstName = false,
}: VisualizerInteractiveShellProps) {
  const savedLeadJson = useSyncExternalStore(
    subscribeLeadStore,
    getLeadSnapshot,
    getServerLeadSnapshot
  );

  const savedLead = useMemo<VisualizerLead | null>(() => {
    if (!savedLeadJson) return null;
    try {
      const parsed = JSON.parse(savedLeadJson) as VisualizerLead;
      if (parsed && parsed.email && parsed.companyName) return parsed;
    } catch {
      // ignore invalid JSON
    }
    return null;
  }, [savedLeadJson]);

  const [leadDraft, setLeadDraft] = useState<VisualizerLead | null>(null);
  const [hasStarted, setHasStarted] = useState(initialHasStarted);
  const [editingBrief, setEditingBrief] = useState(false);
  const lead = leadDraft ?? savedLead ?? INITIAL_LEAD;
  const isUnlocked = Boolean(savedLead) && !editingBrief;

  const [isSubmittingLead, setIsSubmittingLead] = useState(false);
  const [formError, setFormError] = useState("");
  const [uploadError, setUploadError] = useState("");
  const [exportError, setExportError] = useState("");

  const [tab, setTab] = useState<VisualizerTab>("upload");
  const [studioStep, setStudioStep] = useState<2 | 3>(2);
  const [activeTemplate, setActiveTemplate] = useState<CampaignTemplate>(CAMPAIGN_TEMPLATES[0]);
  const [customTop, setCustomTop] = useState("");
  const [customBottom, setCustomBottom] = useState("");
  const [accentHex, setAccentHex] = useState(CAMPAIGN_TEMPLATES[0].accent);
  const [showBrandBug, setShowBrandBug] = useState(true);
  const [fitMode, setFitMode] = useState<MediaFitMode>("cover");

  const [uploadedMedia, setUploadedMedia] = useState<{ url: string; isVideo: boolean; name: string } | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isAudioMuted, setIsAudioMuted] = useState(true);
  const [showSpecsModal, setShowSpecsModal] = useState(initialOpenSpecs);
  const [isGeneratingMockup, setIsGeneratingMockup] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const previewContainerRef = useRef<HTMLDivElement>(null);
  const firstNameInputRef = useRef<HTMLInputElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const prevUrlRef = useRef<string | null>(null);

  useEffect(() => {
    if (initialFocusFirstName && initialHasStarted) {
      const id = window.requestAnimationFrame(() =>
        firstNameInputRef.current?.focus({ preventScroll: true })
      );
      return () => window.cancelAnimationFrame(id);
    }
  }, [initialFocusFirstName, initialHasStarted]);

  useEffect(() => {
    return () => {
      if (prevUrlRef.current) URL.revokeObjectURL(prevUrlRef.current);
    };
  }, []);

  useEffect(() => {
    const videoActive = isUnlocked && (tab === "video" || Boolean(uploadedMedia?.isVideo));
    if (!videoActive) return;

    const syncPlayback = (visible: boolean) => {
      const vid = videoRef.current;
      if (!vid) return;
      if (visible && !document.hidden) vid.play().catch(() => {});
      else vid.pause();
    };

    const el = sectionRef.current;
    let inView = true;
    let observer: IntersectionObserver | null = null;
    if (el && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        ([entry]) => {
          inView = entry.isIntersecting;
          syncPlayback(inView);
        },
        { threshold: 0.1 }
      );
      observer.observe(el);
    }
    const onVisibility = () => syncPlayback(inView);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [tab, uploadedMedia, isUnlocked]);

  const activeStepperNumber = useMemo(() => {
    if (!isUnlocked) return 1;
    return studioStep;
  }, [isUnlocked, studioStep]);

  const clearUploadedMedia = useCallback(() => {
    if (prevUrlRef.current) {
      URL.revokeObjectURL(prevUrlRef.current);
      prevUrlRef.current = null;
    }
    setUploadedMedia(null);
    setUploadError("");
  }, []);

  const processFile = useCallback(
    (file: File) => {
      if (!isUnlocked) {
        setHasStarted(true);
        return;
      }
      const isVideo = file.type.startsWith("video/") || /\.(mp4|webm|mov)$/i.test(file.name);
      const isImage = file.type.startsWith("image/") || /\.(png|jpe?g|webp|gif)$/i.test(file.name);
      if (!isImage && !isVideo) {
        setUploadError("Unsupported file format. Please choose a PNG, JPG, WebP image or MP4 video.");
        return;
      }
      if (file.size > 25 * 1024 * 1024) {
        setUploadError("File exceeds 25 MB. Please upload a smaller image or compressed MP4 clip.");
        return;
      }

      if (prevUrlRef.current) URL.revokeObjectURL(prevUrlRef.current);
      const url = URL.createObjectURL(file);
      prevUrlRef.current = url;
      setUploadError("");
      setExportError("");
      setUploadedMedia({ url, isVideo, name: file.name });
      setStudioStep(3);
      setTab("upload");
    },
    [isUnlocked]
  );

  const onFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files?.[0]) processFile(e.target.files[0]);
      e.target.value = "";
    },
    [processFile]
  );

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);
      if (!isUnlocked) {
        setHasStarted(true);
        return;
      }
      if (e.dataTransfer.files?.[0]) processFile(e.dataTransfer.files[0]);
    },
    [isUnlocked, processFile]
  );

  const handleSelectTemplate = useCallback(
    (tpl: CampaignTemplate) => {
      setActiveTemplate(tpl);
      setAccentHex(tpl.accent);
      setCustomTop("");
      setCustomBottom("");
      clearUploadedMedia();
      setStudioStep(3);
    },
    [clearUploadedMedia]
  );

  const handleLeadField = useCallback(
    (field: keyof VisualizerLead, value: string) => {
      setLeadDraft((prev) => ({ ...(prev ?? savedLead ?? INITIAL_LEAD), [field]: value }));
      if (formError) setFormError("");
    },
    [formError, savedLead]
  );

  const handleUnlockSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (isSubmittingLead) return;
      const fn = lead.firstName.trim();
      const ln = lead.lastName.trim();
      const comp = lead.companyName.trim();
      const mail = lead.email.trim();
      const wa = lead.whatsapp.trim();
      const obj = lead.objective.trim();

      if (fn.length < 1 || ln.length < 1) {
        setFormError("Please enter your first and last name.");
        return;
      }
      if (comp.length < 1) {
        setFormError("Please enter your company or organisation name.");
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) {
        setFormError("Please enter a valid business email address.");
        return;
      }
      if (wa.replace(/\D/g, "").length < 6) {
        setFormError("Please enter a valid WhatsApp number.");
        return;
      }
      if (!obj) {
        setFormError("Please select your campaign objective.");
        return;
      }

      setIsSubmittingLead(true);
      setFormError("");

      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 4500);

      try {
        try {
          const res = await fetch("/api/inquiries", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            signal: controller.signal,
            body: JSON.stringify({
              fullName: `${fn} ${ln}`,
              companyName: comp,
              email: mail,
              phone: `${lead.dialCode} ${wa}`,
              industry: "Campaign Visualiser Lead",
              service: obj,
              message: `Unlocked In-Bus Campaign Visualiser for ${comp} (${obj}).`,
            }),
          });

          if (res.status >= 400 && res.status < 500) {
            const data = await res.json().catch(() => ({}));
            throw new Error(data.error || "Please check your details and try again.");
          }
        } catch (fetchErr: unknown) {
          // Only block on explicit 4xx validation errors; network/timeout blips still unlock the interactive studio
          if (
            fetchErr instanceof Error &&
            fetchErr.name !== "AbortError" &&
            !fetchErr.message.toLowerCase().includes("fetch") &&
            !fetchErr.message.toLowerCase().includes("network") &&
            !fetchErr.message.toLowerCase().includes("load failed")
          ) {
            throw fetchErr;
          }
        }

        const cleanLead: VisualizerLead = {
          ...lead,
          firstName: fn,
          lastName: ln,
          companyName: comp,
          email: mail,
          whatsapp: wa,
        };
        setLeadDraft(cleanLead);
        try {
          window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(cleanLead));
          window.dispatchEvent(new Event(STORAGE_EVENT));
        } catch {
          // ignore storage quota errors
        }

        const matched = pickTemplateForObjective(obj);
        setActiveTemplate(matched);
        setAccentHex(matched.accent);
        setEditingBrief(false);
        setHasStarted(true);
        setStudioStep(2);
        setTab("upload");
      } catch (err: unknown) {
        setFormError(
          err instanceof Error
            ? err.message
            : "Please check your details and try again."
        );
      } finally {
        window.clearTimeout(timeoutId);
        setIsSubmittingLead(false);
      }
    },
    [lead, isSubmittingLead]
  );

  const activeBrandLabel = useMemo(() => {
    if (lead.companyName.trim()) return lead.companyName.trim();
    if (customTop.trim()) return customTop.trim();
    return activeTemplate.label;
  }, [lead.companyName, customTop, activeTemplate.label]);

  const dispTop =
    customTop.trim() ||
    activeTemplate.headlineTop ||
    (activeTemplate.id === "kigali-skyline" ? activeBrandLabel.toUpperCase() : "");
  const dispBottom =
    customBottom.trim() ||
    activeTemplate.headlineBottom ||
    (activeTemplate.id === "kigali-skyline" ? "Kigali In-Bus Network" : "");
  const isQrVisible = Boolean(activeTemplate.showQr);
  const effectiveSubtitleColor =
    accentHex === "#E60050" ? "#FF5C8D" : accentHex;
  const isVideoMode = isUnlocked && tab === "video";
  const hasUploadedImage = isUnlocked && Boolean(uploadedMedia && !uploadedMedia.isVideo);
  const hasUploadedVideo = isUnlocked && Boolean(uploadedMedia && uploadedMedia.isVideo);
  const showCustomMonitorPreview =
    isUnlocked && (hasUploadedImage || hasUploadedVideo || isVideoMode || studioStep === 3 || Boolean(customTop.trim()) || Boolean(customBottom.trim()));

  const waLink = useMemo(
    () =>
      `https://wa.me/250796883398?text=${encodeURIComponent(
        `Hello Accelerate Media Rwanda, I just created a campaign mock-up on the Visualiser for "${activeBrandLabel}"${
          lead.objective ? ` (${lead.objective})` : ""
        } and would like to discuss Kigali fleet availability.`
      )}`,
    [activeBrandLabel, lead.objective]
  );

  const downloadMockup = useCallback(async () => {
    if (!isUnlocked) {
      setHasStarted(true);
      return;
    }
    try {
      setIsGeneratingMockup(true);
      setExportError("");
      const { exportBusMockupPng } = await import("./visualizerCanvas");
      await exportBusMockupPng({
        brandLabel: activeBrandLabel,
        companyBadge: lead.companyName.trim() || undefined,
        headlineTop: dispTop || activeBrandLabel.toUpperCase() || "YOUR BRAND IN KIGALI",
        headlineBottom: dispBottom || "",
        accentHex,
        bgImageSrc: activeTemplate.bgImageSrc,
        showQr: isQrVisible,
        qrCaption: activeTemplate.qrCaption || "Scan to download",
        showGrowthChart: Boolean(activeTemplate.showGrowthChart),
        showBrandBug,
        uploadedMedia,
        fitMode,
        isVideoMode,
        videoEl: videoRef.current,
      });
    } catch (err) {
      console.error("Failed to generate mockup:", err);
      setExportError("Could not export PNG from browser canvas. Please try uploading a standard JPG/PNG image.");
    } finally {
      setIsGeneratingMockup(false);
    }
  }, [
    isUnlocked,
    activeBrandLabel,
    lead.companyName,
    dispTop,
    dispBottom,
    accentHex,
    activeTemplate.bgImageSrc,
    activeTemplate.qrCaption,
    activeTemplate.showGrowthChart,
    isQrVisible,
    showBrandBug,
    uploadedMedia,
    fitMode,
    isVideoMode,
  ]);

  const handleScreenActivate = useCallback(() => {
    if (!isUnlocked) {
      setHasStarted(true);
      window.requestAnimationFrame(() => firstNameInputRef.current?.focus({ preventScroll: true }));
      return;
    }
    fileRef.current?.click();
  }, [isUnlocked]);

  return (
    <section
      ref={sectionRef}
      id="creative-visualizer"
      className="relative bg-[#060308] text-white border-b border-white/10 overflow-x-clip scroll-mt-[84px] sm:scroll-mt-[124px]"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 42% 65% at 14% 20%, rgba(230,0,80,0.22) 0%, rgba(120,0,48,0.08) 52%, transparent 76%)",
      }}
    >
      <div className="relative flex flex-col lg:block lg:min-h-[700px] xl:min-h-[760px]">
        {/* ─── LEFT OVERLAY COLUMN (Positioned over dark curve on desktop) ─── */}
        <div className="relative lg:absolute lg:inset-y-0 lg:left-0 w-full z-20 flex items-center lg:pointer-events-none">
          <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 pt-10 pb-6 lg:py-10">
            <div className="w-full lg:w-[43%] xl:w-[41%] lg:pointer-events-auto space-y-5 sm:space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span
                  className="text-xs sm:text-sm font-black uppercase tracking-[0.16em] text-[#FF0055]"
                  style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
                >
                  CAMPAIGN VISUALISER
                </span>
                <span className="w-20 sm:w-28 h-[2.5px] rounded-full bg-[#FF0055]" />
              </div>

              <h2
                className="text-[clamp(2.1rem,5.2vw,3.65rem)] font-black uppercase tracking-tight leading-[0.98]"
                style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
              >
                <span className="text-white block">YOUR BRAND</span>
                <span className="text-[#FF0055] block">OUR SCREENS.</span>
              </h2>

              <div className="flex items-stretch gap-3 max-w-md pt-0.5">
                <span className="w-[4.5px] shrink-0 rounded-full bg-[#FF0055]" aria-hidden="true" />
                <p className="text-sm sm:text-[15.5px] text-slate-200 leading-relaxed font-normal">
                  See your campaign come to life on Kigali&apos;s in-bus digital network.
                </p>
              </div>
            </div>

            {/* White 3-Step Launcher & Interactive Studio Card */}
            <div className="light-form-surface rounded-2xl sm:rounded-3xl bg-white text-slate-900 p-5 sm:p-7 shadow-[0_22px_48px_-12px_rgba(0,0,0,0.7)] border border-white/80 space-y-5">
              {/* 3-Step Horizontal Rail */}
              <div className="relative grid grid-cols-3 gap-2 items-start">
                <div
                  className="hidden min-[380px]:block absolute top-4 left-[18%] right-[18%] h-[2px] bg-slate-200 pointer-events-none"
                  aria-hidden="true"
                />
                {STEPPER_ITEMS.map(({ num, title }) => {
                  const isActive = activeStepperNumber === num;
                  const isCompleted = isUnlocked && num < activeStepperNumber;
                  const canJump = isUnlocked;
                  return (
                    <button
                      key={num}
                      type="button"
                      disabled={!canJump}
                      onClick={() => {
                        if (!isUnlocked) return;
                        if (num === 1) {
                          setLeadDraft(lead);
                          setEditingBrief(true);
                        } else if (num === 2) {
                          setTab("upload");
                        } else {
                          setStudioStep(3);
                          if (tab === "upload" && !uploadedMedia) setTab("templates");
                        }
                      }}
                      className={`relative z-10 flex flex-col items-center text-center bg-transparent border-0 p-0 ${
                        canJump ? "cursor-pointer" : "cursor-default"
                      }`}
                    >
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black transition-colors ${
                          isActive || isCompleted
                            ? "bg-[#E60050] text-white shadow-[0_6px_14px_-2px_rgba(230,0,80,0.45)]"
                            : "bg-[#F8FAFC] border-2 border-slate-300 text-slate-500"
                        }`}
                        style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
                      >
                        {isCompleted ? <Check className="w-4 h-4 stroke-[2.5]" /> : num}
                      </span>
                      <span
                        className={`mt-2 text-xs font-bold leading-tight whitespace-pre-line ${
                          isActive ? "text-[#E60050]" : "text-slate-700"
                        }`}
                      >
                        {title}
                      </span>
                    </button>
                  );
                })}
              </div>

              <input
                ref={fileRef}
                type="file"
                accept="image/*,video/*"
                onChange={onFileChange}
                className="sr-only"
                aria-label="Upload campaign poster or video creative"
              />

              {/* STATE 0: Clean Screenshot 5 Welcome State */}
              {!isUnlocked && !hasStarted ? (
                <div className="space-y-5 pt-1">
                  <p className="text-sm text-slate-700 leading-relaxed text-center sm:text-left">
                    Tell us about your campaign and we&apos;ll create a branded mock-up on our in-bus
                    screens.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setHasStarted(true);
                      window.requestAnimationFrame(
                        () => firstNameInputRef.current?.focus({ preventScroll: true })
                      );
                    }}
                    className="w-full py-3.5 px-6 min-h-[48px] rounded-full bg-gradient-to-r from-[#D80048] via-[#E60050] to-[#B0003A] hover:from-[#BF0040] hover:to-[#980032] text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-[0_10px_20px_-6px_rgba(230,0,80,0.45)] hover:-translate-y-0.5 transition-[transform,background-color] duration-150 flex items-center justify-center gap-2.5 cursor-pointer font-heading"
                  >
                    <span>START YOUR PREVIEW</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>

                  <div className="flex items-center justify-between pt-1 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => setShowSpecsModal(true)}
                      className="inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-500 hover:text-[#E60050] transition-colors cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5 text-[#E60050]" />
                      <span className="underline underline-offset-4 decoration-slate-300">
                        1080p Technical Ad Specs
                      </span>
                    </button>
                    <span className="text-[11px] font-semibold text-slate-400">Free instant mock-up</span>
                  </div>
                </div>
              ) : !isUnlocked ? (
                /* STATE 1: Brief Step 1 Form */
                <form onSubmit={handleUnlockSubmit} className="space-y-3 pt-1" noValidate>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-slate-900">
                      Step 1: Your campaign details
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        if (savedLead) {
                          setEditingBrief(false);
                        } else {
                          setHasStarted(false);
                        }
                      }}
                      className="text-[11px] font-semibold text-slate-500 hover:text-[#E60050] cursor-pointer"
                    >
                      Back
                    </button>
                  </div>

                  {formError && (
                    <div
                      role="alert"
                      className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-xs font-semibold text-red-700"
                    >
                      {formError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 min-[400px]:grid-cols-2 gap-2.5">
                    <input
                      ref={firstNameInputRef}
                      type="text"
                      required
                      autoComplete="given-name"
                      placeholder="First name *"
                      aria-label="First name"
                      value={lead.firstName}
                      onChange={(e) => handleLeadField("firstName", e.target.value)}
                      className={INPUT_CLASS}
                    />
                    <input
                      type="text"
                      required
                      autoComplete="family-name"
                      placeholder="Last name *"
                      aria-label="Last name"
                      value={lead.lastName}
                      onChange={(e) => handleLeadField("lastName", e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>

                  <input
                    type="text"
                    required
                    autoComplete="organization"
                    placeholder="Company / Organisation *"
                    aria-label="Company or Organisation"
                    value={lead.companyName}
                    onChange={(e) => handleLeadField("companyName", e.target.value)}
                    className={INPUT_CLASS}
                  />

                  <input
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="Business email *"
                    aria-label="Business email"
                    value={lead.email}
                    onChange={(e) => handleLeadField("email", e.target.value)}
                    className={INPUT_CLASS}
                  />

                  <div className="flex rounded-lg bg-slate-50/70 border border-slate-200 focus-within:bg-white focus-within:border-[#E60050] focus-within:ring-2 focus-within:ring-[#E60050]/15">
                    <div className="bg-slate-100 border-r border-slate-200 rounded-l-lg shrink-0 flex items-center">
                      <CustomSelect
                        ariaLabel="WhatsApp country dial code"
                        value={lead.dialCode}
                        onChange={(val) => handleLeadField("dialCode", val)}
                        options={DIAL_CODES.map((c) => ({
                          value: c.code,
                          label: `${c.flag} ${c.label}`,
                          display: `${c.flag} ${c.code}`,
                        }))}
                        buttonClassName="px-2.5 py-2.5 text-xs font-semibold text-slate-800 bg-transparent focus:outline-none whitespace-nowrap"
                        menuClassName="w-36"
                      />
                    </div>
                    <input
                      type="tel"
                      required
                      autoComplete="tel-national"
                      placeholder="WhatsApp 7XX XXX XXX *"
                      aria-label="WhatsApp phone number"
                      value={lead.whatsapp}
                      onChange={(e) => handleLeadField("whatsapp", e.target.value)}
                      className="flex-1 min-w-0 px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none bg-transparent rounded-r-lg"
                    />
                  </div>

                  <CustomSelect
                    ariaLabel="Campaign objective"
                    value={lead.objective}
                    placeholder="Select campaign objective *"
                    onChange={(val) => handleLeadField("objective", val)}
                    options={CAMPAIGN_OBJECTIVES.map((obj) => ({ value: obj, label: obj }))}
                    buttonClassName={INPUT_CLASS}
                    placement="top"
                  />

                  <button
                    type="submit"
                    disabled={isSubmittingLead}
                    className="w-full py-3.5 px-5 rounded-full bg-gradient-to-r from-[#D80048] via-[#E60050] to-[#B0003A] text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-[0_10px_22px_-6px_rgba(230,0,80,0.48)] disabled:opacity-60 flex items-center justify-center gap-2 cursor-pointer"
                    style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
                  >
                    {isSubmittingLead ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Unlocking Studio...</span>
                      </>
                    ) : (
                      <>
                        <span>Continue to Upload</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              ) : (
                /* STATE 2 & 3: Interactive Creative Studio */
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100">
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full truncate">
                      <CheckCircle2 className="w-3 h-3 shrink-0" />
                      <span className="truncate">{lead.companyName}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setLeadDraft(lead);
                        setEditingBrief(true);
                      }}
                      className="text-[11px] font-semibold text-slate-500 hover:text-[#E60050] underline cursor-pointer shrink-0"
                    >
                      Edit brief
                    </button>
                  </div>

                  <div className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-slate-100 border border-slate-200/80">
                    {[
                      { id: "upload" as const, label: "Upload", icon: Upload },
                      { id: "templates" as const, label: "Styles", icon: Sparkles },
                      { id: "refine" as const, label: "Text", icon: SlidersHorizontal },
                      { id: "video" as const, label: "Video", icon: Film },
                    ].map(({ id, label, icon: Icon }) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => {
                          setTab(id);
                          setExportError("");
                          if (id !== "upload" || uploadedMedia) {
                            setStudioStep(3);
                          }
                        }}
                        className={`py-2 px-1.5 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer ${
                          tab === id
                            ? "bg-white text-[#E60050] shadow-sm font-extrabold"
                            : "text-slate-600 hover:text-slate-950"
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5 shrink-0" />
                        <span>{label}</span>
                      </button>
                    ))}
                  </div>

                  {uploadError && (
                    <div
                      role="alert"
                      className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-xs font-semibold text-red-700"
                    >
                      {uploadError}
                    </div>
                  )}

                  {tab === "upload" && (
                    <div
                      className={`p-4 rounded-2xl border-2 border-dashed text-center space-y-2.5 ${
                        isDragging
                          ? "border-[#E60050] bg-[#FFF0F5]"
                          : "border-slate-200 bg-slate-50/70"
                      }`}
                      onDrop={onDrop}
                      onDragOver={(e) => {
                        e.preventDefault();
                        if (!isDragging) setIsDragging(true);
                      }}
                      onDragLeave={() => setIsDragging(false)}
                    >
                      {uploadedMedia ? (
                        <div className="space-y-2.5">
                          <div className="text-[11px] font-bold text-slate-800 truncate px-2">
                            Loaded: <span className="text-[#E60050]">{uploadedMedia.name}</span>
                          </div>
                          <div className="flex items-center justify-center gap-1.5 text-[11px]">
                            <span className="text-slate-500 font-semibold">Framing:</span>
                            {(["cover", "contain"] as const).map((m) => (
                              <button
                                key={m}
                                type="button"
                                onClick={() => setFitMode(m)}
                                className={`px-2.5 py-1 rounded-md font-bold cursor-pointer ${
                                  fitMode === m
                                    ? "bg-slate-900 text-white"
                                    : "bg-white border border-slate-200 text-slate-600"
                                }`}
                              >
                                {m === "cover" ? "Fill Screen" : "Fit Whole"}
                              </button>
                            ))}
                          </div>
                          <div className="flex items-center justify-center gap-2">
                            <button
                              type="button"
                              onClick={() => fileRef.current?.click()}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-bold cursor-pointer"
                            >
                              <RefreshCw className="w-3.5 h-3.5" />
                              <span>Replace File</span>
                            </button>
                            <button
                              type="button"
                              onClick={clearUploadedMedia}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" />
                              <span>Remove</span>
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="py-1 space-y-2.5">
                          <p className="text-xs font-bold text-slate-800">
                            Drop your 16:9 poster or MP4 creative
                          </p>
                          <button
                            type="button"
                            onClick={() => fileRef.current?.click()}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-950 hover:bg-[#E60050] text-white text-xs font-bold transition-colors cursor-pointer"
                          >
                            <Upload className="w-3.5 h-3.5" />
                            <span>Choose Poster or Video</span>
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {tab === "templates" && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {CAMPAIGN_TEMPLATES.map((tpl) => {
                        const isSelected = activeTemplate.id === tpl.id && !uploadedMedia;
                        return (
                          <button
                            key={tpl.id}
                            type="button"
                            onClick={() => handleSelectTemplate(tpl)}
                            className={`p-2.5 rounded-xl border text-left text-xs font-bold cursor-pointer transition-colors focus:outline-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60050]/40 ${
                              isSelected
                                ? "bg-[#FFF0F5] border-[#E60050] text-[#E60050]"
                                : "bg-slate-50 border-slate-200 text-slate-800 hover:border-slate-300 hover:bg-slate-100/70"
                            }`}
                          >
                            {tpl.label}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {tab === "refine" && (
                    <div className="space-y-2.5">
                      <input
                        type="text"
                        placeholder="Headline line 1 (e.g. Advertise Here)"
                        value={customTop}
                        onChange={(e) => {
                          clearUploadedMedia();
                          setCustomTop(e.target.value);
                          setStudioStep(3);
                        }}
                        className={INPUT_CLASS}
                      />
                      <input
                        type="text"
                        placeholder="Headline line 2 (optional subtitle)"
                        value={customBottom}
                        onChange={(e) => {
                          clearUploadedMedia();
                          setCustomBottom(e.target.value);
                          setStudioStep(3);
                        }}
                        className={INPUT_CLASS}
                      />
                      <div className="flex items-center justify-between pt-0.5">
                        <span className="text-xs font-bold text-slate-700">Accent:</span>
                        <div className="flex items-center gap-1.5">
                          {ACCENT_SWATCHES.map((hex) => (
                            <button
                              key={hex}
                              type="button"
                              aria-label={`Select color ${hex}`}
                              onClick={() => {
                                clearUploadedMedia();
                                setAccentHex(hex);
                                setStudioStep(3);
                              }}
                              className={`w-5 h-5 rounded-full border cursor-pointer ${
                                accentHex === hex ? "ring-2 ring-[#E60050] ring-offset-1" : "border-slate-300"
                              }`}
                              style={{ backgroundColor: hex }}
                            />
                          ))}
                        </div>
                        <label className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={showBrandBug}
                            onChange={(e) => setShowBrandBug(e.target.checked)}
                            className="accent-[#E60050]"
                          />
                          <span>Logo</span>
                        </label>
                      </div>
                    </div>
                  )}

                  {tab === "video" && (
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2">
                      <span className="text-xs text-slate-700 font-medium">
                        1080p in-bus motion preview
                      </span>
                      <button
                        type="button"
                        onClick={() => setIsAudioMuted((m) => !m)}
                        className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                      >
                        {isAudioMuted ? (
                          <VolumeX className="w-3.5 h-3.5 text-slate-500" />
                        ) : (
                          <Volume2 className="w-3.5 h-3.5 text-emerald-600" />
                        )}
                        <span>{isAudioMuted ? "Unmute" : "Sound On"}</span>
                      </button>
                    </div>
                  )}

                  {exportError && (
                    <div
                      role="alert"
                      className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-xs font-semibold text-red-700"
                    >
                      {exportError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={downloadMockup}
                      disabled={isGeneratingMockup}
                      className="py-3 px-4 rounded-full bg-gradient-to-r from-[#D80048] to-[#E60050] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md cursor-pointer disabled:opacity-60"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{isGeneratingMockup ? "Rendering..." : "Download PNG"}</span>
                    </button>
                    <a
                      href={waLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-3 px-4 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Send via WhatsApp</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => previewContainerRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })}
                    className="lg:hidden w-full py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>View Live Preview on Bus Screen ↓</span>
                  </button>
                </div>
              )}
            </div>
            </div>
          </div>
        </div>

        {/* ─── RIGHT BUS VISUAL LAYER (Image 2 close-up passenger perspective) ─── */}
        <div
          id="visualizer-screen-preview"
          ref={previewContainerRef}
          className="w-full lg:w-[63%] xl:w-[61%] lg:ml-auto px-4 pb-10 lg:p-0 relative"
        >
          <div
            className={`relative w-full rounded-2xl lg:rounded-none overflow-hidden bg-[#060308] border lg:border-0 transition-[border-color,box-shadow] duration-200 select-none ${
              isDragging
                ? "border-[#FF0055] ring-4 ring-[#FF0055]/30"
                : "border-white/15"
            }`}
            style={{
              aspectRatio: `${BUS_PHOTO_DIMENSIONS.width} / ${BUS_PHOTO_DIMENSIONS.height}`,
            }}
            onDrop={onDrop}
            onDragOver={(e) => {
              e.preventDefault();
              if (!isDragging) setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
          >
            <picture className="block w-full h-full pointer-events-none">
              <source media="(max-width: 640px)" srcSet="/images/visualizer/bus-closeup-clean-mobile.webp" />
              <img
                src="/images/visualizer/bus-closeup-clean.webp"
                alt="Close-up commuter perspective inside Kigali bus looking at Advertise Here overhead display"
                width={1248}
                height={1008}
                loading="lazy"
                fetchPriority="low"
                decoding="async"
                className="w-full h-full object-cover object-center pointer-events-none"
              />
            </picture>

            {/* Sweeping Diagonal Curved Dark-Crimson Transition Mask on Desktop */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="hidden lg:block absolute inset-y-0 left-0 h-full w-[42%] pointer-events-none z-10"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="visCurveGrad" x1="0" y1="50" x2="100" y2="50" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#060308" stopOpacity="1" />
                  <stop offset="68%" stopColor="#14020B" stopOpacity="0.96" />
                  <stop offset="100%" stopColor="#2B0015" stopOpacity="0.82" />
                </linearGradient>
              </defs>
              <path
                d="M 0 0 L 76 0 C 56 32, 34 68, 12 100 L 0 100 Z"
                fill="url(#visCurveGrad)"
              />
              <path
                d="M 76 0 C 56 32, 34 68, 12 100"
                stroke="#FF0055"
                strokeOpacity="0.35"
                strokeWidth="0.6"
                fill="none"
              />
            </svg>

            {/* Bottom Dark Vignette Blending Smoothly into Built For Brands */}
            <div
              className="hidden lg:block absolute inset-x-0 bottom-0 h-16 pointer-events-none z-10"
              style={{
                background: "linear-gradient(180deg, transparent 0%, rgba(5,5,7,0.75) 100%)",
              }}
            />

            {/* Overhead Display Interactive Screen Area */}
            <div
              role="button"
              tabIndex={0}
              onClick={handleScreenActivate}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleScreenActivate();
                }
              }}
              aria-label="In-bus screen preview — click to customize or upload your creative"
              className={`group/screen absolute z-20 overflow-hidden cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#FF0055] ${
                showCustomMonitorPreview ? "bg-[#050508]" : ""
              }`}
              style={BUS_PHOTO_DIMENSIONS.screenCss}
            >
              {showCustomMonitorPreview && (isVideoMode || hasUploadedVideo) ? (
                <div className="relative w-full h-full bg-[#050508] overflow-hidden">
                  <video
                    ref={videoRef}
                    src={
                      hasUploadedVideo && uploadedMedia
                        ? uploadedMedia.url
                        : "/videos/hero-reel-web.mp4"
                    }
                    poster="/videos/video-thumbnail.webp"
                    preload="metadata"
                    autoPlay
                    loop
                    muted={isAudioMuted}
                    playsInline
                    className={`w-full h-full -skew-y-[1.45deg] scale-[1.045] ${
                      fitMode === "contain" ? "object-contain" : "object-cover"
                    }`}
                  />
                </div>
              ) : showCustomMonitorPreview && hasUploadedImage && uploadedMedia ? (
                <div className="relative w-full h-full bg-[#050508] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={uploadedMedia.url}
                    alt="Uploaded campaign preview inside bus"
                    className={`w-full h-full -skew-y-[1.45deg] scale-[1.045] ${
                      fitMode === "contain" ? "object-contain" : "object-cover"
                    }`}
                  />
                </div>
              ) : showCustomMonitorPreview ? (
                <div
                  className="relative w-full h-full -skew-y-[1.45deg] scale-[1.04] flex flex-col justify-between p-3 sm:p-5 text-white overflow-hidden"
                  style={{
                    background:
                      "linear-gradient(135deg, #0F0618 0%, #5B0436 52%, #C9004E 100%)",
                  }}
                >
                  <Image
                    src={activeTemplate.bgImageSrc}
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 55vw, 35vw"
                    className="object-cover object-center opacity-70 pointer-events-none"
                  />
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        "linear-gradient(125deg, rgba(10,6,18,0.88) 0%, rgba(68,5,38,0.56) 58%, rgba(212,0,75,0.24) 100%)",
                    }}
                    aria-hidden="true"
                  />
                  <div className="relative z-10 flex items-start justify-between gap-2">
                    {showBrandBug ? (
                      <div className="inline-flex items-center gap-1.5 w-fit">
                        <BrandMarkSvg className="h-3.5 w-auto sm:h-5" />
                        <BrandWordmarkSvg
                          theme="dark"
                          strokeWidth={10.5}
                          className="h-3.5 sm:h-4.5 w-auto drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]"
                        />
                      </div>
                    ) : (
                      <span />
                    )}

                    <div className="flex items-center gap-1.5 shrink-0">
                      {lead.companyName.trim() && (
                        <span className="px-2 py-0.5 rounded-full bg-black/55 border border-white/25 text-[9px] sm:text-[10px] font-extrabold uppercase tracking-wider text-white backdrop-blur-xs truncate max-w-[110px] sm:max-w-[140px]">
                          {lead.companyName.trim()}
                        </span>
                      )}
                      {activeTemplate.showGrowthChart && (
                        <span className="p-1 rounded-md bg-black/45 border border-white/20">
                          <TrendingUp className="w-3.5 h-3.5 text-white" />
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="relative z-10 mt-auto flex items-end justify-between gap-3">
                    <div className={isQrVisible ? "max-w-[70%]" : "max-w-[92%]"}>
                      {dispTop && (
                        <div
                          className="font-extrabold leading-tight drop-shadow-[0_2px_6px_rgba(0,0,0,0.75)]"
                          style={{
                            fontFamily: "var(--font-montserrat), Montserrat, sans-serif",
                            fontSize: "clamp(10px, 1.45vw, 20px)",
                          }}
                        >
                          {dispTop}
                        </div>
                      )}
                      {dispBottom && (
                        <div
                          className="font-black leading-tight uppercase drop-shadow-[0_2px_6px_rgba(0,0,0,0.75)]"
                          style={{
                            color: effectiveSubtitleColor,
                            fontFamily: "var(--font-montserrat), Montserrat, sans-serif",
                            fontSize: "clamp(10px, 1.45vw, 20px)",
                          }}
                        >
                          {dispBottom}
                        </div>
                      )}
                    </div>

                    {isQrVisible && (
                      <div className="shrink-0 rounded-md bg-white p-1 sm:p-1.5 shadow-lg text-center w-11 sm:w-14">
                        <svg viewBox="0 0 11 11" className="w-full h-auto text-slate-900" aria-hidden="true">
                          <path
                            fill="currentColor"
                            d="M0 0h3v1H0zm4 0h1v1H4zm2 0h1v1H6zm2 0h3v1H8zM0 1h1v1H0zm2 0h1v1H2zm5 0h1v1H7zm3 0h1v1h-1zM0 2h3v1H0zm4 0h3v1H4zm4 0h3v1H8zM4 3h1v1H4zm2 0h1v1H6zM0 4h1v1H0zm2 0h2v1H2zm5 0h2v1H7zm3 0h1v1h-1zM1 5h1v1H1zm3 0h2v1H4zm3 0h2v1H7zM0 6h2v1H0zm4 0h1v1H4zm2 0h1v1H6zm2 0h1v1H8zm2 0h1v1h-1zM4 7h2v1H4zm3 0h1v1H7zM0 8h3v1H0zm4 0h1v1H4zm2 0h1v1H6zm2 0h2v1H8zM0 9h1v1H0zm2 0h1v1H2zm5 0h2v1H7zm3 0h1v1h-1zM0 10h3v1H0zm4 0h2v1H4zm3 0h1v1H7zm2 0h2v1H9z"
                          />
                        </svg>
                        <div className="mt-0.5 text-[6px] sm:text-[7px] font-black text-[#D10046] leading-none uppercase truncate">
                          Scan
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      {showSpecsModal && (
        <VisualizerSpecsModal isOpen={showSpecsModal} onClose={() => setShowSpecsModal(false)} />
      )}
    </section>
  );
}
