"use client";

import React, { useState, useRef, useCallback, useEffect, useMemo, memo, useSyncExternalStore } from "react";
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
  Lock,
  MonitorPlay,
  Pencil,
  SlidersHorizontal,
  Loader2,
  ChevronDown,
  TrendingUp,
  Check,
} from "lucide-react";
import { BrandMarkSvg } from "@/components/common/BrandLogo";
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
  "w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-200 text-slate-900 text-sm placeholder:text-slate-400 focus:outline-none focus:border-[#E60050] focus:ring-2 focus:ring-[#E60050]/15 transition-[border-color,box-shadow] duration-200";

const MINI_PILLARS = [
  { icon: Upload, title: "Upload", subtitle: "your creative" },
  { icon: MonitorPlay, title: "Preview", subtitle: "in context" },
  { icon: Download, title: "Download", subtitle: "your mock-up" },
];

const WORKFLOW_STEPS = [
  {
    num: "1",
    id: "upload" as const,
    icon: Upload,
    title: "1. Upload",
    desc: "Add your campaign creative (JPG, PNG or MP4).",
  },
  {
    num: "2",
    id: "preview" as const,
    icon: MonitorPlay,
    title: "2. Preview",
    desc: "See it on a real in-bus screen in a Kigali bus.",
  },
  {
    num: "3",
    id: "refine" as const,
    icon: Pencil,
    title: "3. Refine",
    desc: "Adjust and fine-tune your creative.",
  },
  {
    num: "4",
    id: "download" as const,
    icon: Download,
    title: "4. Download",
    desc: "Get a high-quality mock-up for internal approval.",
  },
];

const QR_MATRIX = [
  "11101010111",
  "10100100101",
  "11101110111",
  "00001010000",
  "10110101101",
  "01011011010",
  "11001010101",
  "00001101000",
  "11101010110",
  "10100110011",
  "11101101101",
];

function ScreenQrBadge({ caption }: { caption: string }) {
  const words = caption.trim().split(/\s+/);
  const firstLine = words.length > 1 ? words[0] : caption;
  const secondLine = words.length > 1 ? words.slice(1).join(" ") : "";

  return (
    <div className="bg-white rounded-[3px] sm:rounded-[4px] p-0.5 sm:p-1 shadow-[0_6px_16px_rgba(0,0,0,0.45)] flex flex-col items-center shrink-0">
      <svg
        viewBox="0 0 11 11"
        className="w-5 h-5 sm:w-6 sm:h-6 xl:w-7 xl:h-7 text-slate-900"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        {QR_MATRIX.map((row, r) =>
          row.split("").map((cell, c) =>
            cell === "1" ? (
              <rect key={`${r}-${c}`} x={c} y={r} width={1} height={1} fill="currentColor" />
            ) : null
          )
        )}
      </svg>
      {caption && (
        <div className="mt-0.5 px-0.5 text-center leading-[1.05]">
          <span className="block text-[3.2px] sm:text-[3.8px] font-extrabold text-[#D10046] whitespace-nowrap">
            {firstLine}
          </span>
          {secondLine && (
            <span className="block text-[3px] sm:text-[3.5px] font-bold text-slate-900 whitespace-nowrap">
              {secondLine}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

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
        className={`${buttonClassName} flex items-center justify-between gap-1.5 text-left cursor-pointer`}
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
          className={`absolute left-0 top-full mt-1.5 z-50 ${menuClassName} max-h-56 overflow-y-auto rounded-xl bg-white border border-slate-200 shadow-[0_16px_40px_-8px_rgba(15,23,42,0.2)] py-1.5`}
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
                  className={`w-full px-3 py-2 text-xs text-left flex items-center justify-between gap-2 transition-colors cursor-pointer ${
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

interface TemplateOptionButtonProps {
  template: CampaignTemplate;
  isSelected: boolean;
  onSelect: (item: CampaignTemplate) => void;
}

const TemplateOptionButton = memo(function TemplateOptionButton({
  template,
  isSelected,
  onSelect,
}: TemplateOptionButtonProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(template)}
      className={`w-full text-left px-3.5 py-2.5 rounded-xl border transition-[background-color,border-color,box-shadow] duration-200 cursor-pointer flex items-center gap-3 ${
        isSelected
          ? "bg-[#FFF5F8] border-[#E60050] shadow-sm"
          : "bg-slate-50/70 border-slate-200 hover:bg-white hover:border-slate-300"
      }`}
    >
      <span
        className="w-3 h-3 rounded-full shrink-0 border border-black/10"
        style={{ backgroundColor: template.accent }}
      />
      <div className="flex-1 min-w-0">
        <div
          className="text-xs font-extrabold text-slate-900 truncate"
          style={{ fontFamily: "Montserrat, sans-serif" }}
        >
          {template.label}
        </div>
        <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
          {template.tag}
        </div>
      </div>
      <span
        className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
          isSelected ? "border-[#E60050]" : "border-slate-300"
        }`}
      >
        {isSelected && <span className="w-2 h-2 rounded-full bg-[#E60050]" />}
      </span>
    </button>
  );
});

export default function LandingCreativeVisualizer() {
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
      // Ignore malformed storage entry
    }
    return null;
  }, [savedLeadJson]);

  const [leadDraft, setLeadDraft] = useState<VisualizerLead | null>(null);
  const [editingBrief, setEditingBrief] = useState(false);
  const lead = leadDraft ?? savedLead ?? INITIAL_LEAD;
  const isUnlocked = Boolean(savedLead) && !editingBrief;

  const [isSubmittingLead, setIsSubmittingLead] = useState(false);
  const [formError, setFormError] = useState("");
  const [lockNotice, setLockNotice] = useState(false);

  const [tab, setTab] = useState<VisualizerTab>("upload");
  const [activeTemplate, setActiveTemplate] = useState<CampaignTemplate>(CAMPAIGN_TEMPLATES[0]);
  const [customTop, setCustomTop] = useState("");
  const [customBottom, setCustomBottom] = useState("");
  const [accentHex, setAccentHex] = useState("#E60050");
  const [showQr, setShowQr] = useState(false);
  const [showBrandBug, setShowBrandBug] = useState(true);
  const [fitMode, setFitMode] = useState<MediaFitMode>("cover");

  const [uploadedMedia, setUploadedMedia] = useState<{ url: string; isVideo: boolean } | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isAudioMuted, setIsAudioMuted] = useState(true);
  const [showSpecsModal, setShowSpecsModal] = useState(false);
  const [isGeneratingMockup, setIsGeneratingMockup] = useState(false);
  const [isSectionInView, setIsSectionInView] = useState(true);

  const sectionRef = useRef<HTMLElement>(null);
  const firstNameInputRef = useRef<HTMLInputElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const uploadedVideoRef = useRef<HTMLVideoElement>(null);
  const prevUrlRef = useRef<string | null>(null);
  const lockTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (prevUrlRef.current) URL.revokeObjectURL(prevUrlRef.current);
      if (lockTimerRef.current !== null) window.clearTimeout(lockTimerRef.current);
    };
  }, []);

  // Pause videos off-screen or when browser tab is hidden (only active when video mode is mounted)
  useEffect(() => {
    const videoActive = isUnlocked && (tab === "video" || Boolean(uploadedMedia?.isVideo));
    if (!videoActive) return;

    const syncPlayback = (visible: boolean) => {
      const shouldPlay = visible && !document.hidden;
      for (const vid of [videoRef.current, uploadedVideoRef.current]) {
        if (!vid) continue;
        if (shouldPlay) {
          vid.play().catch(() => {});
        } else {
          vid.pause();
        }
      }
    };

    const el = sectionRef.current;
    let inView = true;
    let observer: IntersectionObserver | null = null;

    if (el && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        ([entry]) => {
          inView = entry.isIntersecting;
          setIsSectionInView(inView);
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

  const clearUploadedMedia = useCallback(() => {
    if (prevUrlRef.current) {
      URL.revokeObjectURL(prevUrlRef.current);
      prevUrlRef.current = null;
    }
    setUploadedMedia(null);
  }, []);

  const promptUnlock = useCallback(() => {
    setLockNotice(true);
    firstNameInputRef.current?.focus({ preventScroll: false });
    if (lockTimerRef.current !== null) window.clearTimeout(lockTimerRef.current);
    lockTimerRef.current = window.setTimeout(() => setLockNotice(false), 3800);
  }, []);

  const processFile = useCallback(
    (file: File) => {
      if (!isUnlocked) {
        promptUnlock();
        return;
      }
      const isVideo = file.type.startsWith("video/");
      const isImage = file.type.startsWith("image/");
      if (!isImage && !isVideo) return;

      if (prevUrlRef.current) URL.revokeObjectURL(prevUrlRef.current);
      const url = URL.createObjectURL(file);
      prevUrlRef.current = url;
      setUploadedMedia({ url, isVideo });
      setTab("upload");
    },
    [isUnlocked, promptUnlock]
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
        promptUnlock();
        return;
      }
      if (e.dataTransfer.files?.[0]) processFile(e.dataTransfer.files[0]);
    },
    [isUnlocked, processFile, promptUnlock]
  );

  const handleSelectTemplate = useCallback(
    (tpl: CampaignTemplate) => {
      setActiveTemplate(tpl);
      setAccentHex(tpl.accent);
      setShowQr(Boolean(tpl.showQr));
      setCustomTop("");
      setCustomBottom("");
      clearUploadedMedia();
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

      try {
        const res = await fetch("/api/inquiries", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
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

        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(data.error || "Unable to unlock visualiser. Please check your details.");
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
          // Ignore storage quota errors
        }

        const matched = pickTemplateForObjective(obj);
        setActiveTemplate(matched);
        setAccentHex(matched.accent);
        setShowQr(Boolean(matched.showQr));
        setEditingBrief(false);
        setLockNotice(false);
        setTab("upload");
      } catch (err: unknown) {
        setFormError(
          err instanceof Error
            ? err.message
            : "Something went wrong. Please try again or reach us on WhatsApp."
        );
      } finally {
        setIsSubmittingLead(false);
      }
    },
    [lead]
  );

  const dispTop = customTop.trim() || activeTemplate.headlineTop;
  const dispBottom = customBottom.trim() || activeTemplate.headlineBottom;
  const isVideoMode = isUnlocked && tab === "video";
  const hasUploadedImage = isUnlocked && Boolean(uploadedMedia && !uploadedMedia.isVideo);
  const hasUploadedVideo = isUnlocked && Boolean(uploadedMedia && uploadedMedia.isVideo);

  const activeBrandLabel = useMemo(() => {
    if (lead.companyName.trim()) return lead.companyName.trim();
    if (customTop.trim()) return customTop.trim();
    return activeTemplate.label;
  }, [lead.companyName, customTop, activeTemplate.label]);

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
      promptUnlock();
      return;
    }
    try {
      setIsGeneratingMockup(true);
      const { exportBusMockupPng } = await import("./visualizerCanvas");
      await exportBusMockupPng({
        brandLabel: activeBrandLabel,
        headlineTop: dispTop,
        headlineBottom: dispBottom,
        accentHex,
        showSkyline: Boolean(activeTemplate.showSkyline),
        showQr,
        qrCaption: activeTemplate.qrCaption || "Scan for info",
        showGrowthChart: Boolean(activeTemplate.showGrowthChart),
        showBrandBug,
        uploadedMedia,
        fitMode,
        isVideoMode,
        videoEl: videoRef.current,
      });
    } catch (err) {
      console.error("Failed to generate mockup:", err);
    } finally {
      setIsGeneratingMockup(false);
    }
  }, [
    isUnlocked,
    promptUnlock,
    activeBrandLabel,
    dispTop,
    dispBottom,
    accentHex,
    activeTemplate.showSkyline,
    activeTemplate.qrCaption,
    activeTemplate.showGrowthChart,
    showQr,
    showBrandBug,
    uploadedMedia,
    fitMode,
    isVideoMode,
  ]);

  const handleScreenActivate = useCallback(() => {
    if (!isUnlocked) {
      promptUnlock();
      return;
    }
    fileRef.current?.click();
  }, [isUnlocked, promptUnlock]);

  const handleWorkflowStepClick = useCallback(
    (stepId: (typeof WORKFLOW_STEPS)[number]["id"]) => {
      if (!isUnlocked) {
        promptUnlock();
        return;
      }
      if (stepId === "upload") {
        setTab("upload");
        fileRef.current?.click();
      } else if (stepId === "preview") {
        sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      } else if (stepId === "refine") {
        setTab("refine");
      } else if (stepId === "download") {
        downloadMockup();
      }
    },
    [isUnlocked, promptUnlock, downloadMockup]
  );

  return (
    <section
      ref={sectionRef}
      id="creative-visualizer"
      className="py-12 sm:py-16 lg:py-20 bg-[#FAFBFD] text-slate-950 relative overflow-hidden border-b border-slate-200/80 scroll-mt-20 sm:scroll-mt-[124px]"
    >
      {/* Subtle light-mode brand atmospheric glow */}
      <div
        className="absolute -bottom-32 -right-32 w-[620px] h-[620px] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(230, 0, 80, 0.08) 0%, rgba(230, 0, 80, 0.02) 45%, transparent 72%)",
        }}
      />

      <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-8 lg:px-10 xl:px-14 relative z-10 space-y-10 sm:space-y-12">
        {/* ════════════════════════════════════════════════════════════════
            UPPER 3-COLUMN WORKSPACE (Left Intro + Center Bus + Right Card)
        ════════════════════════════════════════════════════════════════ */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(255px,0.92fr)_minmax(0,1.42fr)_minmax(320px,1.06fr)] gap-7 lg:gap-7 xl:gap-10 items-center">
          {/* ─── LEFT COLUMN: Eyebrow, Heading, Intro & 3 Mini Step Icons ─── */}
          <div className="space-y-5 sm:space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-[2.5px] rounded-full bg-[#E60050] shrink-0" />
                <span
                  className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-slate-800"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  Campaign Visualiser
                </span>
              </div>

              <h2
                className="text-[clamp(1.85rem,4.8vw,2.65rem)] lg:text-[2.45rem] xl:text-[2.9rem] font-black tracking-tight leading-[1.03] text-slate-950"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                <span className="block">Your brand.</span>
                <span className="block text-[#E60050]">Our screens.</span>
              </h2>

              <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-md">
                Create a realistic in-bus mock-up, tailored to your campaign. Upload your creative,
                preview it on our in-bus screens and download a high-quality visual for your
                presentation or team approval.
              </p>
            </div>

            {/* 3 Vertical-Divided Mini Step Icons */}
            <div className="grid grid-cols-3 divide-x divide-slate-200/90 pt-1 max-w-sm">
              {MINI_PILLARS.map(({ icon: Icon, title, subtitle }, index) => (
                <div
                  key={title}
                  className={`flex flex-col items-center text-center px-2 sm:px-3 ${
                    index === 0 ? "pl-0" : ""
                  }`}
                >
                  <div className="w-9 h-9 rounded-lg bg-[#FFF0F5] border border-[#E60050]/15 flex items-center justify-center text-[#E60050] mb-2">
                    <Icon className="w-4 h-4 stroke-[2.2]" />
                  </div>
                  <div
                    className="text-xs font-extrabold text-slate-950 leading-tight"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    {title}
                  </div>
                  <div className="text-[11px] text-slate-500 leading-tight mt-0.5">{subtitle}</div>
                </div>
              ))}
            </div>

            {/* Technical Ad Specs Link */}
            <div className="pt-1">
              <button
                type="button"
                onClick={() => setShowSpecsModal(true)}
                className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-[#E60050] transition-colors cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 text-[#E60050]" />
                <span className="underline underline-offset-4 decoration-slate-300 hover:decoration-[#E60050]">
                  View 1080p Technical Ad Specs
                </span>
              </button>
            </div>
          </div>

          {/* ─── CENTER COLUMN: Clean Kigali Bus Interior + Live In-Bus Screen ─── */}
          <div className="space-y-3">
            <div
              className={`relative w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_24px_60px_-14px_rgba(15,23,42,0.24)] border transition-[transform,border-color,box-shadow] duration-200 bg-slate-200 select-none ${
                isDragging
                  ? "border-[#E60050] ring-4 ring-[#E60050]/25 scale-[1.01]"
                  : "border-slate-200/90"
              }`}
              style={{ aspectRatio: `${BUS_PHOTO_DIMENSIONS.width} / ${BUS_PHOTO_DIMENSIONS.height}` }}
              onDrop={onDrop}
              onDragOver={(e) => {
                e.preventDefault();
                if (!isDragging) setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
            >
              <Image
                src="/images/visualizer/bus-interior-your-brand-clean.jpg"
                alt="Inside Kigali transit bus — overhead digital advertising screen in context"
                fill
                loading="eager"
                quality={85}
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-center pointer-events-none"
              />

              {/* Pixel-Calibrated Interactive Overhead Monitor Overlay */}
              <div
                role="button"
                tabIndex={0}
                aria-label={
                  isUnlocked
                    ? "Click or drop file onto in-bus screen to upload your creative"
                    : "Complete the campaign brief form to unlock screen upload"
                }
                title={
                  isUnlocked
                    ? "Click screen or drop file to upload your creative"
                    : "Tell us about your campaign on the right to unlock uploads"
                }
                onClick={handleScreenActivate}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleScreenActivate();
                  }
                }}
                className="group/screen absolute z-20 overflow-hidden cursor-pointer rounded-[3px] transition-shadow duration-200 hover:ring-2 hover:ring-[#E60050] focus:outline-none focus:ring-2 focus:ring-[#E60050]"
                style={{
                  ...BUS_PHOTO_DIMENSIONS.screenCss,
                  boxShadow: "inset 0 0 12px rgba(0,0,0,0.45)",
                }}
              >
                {/* Mode 1: Video Loop (Built-in Reel or Uploaded Video) */}
                {isVideoMode || hasUploadedVideo ? (
                  <div className="relative w-full h-full bg-black">
                    <video
                      ref={videoRef}
                      src={hasUploadedVideo && uploadedMedia ? uploadedMedia.url : "/videos/hero-reel-web.mp4"}
                      poster="/videos/video-thumbnail.webp"
                      preload="metadata"
                      autoPlay
                      loop
                      muted={isAudioMuted}
                      playsInline
                      className={`w-full h-full ${
                        fitMode === "contain" ? "object-contain" : "object-cover"
                      }`}
                    />
                    <div className="absolute bottom-1.5 left-1.5 z-30 flex items-center gap-1 bg-black/75 px-1.5 py-0.5 rounded text-[7px] font-mono text-white">
                      <span
                        className={`w-1.5 h-1.5 rounded-full bg-emerald-400 ${
                          isSectionInView ? "animate-pulse" : ""
                        }`}
                      />
                      <span>1080p LIVE</span>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsAudioMuted((m) => !m);
                      }}
                      aria-label={isAudioMuted ? "Unmute video audio" : "Mute video audio"}
                      className="absolute bottom-1.5 right-1.5 z-30 p-1 rounded bg-black/75 hover:bg-black text-white cursor-pointer"
                    >
                      {isAudioMuted ? (
                        <VolumeX className="w-2.5 h-2.5" />
                      ) : (
                        <Volume2 className="w-2.5 h-2.5 text-emerald-400" />
                      )}
                    </button>
                    {hasUploadedVideo && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          clearUploadedMedia();
                          setTab("templates");
                        }}
                        aria-label="Remove uploaded video"
                        className="absolute top-1.5 right-1.5 z-30 w-5 h-5 rounded-full bg-black/80 border border-white/30 flex items-center justify-center hover:bg-[#E60050] transition-colors cursor-pointer"
                      >
                        <X className="w-3 h-3 text-white" />
                      </button>
                    )}
                  </div>
                ) : hasUploadedImage && uploadedMedia ? (
                  /* Mode 2: Uploaded Still Artwork */
                  <div className="relative w-full h-full bg-[#08090E]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={uploadedMedia.url}
                      alt="Uploaded brand campaign creative previewed inside Kigali bus"
                      className={`w-full h-full ${
                        fitMode === "contain" ? "object-contain p-1" : "object-cover"
                      }`}
                    />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        clearUploadedMedia();
                        setTab("templates");
                      }}
                      aria-label="Remove uploaded image"
                      title="Remove image"
                      className="absolute top-1.5 right-1.5 z-30 w-5 h-5 rounded-full bg-black/80 border border-white/30 flex items-center justify-center hover:bg-[#E60050] transition-colors cursor-pointer"
                    >
                      <X className="w-3 h-3 text-white" />
                    </button>
                  </div>
                ) : (
                  /* Mode 3: Default Sample Campaign / Template / Live Editor Preview */
                  <div
                    className="relative w-full h-full overflow-hidden flex flex-col justify-between p-2 sm:p-2.5"
                    style={{
                      background: `linear-gradient(125deg, #160618 0%, #590434 52%, ${
                        accentHex === "#FFFFFF" ? "#9E064B" : accentHex
                      } 100%)`,
                    }}
                  >
                    {activeTemplate.showSkyline && (
                      <Image
                        src="/images/routes/dest-convention-area.jpg"
                        alt=""
                        fill
                        loading="eager"
                        quality={85}
                        sizes="360px"
                        className={`object-cover object-[70%_40%] brightness-110 saturate-125 pointer-events-none ${
                          dispTop || dispBottom ? "opacity-75" : "opacity-90"
                        }`}
                      />
                    )}

                    {/* Left readability + signature diagonal magenta sweep */}
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          "linear-gradient(108deg, rgba(16,8,24,0.86) 0%, rgba(92,4,48,0.68) 44%, rgba(212,0,75,0.34) 72%, rgba(16,8,24,0.08) 100%)",
                      }}
                    />

                    {/* Subtle sweeping bottom pink wave curve inside screen */}
                    <div
                      className="absolute -bottom-3 -left-4 w-[82%] h-[42%] rounded-tr-[100%] pointer-events-none"
                      style={{
                        background: `linear-gradient(90deg, ${
                          accentHex === "#FFFFFF" ? "#E60050" : accentHex
                        }55 0%, transparent 90%)`,
                      }}
                    />

                    {/* Crisp native-scaled Top-Left BrandLogo Bug */}
                    {showBrandBug && (
                      <div className="relative z-10 inline-flex items-center gap-1 sm:gap-1.5 w-fit drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)] pointer-events-none">
                        <BrandMarkSvg className="h-3 w-auto sm:h-4 xl:h-[18px]" />
                        <div className="flex flex-col leading-none">
                          <span
                            className="text-[7px] sm:text-[9px] xl:text-[10px] font-bold text-white tracking-tight leading-none"
                            style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
                          >
                            Accelerate
                          </span>
                          <span
                            className="text-[3.5px] sm:text-[4.5px] xl:text-[5px] font-bold text-[#FF4769] uppercase tracking-[0.34em] leading-none mt-[1px]"
                            style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
                          >
                            MEDIA
                          </span>
                        </div>
                      </div>
                    )}

                    {activeTemplate.showGrowthChart && (
                      <div className="absolute top-1.5 right-1.5 sm:top-2 sm:right-2.5 z-10 p-1 rounded bg-white/15 border border-white/25 text-white pointer-events-none">
                        <TrendingUp className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                      </div>
                    )}

                    {/* Bottom Row: Campaign Copy + Optional QR Code */}
                    {(dispTop || dispBottom || showQr) && (
                      <div className="relative z-10 flex items-end justify-between gap-1.5 mt-auto pb-0.5">
                        <div className="min-w-0 flex-1 space-y-0.5">
                          {dispTop && (
                            <div
                              className="text-white font-extrabold leading-[1.06] tracking-tight break-words"
                              style={{
                                fontFamily: "Montserrat, sans-serif",
                                fontSize: "clamp(6px, 0.88vw, 10.5px)",
                                textShadow: "0 2px 8px rgba(0,0,0,0.85)",
                              }}
                            >
                              {dispTop}
                            </div>
                          )}
                          {dispBottom && (
                            <div
                              className="font-extrabold leading-[1.06] tracking-tight break-words"
                              style={{
                                fontFamily: "Montserrat, sans-serif",
                                fontSize: "clamp(5.5px, 0.82vw, 9.6px)",
                                color: accentHex === "#E60050" ? "#FFD6E7" : accentHex,
                                textShadow: "0 2px 8px rgba(0,0,0,0.85)",
                              }}
                            >
                              {dispBottom}
                            </div>
                          )}
                        </div>

                        {showQr && (
                          <ScreenQrBadge caption={activeTemplate.qrCaption || "Scan for info"} />
                        )}
                      </div>
                    )}

                    {/* Hover Prompt Pill */}
                    <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/0 group-hover/screen:bg-black/35 transition-colors duration-200">
                      <span className="opacity-0 group-hover/screen:opacity-100 transition-opacity duration-200 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E60050] text-white text-[9px] sm:text-[10px] font-bold uppercase tracking-wider shadow-lg">
                        {isUnlocked ? (
                          <>
                            <Upload className="w-3 h-3" />
                            <span>Upload Creative</span>
                          </>
                        ) : (
                          <>
                            <Lock className="w-3 h-3" />
                            <span>Complete Brief to Upload</span>
                          </>
                        )}
                      </span>
                    </div>
                  </div>
                )}

                {/* Subtle monitor glass sheen */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.06] to-transparent z-20 pointer-events-none" />
              </div>
            </div>

            {/* Subtle screen meta bar below bus photo */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>21.5&rdquo; Commercial Transit Display • 1080p FHD (16:9)</span>
              </span>
              {isUnlocked && (
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="font-bold text-[#E60050] hover:underline cursor-pointer"
                >
                  Click screen or drop file to test →
                </button>
              )}
            </div>
          </div>

          {/* ─── RIGHT COLUMN: Lead-Gate Form -> Unlocks Interactive Studio ─── */}
          <div className="rounded-2xl sm:rounded-3xl bg-white border border-slate-200/90 shadow-[0_20px_50px_-14px_rgba(15,23,42,0.13)] p-5 sm:p-6 xl:p-7">
            <input
              id="bus-screen-creative-upload"
              type="file"
              ref={fileRef}
              onChange={onFileChange}
              accept="image/*,video/*"
              className="sr-only"
            />

            {!isUnlocked ? (
              /* ── STATE A: LEAD CAPTURE GATE FORM (Matches Images 2 & 3) ── */
              <form onSubmit={handleUnlockSubmit} className="space-y-3.5" noValidate>
                <div>
                  <h3
                    className="text-[18px] sm:text-[19.5px] xl:text-[20.5px] font-black text-slate-950 tracking-tight leading-snug"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    Create your campaign{" "}
                    <span className="whitespace-nowrap">mock-up</span>
                  </h3>
                  <p className="text-xs sm:text-[13px] text-slate-500 mt-1">
                    Tell us a little about your campaign to unlock the visualiser.
                  </p>
                </div>

                {lockNotice && (
                  <div
                    role="status"
                    className="p-2.5 rounded-lg bg-[#FFF0F5] border border-[#E60050]/25 text-[#B8003E] text-xs font-semibold flex items-center gap-2"
                  >
                    <Lock className="w-3.5 h-3.5 shrink-0" />
                    <span>Fill out this quick brief to unlock creative uploads &amp; PNG exports.</span>
                  </div>
                )}

                {formError && (
                  <div
                    role="alert"
                    className="p-2.5 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-medium"
                  >
                    {formError}
                  </div>
                )}

                {/* First name & Last name */}
                <div className="grid grid-cols-1 min-[400px]:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label
                      htmlFor="vis-first-name"
                      className="block text-xs font-bold text-slate-800"
                    >
                      First name <span className="text-[#E60050]">*</span>
                    </label>
                    <input
                      ref={firstNameInputRef}
                      id="vis-first-name"
                      type="text"
                      required
                      autoComplete="given-name"
                      placeholder="Enter first name"
                      value={lead.firstName}
                      onChange={(e) => handleLeadField("firstName", e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div className="space-y-1">
                    <label
                      htmlFor="vis-last-name"
                      className="block text-xs font-bold text-slate-800"
                    >
                      Last name <span className="text-[#E60050]">*</span>
                    </label>
                    <input
                      id="vis-last-name"
                      type="text"
                      required
                      autoComplete="family-name"
                      placeholder="Enter last name"
                      value={lead.lastName}
                      onChange={(e) => handleLeadField("lastName", e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                {/* Company / Organisation */}
                <div className="space-y-1">
                  <label
                    htmlFor="vis-company"
                    className="block text-xs font-bold text-slate-800"
                  >
                    Company / Organisation <span className="text-[#E60050]">*</span>
                  </label>
                  <input
                    id="vis-company"
                    type="text"
                    required
                    autoComplete="organization"
                    placeholder="Enter company or organisation"
                    value={lead.companyName}
                    onChange={(e) => handleLeadField("companyName", e.target.value)}
                    className={INPUT_CLASS}
                  />
                </div>

                {/* Business email */}
                <div className="space-y-1">
                  <label htmlFor="vis-email" className="block text-xs font-bold text-slate-800">
                    Business email <span className="text-[#E60050]">*</span>
                  </label>
                  <input
                    id="vis-email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="Enter business email"
                    value={lead.email}
                    onChange={(e) => handleLeadField("email", e.target.value)}
                    className={INPUT_CLASS}
                  />
                </div>

                {/* WhatsApp with Dial Code Prefix */}
                <div className="space-y-1">
                  <label htmlFor="vis-whatsapp" className="block text-xs font-bold text-slate-800">
                    WhatsApp <span className="text-[#E60050]">*</span>
                  </label>
                  <div className="flex rounded-lg bg-white border border-slate-200 focus-within:border-[#E60050] focus-within:ring-2 focus-within:ring-[#E60050]/15 transition-[border-color,box-shadow] duration-200">
                    <div className="bg-slate-50 border-r border-slate-200 rounded-l-lg shrink-0 flex items-center">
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
                      id="vis-whatsapp"
                      type="tel"
                      required
                      autoComplete="tel-national"
                      placeholder="7XX XXX XXX"
                      value={lead.whatsapp}
                      onChange={(e) => handleLeadField("whatsapp", e.target.value)}
                      className="flex-1 min-w-0 px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none bg-transparent rounded-r-lg"
                    />
                  </div>
                </div>

                {/* Campaign objective */}
                <div className="space-y-1">
                  <label
                    htmlFor="vis-objective"
                    className="block text-xs font-bold text-slate-800"
                  >
                    Campaign objective <span className="text-[#E60050]">*</span>
                  </label>
                  <CustomSelect
                    id="vis-objective"
                    ariaLabel="Campaign objective"
                    value={lead.objective}
                    placeholder="Select an objective"
                    onChange={(val) => handleLeadField("objective", val)}
                    options={CAMPAIGN_OBJECTIVES.map((obj) => ({
                      value: obj,
                      label: obj,
                    }))}
                    buttonClassName={INPUT_CLASS}
                  />
                </div>

                {/* Unlock Submit CTA */}
                <div className="pt-1.5">
                  <button
                    type="submit"
                    disabled={isSubmittingLead}
                    className="w-full py-3.5 px-5 min-h-[46px] rounded-xl bg-gradient-to-r from-[#E60050] to-[#D10046] hover:from-[#CC0046] hover:to-[#B8003C] text-white font-bold text-sm shadow-[0_10px_24px_-6px_rgba(230,0,80,0.48)] hover:shadow-[0_14px_30px_-6px_rgba(230,0,80,0.6)] transition-[transform,box-shadow,background] duration-200 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 flex items-center justify-center gap-2 cursor-pointer"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    {isSubmittingLead ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Unlocking Visualiser...</span>
                      </>
                    ) : (
                      <>
                        <Lock className="w-4 h-4" />
                        <span>Unlock Campaign Visualiser</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            ) : (
              /* ── STATE B: UNLOCKED INTERACTIVE CAMPAIGN STUDIO ── */
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-2 pb-3 border-b border-slate-100">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>Unlocked for {lead.companyName}</span>
                    </div>
                    <h3
                      className="text-lg font-black text-slate-950 tracking-tight mt-1.5"
                      style={{ fontFamily: "Montserrat, sans-serif" }}
                    >
                      Customise &amp; Download
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setLeadDraft(lead);
                      setEditingBrief(true);
                    }}
                    className="text-[11px] font-semibold text-slate-500 hover:text-[#E60050] underline cursor-pointer shrink-0 pt-0.5"
                  >
                    Edit brief
                  </button>
                </div>

                {/* 4 Studio Mode Tabs */}
                <div className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-slate-100 border border-slate-200/80">
                  {[
                    { id: "upload" as const, label: "Upload", icon: Upload },
                    { id: "templates" as const, label: "Styles", icon: Sparkles },
                    { id: "refine" as const, label: "Refine", icon: SlidersHorizontal },
                    { id: "video" as const, label: "Video", icon: Film },
                  ].map(({ id, label, icon: Icon }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setTab(id)}
                      className={`py-2 px-1.5 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer ${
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

                {/* TAB 1: UPLOAD CREATIVE */}
                {tab === "upload" && (
                  <div
                    className={`p-4 rounded-2xl border-2 border-dashed text-center space-y-3 transition-colors ${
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
                      <div className="space-y-3">
                        <div className="relative aspect-video w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-950">
                          {uploadedMedia.isVideo ? (
                            <video
                              ref={uploadedVideoRef}
                              src={uploadedMedia.url}
                              className={`w-full h-full ${
                                fitMode === "contain" ? "object-contain" : "object-cover"
                              }`}
                              muted
                              playsInline
                              autoPlay
                              loop
                            />
                          ) : (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={uploadedMedia.url}
                              alt="Uploaded creative thumbnail"
                              className={`w-full h-full ${
                                fitMode === "contain" ? "object-contain p-1" : "object-cover"
                              }`}
                            />
                          )}
                          <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-black/80 text-[9px] font-mono text-emerald-400">
                            {uploadedMedia.isVideo ? "VIDEO SPOT" : "STILL CREATIVE"}
                          </span>
                        </div>

                        {/* Fit Mode Switch */}
                        <div className="flex items-center justify-center gap-1.5 text-[11px]">
                          <span className="text-slate-500 font-semibold">Framing:</span>
                          {(["cover", "contain"] as const).map((m) => (
                            <button
                              key={m}
                              type="button"
                              onClick={() => setFitMode(m)}
                              className={`px-2.5 py-1 rounded-md font-bold cursor-pointer transition-colors ${
                                fitMode === m
                                  ? "bg-slate-900 text-white"
                                  : "bg-white border border-slate-200 text-slate-600 hover:border-slate-300"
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
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer"
                          >
                            <RefreshCw className="w-3.5 h-3.5" />
                            <span>Replace</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              clearUploadedMedia();
                              setTab("templates");
                            }}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-slate-200 hover:border-red-300 hover:text-red-600 text-slate-700 text-xs font-bold cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="py-2 space-y-3">
                        <div className="w-11 h-11 rounded-full bg-[#FFF0F5] text-[#E60050] flex items-center justify-center mx-auto">
                          <Upload className="w-5 h-5" />
                        </div>
                        <div className="space-y-1">
                          <p className="text-xs font-bold text-slate-800">
                            Drop your 16:9 poster or video here
                          </p>
                          <p className="text-[11px] text-slate-500">
                            Supports JPG, PNG, WebP or MP4 (1920 × 1080 recommended)
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => fileRef.current?.click()}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-950 hover:bg-[#E60050] text-white text-xs font-bold transition-colors cursor-pointer"
                        >
                          <Upload className="w-3.5 h-3.5" />
                          <span>Choose Poster or Video</span>
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* TAB 2: CAMPAIGN STYLE TEMPLATES */}
                {tab === "templates" && (
                  <div className="space-y-2 p-0.5">
                    {CAMPAIGN_TEMPLATES.map((tpl) => (
                      <TemplateOptionButton
                        key={tpl.id}
                        template={tpl}
                        isSelected={activeTemplate.id === tpl.id && !uploadedMedia}
                        onSelect={handleSelectTemplate}
                      />
                    ))}
                  </div>
                )}

                {/* TAB 3: REFINE HEADLINES, ACCENTS & QR */}
                {tab === "refine" && (
                  <div className="space-y-3">
                    <div className="space-y-1.5">
                      <label htmlFor="vis-top-line" className="block text-[11px] font-bold text-slate-700">
                        Headline Line 1
                      </label>
                      <input
                        id="vis-top-line"
                        type="text"
                        placeholder={activeTemplate.headlineTop || "e.g. YOUR BRAND NAME"}
                        value={customTop}
                        onChange={(e) => {
                          clearUploadedMedia();
                          setCustomTop(e.target.value);
                        }}
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="vis-bottom-line" className="block text-[11px] font-bold text-slate-700">
                        Headline Line 2
                      </label>
                      <input
                        id="vis-bottom-line"
                        type="text"
                        placeholder={activeTemplate.headlineBottom || "e.g. LAUNCHING ACROSS KIGALI"}
                        value={customBottom}
                        onChange={(e) => {
                          clearUploadedMedia();
                          setCustomBottom(e.target.value);
                        }}
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-0.5">
                      <span className="text-[11px] font-bold text-slate-700">Accent Color:</span>
                      <div className="flex items-center gap-1.5">
                        {ACCENT_SWATCHES.map((hex) => (
                          <button
                            key={hex}
                            type="button"
                            aria-label={`Select accent color ${hex}`}
                            onClick={() => {
                              clearUploadedMedia();
                              setAccentHex(hex);
                            }}
                            className={`w-5 h-5 rounded-full border-2 cursor-pointer transition-transform hover:scale-110 ${
                              accentHex === hex ? "ring-2 ring-[#E60050] ring-offset-1" : "border-slate-300"
                            }`}
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-1 text-xs">
                      <label className="inline-flex items-center gap-2 cursor-pointer text-slate-700 font-medium">
                        <input
                          type="checkbox"
                          checked={showQr}
                          onChange={(e) => setShowQr(e.target.checked)}
                          className="accent-[#E60050] rounded cursor-pointer"
                        />
                        <span>Show QR Badge</span>
                      </label>

                      <label className="inline-flex items-center gap-2 cursor-pointer text-slate-700 font-medium">
                        <input
                          type="checkbox"
                          checked={showBrandBug}
                          onChange={(e) => setShowBrandBug(e.target.checked)}
                          className="accent-[#E60050] rounded cursor-pointer"
                        />
                        <span>Screen Brand Logo</span>
                      </label>
                    </div>
                  </div>
                )}

                {/* TAB 4: VIDEO COMMERCIAL REEL */}
                {tab === "video" && (
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Previewing 1080p motion playback on the bus screen. Digital transit screens
                      support 10s, 15s and 30s commercials with synchronized cabin audio.
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setIsAudioMuted((m) => !m)}
                        className="px-3.5 py-2 rounded-lg bg-white border border-slate-200 hover:border-slate-300 text-slate-800 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                      >
                        {isAudioMuted ? (
                          <VolumeX className="w-3.5 h-3.5 text-slate-500" />
                        ) : (
                          <Volume2 className="w-3.5 h-3.5 text-emerald-500" />
                        )}
                        <span>{isAudioMuted ? "Unmute Audio" : "Audio Active"}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => fileRef.current?.click()}
                        className="px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-[#E60050] text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        <span>Upload MP4 Spot</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Unlocked Action Buttons */}
                <div className="space-y-2.5 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={downloadMockup}
                    disabled={isGeneratingMockup}
                    className="w-full py-3.5 px-5 min-h-[46px] rounded-xl bg-gradient-to-r from-[#E60050] to-[#D10046] hover:from-[#CC0046] hover:to-[#B8003C] text-white font-bold text-sm shadow-[0_10px_24px_-6px_rgba(230,0,80,0.45)] transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 disabled:opacity-60 flex items-center justify-center gap-2 cursor-pointer"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    <Download className="w-4 h-4 shrink-0" />
                    <span>
                      {isGeneratingMockup
                        ? "Generating PNG Mock-up..."
                        : "Download Mock-up (PNG)"}
                    </span>
                  </button>

                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-4 min-h-[42px] rounded-xl bg-emerald-50 hover:bg-emerald-100/80 border border-emerald-200 text-emerald-800 font-bold text-xs flex items-center justify-center gap-2 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Share or Enquire on WhatsApp</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ════════════════════════════════════════════════════════════════
            BOTTOM SECTION: "How the Campaign Visualiser Works"
        ════════════════════════════════════════════════════════════════ */}
        <div className="relative rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#FFF5F8] via-[#FCEAF1] to-[#FFF5F8] border border-[#E60050]/15 shadow-[0_14px_40px_-14px_rgba(230,0,80,0.12)] overflow-hidden p-5 sm:p-8 lg:p-9">
          <div className="relative z-10 space-y-5 sm:space-y-6">
            {/* Centered Heading with subtle horizontal magenta rules */}
            <div className="flex items-center justify-center gap-4">
              <span className="hidden sm:block h-[2px] w-16 md:w-28 bg-gradient-to-r from-transparent to-[#E60050]/60 rounded-full" />
              <h3
                className="text-lg sm:text-xl lg:text-2xl font-black text-slate-950 tracking-tight text-center"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                How the Campaign Visualiser Works
              </h3>
              <span className="hidden sm:block h-[2px] w-16 md:w-28 bg-gradient-to-l from-transparent to-[#E60050]/60 rounded-full" />
            </div>

            {/* 4 Step Cards with Forward Arrows */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 relative items-stretch">
              {WORKFLOW_STEPS.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <div key={step.id} className="relative flex items-stretch">
                    <button
                      type="button"
                      onClick={() => handleWorkflowStepClick(step.id)}
                      className="w-full text-left group relative flex flex-col items-center text-center p-4 sm:p-5 rounded-2xl bg-white/95 hover:bg-white border border-white shadow-[0_10px_28px_-10px_rgba(15,23,42,0.1)] hover:shadow-[0_16px_34px_-10px_rgba(230,0,80,0.2)] hover:-translate-y-0.5 transition-[transform,background-color,box-shadow] duration-200 cursor-pointer"
                    >
                      <span
                        className="absolute top-3 left-3 w-5 h-5 rounded-full bg-[#E60050] text-white text-[10px] font-black flex items-center justify-center shadow-sm"
                        style={{ fontFamily: "Montserrat, sans-serif" }}
                      >
                        {step.num}
                      </span>

                      <div className="w-10 h-10 rounded-xl bg-[#FFF0F5] border border-[#E60050]/20 text-[#E60050] group-hover:bg-[#E60050] group-hover:text-white flex items-center justify-center mb-2.5 transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>

                      <div
                        className="text-sm font-black text-slate-950"
                        style={{ fontFamily: "Montserrat, sans-serif" }}
                      >
                        {step.title}
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed mt-1">
                        {step.desc}
                      </p>
                    </button>

                    {idx < WORKFLOW_STEPS.length - 1 && (
                      <div
                        aria-hidden="true"
                        className="hidden lg:flex absolute -right-4 top-1/2 -translate-y-1/2 z-20 items-center justify-center text-[#E60050] pointer-events-none"
                      >
                        <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Creative Delivery Specs Modal */}
      {showSpecsModal && (
        <VisualizerSpecsModal
          isOpen={showSpecsModal}
          onClose={() => setShowSpecsModal(false)}
        />
      )}
    </section>
  );
}
