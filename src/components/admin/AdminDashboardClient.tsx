"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Database,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  Mail,
  MessageCircle,
  RefreshCw,
  Search,
  Trash2,
  X,
} from "lucide-react";
import BrandLogo from "@/components/common/BrandLogo";
import type {
  AdminInquiryRecord,
  InquiryCollectionName,
  LeadPipelineStatus,
} from "@/lib/leads/leadRepository";

const STATUS_META: Record<
  LeadPipelineStatus,
  { label: string; badgeClass: string }
> = {
  NEW: {
    label: "New",
    badgeClass: "bg-[#FF004F]/15 text-[#FF4D84] border-[#FF004F]/40",
  },
  CONTACTED: {
    label: "Contacted",
    badgeClass: "bg-sky-500/15 text-sky-300 border-sky-500/40",
  },
  QUALIFIED: {
    label: "Qualified",
    badgeClass: "bg-amber-500/15 text-amber-300 border-amber-500/40",
  },
  PROPOSAL_SENT: {
    label: "Proposal Sent",
    badgeClass: "bg-violet-500/15 text-violet-300 border-violet-500/40",
  },
  CLOSED_WON: {
    label: "Closed Won",
    badgeClass: "bg-emerald-500/15 text-emerald-300 border-emerald-500/40",
  },
  CLOSED_LOST: {
    label: "Closed Lost",
    badgeClass: "bg-slate-500/20 text-slate-300 border-slate-500/40",
  },
};

const SOURCE_OPTIONS: Array<{ value: "ALL" | InquiryCollectionName; label: string }> = [
  { value: "ALL", label: "All Sources" },
  { value: "general_inquiries", label: "Website / Contact" },
  { value: "proposals", label: "RFP Proposal" },
  { value: "consultations", label: "Consultation" },
  { value: "planner_submissions", label: "Campaign Planner" },
  { value: "media_kit_downloads", label: "Media Kit" },
  { value: "waitlist", label: "Waitlist" },
];

const ALL_STATUSES = Object.keys(STATUS_META) as LeadPipelineStatus[];

interface AdminDashboardClientProps {
  initialAuthenticated: boolean;
  isConfigured: boolean;
  initialDbConnected: boolean;
  initialInquiries: AdminInquiryRecord[];
}

function formatKigaliDate(iso: string, fallback: string): string {
  if (iso && iso !== "1970-01-01T00:00:00.000Z") {
    const parsed = new Date(iso);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed.toLocaleString("en-GB", {
        timeZone: "Africa/Kigali",
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    }
  }
  return fallback || "—";
}

function toWhatsAppUrl(phone: string): string | null {
  const digits = phone.replace(/[^0-9]/g, "");
  if (digits.length < 7) return null;
  const normalized = digits.startsWith("0") ? `250${digits.slice(1)}` : digits;
  return `https://wa.me/${normalized}`;
}

function escapeCsvCell(value: string): string {
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}

function downloadInquiriesCsv(rows: AdminInquiryRecord[]) {
  const headers = [
    "Date (Kigali)",
    "Status",
    "Source",
    "Full Name",
    "Company",
    "Email",
    "Phone / WhatsApp",
    "Industry",
    "Campaign / Service",
    "Budget",
    "Start Date",
    "Reference",
    "Message",
    "Internal Notes",
  ];

  const lines = [
    headers.map(escapeCsvCell).join(","),
    ...rows.map((item) =>
      [
        formatKigaliDate(item.createdAt, item.submissionDate),
        STATUS_META[item.status]?.label || item.status,
        item.sourceLabel,
        item.fullName,
        item.companyName,
        item.email,
        item.phone,
        item.industry,
        item.service,
        item.budget,
        item.campaignStartDate,
        item.referenceNumber,
        item.message,
        item.adminNotes,
      ]
        .map((cell) => escapeCsvCell(cell || ""))
        .join(",")
    ),
  ];

  const blob = new Blob(["\uFEFF" + lines.join("\n")], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  const stamp = new Date().toISOString().slice(0, 10);
  anchor.href = url;
  anchor.download = `accelerate-media-inquiries-${stamp}.csv`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export default function AdminDashboardClient({
  initialAuthenticated,
  isConfigured,
  initialDbConnected,
  initialInquiries,
}: AdminDashboardClientProps) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [dbConnected, setDbConnected] = useState(initialDbConnected);
  const [inquiries, setInquiries] = useState<AdminInquiryRecord[]>(initialInquiries);

  // Login form state
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  // Dashboard filters & UI state
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"ALL" | LeadPipelineStatus>("ALL");
  const [sourceFilter, setSourceFilter] = useState<"ALL" | InquiryCollectionName>("ALL");
  const [savingKey, setSavingKey] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [selectedInquiry, setSelectedInquiry] = useState<AdminInquiryRecord | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 3200);
  };

  const fetchInquiries = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/inquiries", { cache: "no-store" });
      if (res.status === 401) {
        setAuthenticated(false);
        setInquiries([]);
        return;
      }
      const data = (await res.json()) as {
        ok?: boolean;
        dbConnected?: boolean;
        inquiries?: AdminInquiryRecord[];
      };
      if (res.ok && data.ok) {
        setDbConnected(Boolean(data.dbConnected));
        setInquiries(data.inquiries || []);
      }
    } catch {
      showToast("Failed to refresh inquiries. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setLoginLoading(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setLoginError(data.error || "Sign-in failed.");
        return;
      }

      setPassword("");
      setAuthenticated(true);
      await fetchInquiries();
    } catch {
      setLoginError("Network error while signing in.");
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/logout", { method: "POST" });
    } finally {
      setAuthenticated(false);
      setInquiries([]);
      setSelectedInquiry(null);
    }
  };

  const handleStatusChange = async (
    inquiry: AdminInquiryRecord,
    nextStatus: LeadPipelineStatus
  ) => {
    const key = `${inquiry.collection}:${inquiry.id}`;
    const prevStatus = inquiry.status;
    setSavingKey(key);

    setInquiries((list) =>
      list.map((row) =>
        row.id === inquiry.id && row.collection === inquiry.collection
          ? { ...row, status: nextStatus }
          : row
      )
    );
    setSelectedInquiry((cur) =>
      cur && cur.id === inquiry.id && cur.collection === inquiry.collection
        ? { ...cur, status: nextStatus }
        : cur
    );

    try {
      const res = await fetch("/api/admin/inquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: inquiry.id,
          collection: inquiry.collection,
          status: nextStatus,
        }),
      });
      if (!res.ok) {
        throw new Error("Status update rejected");
      }
      showToast(`Marked ${inquiry.companyName || inquiry.fullName} as ${STATUS_META[nextStatus].label}`);
    } catch {
      setInquiries((list) =>
        list.map((row) =>
          row.id === inquiry.id && row.collection === inquiry.collection
            ? { ...row, status: prevStatus }
            : row
        )
      );
      showToast("Could not save status update.");
    } finally {
      setSavingKey(null);
    }
  };

  const handleSaveNotes = async (
    inquiry: AdminInquiryRecord,
    adminNotes: string
  ) => {
    const key = `notes:${inquiry.collection}:${inquiry.id}`;
    setSavingKey(key);
    try {
      const res = await fetch("/api/admin/inquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: inquiry.id,
          collection: inquiry.collection,
          adminNotes,
        }),
      });
      if (!res.ok) throw new Error("Failed to save notes");

      setInquiries((list) =>
        list.map((row) =>
          row.id === inquiry.id && row.collection === inquiry.collection
            ? { ...row, adminNotes }
            : row
        )
      );
      setSelectedInquiry((cur) =>
        cur && cur.id === inquiry.id && cur.collection === inquiry.collection
          ? { ...cur, adminNotes }
          : cur
      );
      showToast("Internal notes saved.");
    } catch {
      showToast("Could not save internal notes.");
    } finally {
      setSavingKey(null);
    }
  };

  const handleDeleteInquiry = async (inquiry: AdminInquiryRecord) => {
    const key = `delete:${inquiry.collection}:${inquiry.id}`;
    setSavingKey(key);
    try {
      const res = await fetch("/api/admin/inquiries", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: inquiry.id,
          collection: inquiry.collection,
        }),
      });
      if (!res.ok) throw new Error("Delete failed");

      setInquiries((list) =>
        list.filter(
          (row) => !(row.id === inquiry.id && row.collection === inquiry.collection)
        )
      );
      setSelectedInquiry(null);
      showToast("Inquiry deleted.");
    } catch {
      showToast("Could not delete inquiry.");
    } finally {
      setSavingKey(null);
    }
  };

  const filteredInquiries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return inquiries.filter((item) => {
      if (statusFilter !== "ALL" && item.status !== statusFilter) return false;
      if (sourceFilter !== "ALL" && item.collection !== sourceFilter) return false;
      if (!q) return true;

      return [
        item.fullName,
        item.companyName,
        item.email,
        item.phone,
        item.service,
        item.industry,
        item.budget,
        item.message,
        item.referenceNumber,
        item.adminNotes,
      ]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [inquiries, searchQuery, statusFilter, sourceFilter]);

  const kpiCounts = useMemo(() => {
    let newCount = 0;
    let activeCount = 0;
    let wonCount = 0;
    for (const row of inquiries) {
      if (row.status === "NEW") newCount++;
      else if (
        row.status === "CONTACTED" ||
        row.status === "QUALIFIED" ||
        row.status === "PROPOSAL_SENT"
      ) {
        activeCount++;
      } else if (row.status === "CLOSED_WON") {
        wonCount++;
      }
    }
    return {
      total: inquiries.length,
      newCount,
      activeCount,
      wonCount,
    };
  }, [inquiries]);

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-[#0A0F1C] text-slate-100 flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,0,79,0.14),transparent_55%)]" />

        <div className="relative w-full max-w-md rounded-2xl bg-[#111827]/95 border border-[#232F46] p-7 sm:p-8 shadow-2xl space-y-6">
          <div className="flex flex-col items-center text-center space-y-3">
            <BrandLogo size="sm" href="/" />
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF004F]/10 border border-[#FF004F]/30 text-[#FF4D84] text-[11px] font-bold uppercase tracking-wider">
              <Lock className="w-3 h-3" />
              Client Leads Portal
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white font-heading">
              Sign in to View Inquiries
            </h1>
            <p className="text-xs sm:text-sm text-slate-400">
              Access campaign enquiries, consultation bookings, and proposal requests for Accelerate Media Rwanda.
            </p>
          </div>

          {!isConfigured && (
            <div className="rounded-xl bg-amber-500/10 border border-amber-500/30 p-3.5 text-xs text-amber-200 flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>
                Admin login requires <code className="font-mono text-amber-100">ADMIN_PASSWORD</code> to be set in server environment variables.
              </span>
            </div>
          )}

          {loginError && (
            <div className="rounded-xl bg-[#FF004F]/10 border border-[#FF004F]/35 p-3 text-xs font-medium text-[#FF85AB]">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
              >
                Portal Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  disabled={!isConfigured || loginLoading}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full rounded-xl bg-[#0A0F1C] border border-[#2A3750] px-4 py-3 pr-11 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#FF004F] transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-1"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={!isConfigured || loginLoading || !password}
              className="w-full rounded-xl bg-[#FF004F] hover:bg-[#E60046] disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-sm py-3 px-4 flex items-center justify-center gap-2 transition-colors shadow-lg shadow-[#FF004F]/20 cursor-pointer"
            >
              {loginLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Verifying...
                </>
              ) : (
                "Access Inquiries Dashboard"
              )}
            </button>
          </form>

          <div className="pt-4 border-t border-[#1E273D] flex items-center justify-between text-xs text-slate-400">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Website
            </Link>
            <a
              href="https://webmail.acceleratemedia.rw"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-slate-300 hover:text-[#FF4D84] transition-colors"
            >
              Webmail
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0F1C] text-slate-100">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#1E273D] bg-[#0A0F1C]/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <BrandLogo size="xs" href="/" />
            <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#FF004F]/15 text-[#FF4D84] border border-[#FF004F]/30">
              Leads CRM
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <span
              className={`hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border ${
                dbConnected
                  ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/30"
                  : "bg-amber-500/10 text-amber-300 border-amber-500/30"
              }`}
            >
              <Database className="w-3.5 h-3.5" />
              {dbConnected ? "MongoDB Connected" : "Database Offline"}
            </span>

            <a
              href="https://webmail.acceleratemedia.rw"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141A2A] hover:bg-[#1E273D] border border-[#2A3750] text-xs font-semibold text-slate-200 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#FF4D84]" />
              Webmail
            </a>

            <button
              type="button"
              onClick={fetchInquiries}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141A2A] hover:bg-[#1E273D] border border-[#2A3750] text-xs font-semibold text-slate-200 transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>

            <button
              type="button"
              onClick={() => downloadInquiriesCsv(filteredInquiries)}
              disabled={filteredInquiries.length === 0}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141A2A] hover:bg-[#1E273D] disabled:opacity-40 border border-[#2A3750] text-xs font-semibold text-slate-200 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden sm:inline">Export CSV</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FF004F]/15 hover:bg-[#FF004F]/25 border border-[#FF004F]/35 text-xs font-semibold text-[#FF85AB] transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {toastMessage && (
          <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl bg-[#141A2A] border border-emerald-500/40 px-4 py-3 text-xs font-semibold text-emerald-200 shadow-2xl">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            {toastMessage}
          </div>
        )}

        {!dbConnected && (
          <div className="rounded-2xl bg-amber-500/10 border border-amber-500/35 p-4 flex items-start gap-3 text-xs sm:text-sm text-amber-100">
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-bold">MongoDB connection is not active in this environment.</p>
              <p className="text-amber-200/80 text-xs">
                Ensure <code className="font-mono">MONGODB_URI</code> is reachable in this environment. Email alerts still deliver to{" "}
                <span className="font-semibold">hello@acceleratemedia.rw</span>.
              </p>
            </div>
          </div>
        )}

        {/* KPI Cards */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="rounded-2xl bg-[#111827] border border-[#1E273D] p-4 sm:p-5">
            <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">
              Total Inquiries
            </p>
            <p className="mt-2 text-2xl sm:text-3xl font-extrabold text-white font-heading">
              {kpiCounts.total}
            </p>
          </div>

          <div className="rounded-2xl bg-[#111827] border border-[#FF004F]/30 p-4 sm:p-5">
            <p className="text-xs font-medium text-[#FF85AB] uppercase tracking-wider">
              New / Unreviewed
            </p>
            <p className="mt-2 text-2xl sm:text-3xl font-extrabold text-white font-heading">
              {kpiCounts.newCount}
            </p>
          </div>

          <div className="rounded-2xl bg-[#111827] border border-[#1E273D] p-4 sm:p-5">
            <p className="text-xs font-medium text-sky-300 uppercase tracking-wider">
              Active Pipeline
            </p>
            <p className="mt-2 text-2xl sm:text-3xl font-extrabold text-white font-heading">
              {kpiCounts.activeCount}
            </p>
          </div>

          <div className="rounded-2xl bg-[#111827] border border-emerald-500/30 p-4 sm:p-5">
            <p className="text-xs font-medium text-emerald-300 uppercase tracking-wider">
              Closed Won
            </p>
            <p className="mt-2 text-2xl sm:text-3xl font-extrabold text-white font-heading">
              {kpiCounts.wonCount}
            </p>
          </div>
        </section>

        {/* Search & Filters */}
        <section className="rounded-2xl bg-[#111827] border border-[#1E273D] p-4 flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search client, company, email, phone, campaign, notes..."
              className="w-full rounded-xl bg-[#0A0F1C] border border-[#2A3750] pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#FF004F]"
            />
          </div>

          <div className="flex flex-wrap sm:flex-nowrap gap-2.5">
            <select
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as "ALL" | LeadPipelineStatus)
              }
              className="rounded-xl bg-[#0A0F1C] border border-[#2A3750] px-3 py-2.5 text-xs font-semibold text-slate-200 focus:outline-none focus:border-[#FF004F]"
            >
              <option value="ALL">All Statuses</option>
              {ALL_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {STATUS_META[status].label}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by source"
              value={sourceFilter}
              onChange={(e) =>
                setSourceFilter(e.target.value as "ALL" | InquiryCollectionName)
              }
              className="rounded-xl bg-[#0A0F1C] border border-[#2A3750] px-3 py-2.5 text-xs font-semibold text-slate-200 focus:outline-none focus:border-[#FF004F]"
            >
              {SOURCE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>

            <div className="inline-flex items-center px-3 text-xs text-slate-400 whitespace-nowrap">
              {filteredInquiries.length} of {inquiries.length}
            </div>
          </div>
        </section>

        {/* Empty State */}
        {filteredInquiries.length === 0 ? (
          <section className="rounded-2xl bg-[#111827] border border-[#1E273D] p-12 text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#182032] border border-[#2A3750] flex items-center justify-center mx-auto text-slate-400">
              <Inbox className="w-6 h-6" />
            </div>
            <h2 className="text-base font-bold text-white">
              {inquiries.length === 0
                ? "No database inquiries recorded yet"
                : "No inquiries match your current filters"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto">
              {inquiries.length === 0
                ? "New submissions from the Campaign Visualiser, Contact page, Consultation, Planner, Proposal, and Waitlist forms will appear here automatically."
                : "Clear your search or status filter to view all submissions."}
            </p>
          </section>
        ) : (
          <>
            {/* Desktop Table */}
            <section className="hidden md:block rounded-2xl bg-[#111827] border border-[#1E273D] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#1E273D] bg-[#0D1322] text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      <th className="py-3.5 px-4">Date</th>
                      <th className="py-3.5 px-4">Contact &amp; Company</th>
                      <th className="py-3.5 px-4">Email / WhatsApp</th>
                      <th className="py-3.5 px-4">Campaign / Notes</th>
                      <th className="py-3.5 px-4">Source</th>
                      <th className="py-3.5 px-4">Status</th>
                      <th className="py-3.5 px-4 text-right">Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1E273D] text-sm">
                    {filteredInquiries.map((item) => {
                      const waUrl = toWhatsAppUrl(item.phone);
                      const rowKey = `${item.collection}:${item.id}`;
                      const badge = STATUS_META[item.status] || STATUS_META.NEW;
                      return (
                        <tr
                          key={rowKey}
                          className="hover:bg-[#161F33]/80 transition-colors align-top"
                        >
                          <td className="py-3.5 px-4 whitespace-nowrap text-xs text-slate-300">
                            <div>{formatKigaliDate(item.createdAt, item.submissionDate)}</div>
                            {item.referenceNumber && (
                              <span className="mt-1 inline-block font-mono text-[10px] px-1.5 py-0.5 rounded bg-[#1E273D] text-slate-300">
                                {item.referenceNumber}
                              </span>
                            )}
                          </td>

                          <td className="py-3.5 px-4 min-w-[180px]">
                            <div className="font-bold text-white">
                              {item.fullName || "—"}
                            </div>
                            <div className="text-xs font-medium text-slate-300">
                              {item.companyName || "—"}
                            </div>
                            {item.industry && (
                              <div className="text-[11px] text-slate-500 mt-0.5">
                                {item.industry}
                              </div>
                            )}
                          </td>

                          <td className="py-3.5 px-4 min-w-[200px] space-y-1 text-xs">
                            {item.email && (
                              <a
                                href={`mailto:${item.email}`}
                                className="flex items-center gap-1.5 text-sky-300 hover:underline truncate max-w-[220px]"
                              >
                                <Mail className="w-3.5 h-3.5 shrink-0" />
                                <span className="truncate">{item.email}</span>
                              </a>
                            )}
                            {item.phone && (
                              <div className="flex items-center gap-1.5">
                                {waUrl ? (
                                  <a
                                    href={waUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 text-emerald-300 hover:underline font-mono"
                                  >
                                    <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                                    {item.phone}
                                  </a>
                                ) : (
                                  <span className="text-slate-300 font-mono">
                                    {item.phone}
                                  </span>
                                )}
                              </div>
                            )}
                          </td>

                          <td className="py-3.5 px-4 max-w-[280px] space-y-1 text-xs">
                            <div className="font-semibold text-white">
                              {item.service || "General Enquiry"}
                            </div>
                            {(item.budget || item.campaignStartDate) && (
                              <div className="text-[11px] text-slate-400">
                                {[item.budget, item.campaignStartDate]
                                  .filter(Boolean)
                                  .join(" • ")}
                              </div>
                            )}
                            {item.message && (
                              <p className="text-slate-400 line-clamp-2">
                                {item.message}
                              </p>
                            )}
                          </td>

                          <td className="py-3.5 px-4 whitespace-nowrap">
                            <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-[#182032] border border-[#2A3750] text-[11px] font-semibold text-slate-200">
                              {item.sourceLabel}
                            </span>
                          </td>

                          <td className="py-3.5 px-4 whitespace-nowrap">
                            <select
                              aria-label={`Change status for ${item.fullName}`}
                              value={item.status}
                              disabled={savingKey === rowKey}
                              onChange={(e) =>
                                handleStatusChange(
                                  item,
                                  e.target.value as LeadPipelineStatus
                                )
                              }
                              className={`rounded-lg border px-2.5 py-1.5 text-xs font-bold bg-[#0A0F1C] cursor-pointer focus:outline-none ${badge.badgeClass}`}
                            >
                              {ALL_STATUSES.map((st) => (
                                <option
                                  key={st}
                                  value={st}
                                  className="bg-[#0A0F1C] text-slate-100"
                                >
                                  {STATUS_META[st].label}
                                </option>
                              ))}
                            </select>
                          </td>

                          <td className="py-3.5 px-4 text-right whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => setSelectedInquiry(item)}
                              className="px-3 py-1.5 rounded-lg bg-[#182032] hover:bg-[#242F49] border border-[#2A3750] text-xs font-semibold text-white transition-colors cursor-pointer"
                            >
                              Open
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Mobile Cards */}
            <section className="md:hidden space-y-3">
              {filteredInquiries.map((item) => {
                const badge = STATUS_META[item.status] || STATUS_META.NEW;
                const rowKey = `${item.collection}:${item.id}`;
                return (
                  <div
                    key={rowKey}
                    className="rounded-2xl bg-[#111827] border border-[#1E273D] p-4 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="font-bold text-white text-sm">
                          {item.fullName || "—"}
                        </div>
                        <div className="text-xs text-slate-300">
                          {item.companyName || "—"}
                        </div>
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${badge.badgeClass}`}
                      >
                        {badge.label}
                      </span>
                    </div>

                    <div className="text-xs text-slate-300 space-y-1">
                      <div className="font-semibold text-white">
                        {item.service || "General Enquiry"}
                      </div>
                      {item.message && (
                        <p className="text-slate-400 line-clamp-2">
                          {item.message}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-[#1E273D] text-[11px] text-slate-400">
                      <span>{formatKigaliDate(item.createdAt, item.submissionDate)}</span>
                      <button
                        type="button"
                        onClick={() => setSelectedInquiry(item)}
                        className="px-3 py-1 rounded-lg bg-[#182032] border border-[#2A3750] text-white font-semibold"
                      >
                        Open Details
                      </button>
                    </div>
                  </div>
                );
              })}
            </section>
          </>
        )}
      </main>

      {selectedInquiry && (
        <InquiryDetailModal
          key={`${selectedInquiry.collection}:${selectedInquiry.id}`}
          inquiry={selectedInquiry}
          savingKey={savingKey}
          onClose={() => setSelectedInquiry(null)}
          onStatusChange={handleStatusChange}
          onSaveNotes={handleSaveNotes}
          onDelete={handleDeleteInquiry}
        />
      )}
    </div>
  );
}

interface InquiryDetailModalProps {
  inquiry: AdminInquiryRecord;
  savingKey: string | null;
  onClose: () => void;
  onStatusChange: (inquiry: AdminInquiryRecord, status: LeadPipelineStatus) => Promise<void>;
  onSaveNotes: (inquiry: AdminInquiryRecord, notes: string) => Promise<void>;
  onDelete: (inquiry: AdminInquiryRecord) => Promise<void>;
}

function InquiryDetailModal({
  inquiry,
  savingKey,
  onClose,
  onStatusChange,
  onSaveNotes,
  onDelete,
}: InquiryDetailModalProps) {
  const [notesDraft, setNotesDraft] = useState(inquiry.adminNotes);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const waUrl = toWhatsAppUrl(inquiry.phone);
  const isSavingNotes = savingKey === `notes:${inquiry.collection}:${inquiry.id}`;
  const isDeleting = savingKey === `delete:${inquiry.collection}:${inquiry.id}`;

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-xl rounded-2xl bg-[#111827] border border-[#2A3750] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        <div className="px-5 py-4 border-b border-[#1E273D] bg-[#0D1322] flex items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#FF4D84]">
              {inquiry.sourceLabel}
            </span>
            <h2 className="text-lg font-extrabold text-white font-heading">
              {inquiry.fullName || inquiry.companyName}
            </h2>
            <p className="text-xs text-slate-400">
              {inquiry.companyName} •{" "}
              {formatKigaliDate(inquiry.createdAt, inquiry.submissionDate)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close detail view"
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-[#1E273D] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-5 overflow-y-auto text-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl bg-[#0A0F1C] border border-[#1E273D] p-3">
              <div className="text-slate-400 mb-1">Email</div>
              <div className="font-semibold text-white break-all">
                {inquiry.email || "—"}
              </div>
            </div>
            <div className="rounded-xl bg-[#0A0F1C] border border-[#1E273D] p-3">
              <div className="text-slate-400 mb-1">Phone / WhatsApp</div>
              <div className="font-semibold text-white font-mono">
                {inquiry.phone || "—"}
              </div>
            </div>
            <div className="rounded-xl bg-[#0A0F1C] border border-[#1E273D] p-3">
              <div className="text-slate-400 mb-1">Campaign / Coverage</div>
              <div className="font-semibold text-white">
                {inquiry.service || "—"}
              </div>
            </div>
            <div className="rounded-xl bg-[#0A0F1C] border border-[#1E273D] p-3">
              <div className="text-slate-400 mb-1">Budget / Start Date</div>
              <div className="font-semibold text-white">
                {[inquiry.budget, inquiry.campaignStartDate]
                  .filter(Boolean)
                  .join(" • ") || "—"}
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-[#0A0F1C] border border-[#1E273D] p-3.5 space-y-1.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Message / Campaign Brief
            </div>
            <p className="text-xs sm:text-sm text-slate-200 whitespace-pre-wrap leading-relaxed">
              {inquiry.message || "No extra message provided."}
            </p>
          </div>

          {/* Pipeline status + Quick Reach */}
          <div className="flex flex-wrap items-center gap-2.5">
            <select
              aria-label="Update lead status"
              value={inquiry.status}
              onChange={(e) =>
                onStatusChange(inquiry, e.target.value as LeadPipelineStatus)
              }
              className="rounded-xl bg-[#0A0F1C] border border-[#2A3750] px-3 py-2 text-xs font-bold text-white focus:outline-none focus:border-[#FF004F]"
            >
              {ALL_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {STATUS_META[st].label}
                </option>
              ))}
            </select>

            {inquiry.email && (
              <a
                href={`mailto:${inquiry.email}?subject=${encodeURIComponent(
                  `RE: Accelerate Media Rwanda — ${inquiry.service || "Campaign Enquiry"}`
                )}`}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#FF004F] hover:bg-[#E60046] text-xs font-bold text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                Reply via Email
              </a>
            )}

            {waUrl && (
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                WhatsApp
              </a>
            )}
          </div>

          {/* Internal Notes */}
          <div className="space-y-2 pt-2 border-t border-[#1E273D]">
            <label
              htmlFor="internal-admin-notes"
              className="block text-[11px] font-bold uppercase tracking-wider text-slate-400"
            >
              Internal Sales Notes
            </label>
            <textarea
              id="internal-admin-notes"
              rows={3}
              value={notesDraft}
              onChange={(e) => setNotesDraft(e.target.value)}
              placeholder="Track calls, proposal sent dates, pricing quotes..."
              className="w-full rounded-xl bg-[#0A0F1C] border border-[#2A3750] p-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#FF004F]"
            />
            <div className="flex items-center justify-between gap-2 pt-1">
              {!confirmDelete ? (
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-[#FF85AB] hover:bg-[#FF004F]/10 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Delete Inquiry
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={isDeleting}
                    onClick={() => onDelete(inquiry)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-xs font-bold text-white cursor-pointer"
                  >
                    {isDeleting ? "Deleting..." : "Confirm Delete"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(false)}
                    className="text-xs text-slate-400 hover:text-white px-2 cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              )}

              <button
                type="button"
                disabled={isSavingNotes}
                onClick={() => onSaveNotes(inquiry, notesDraft)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#182032] hover:bg-[#242F49] border border-[#2A3750] text-xs font-bold text-white transition-colors cursor-pointer"
              >
                {isSavingNotes ? "Saving..." : "Save Notes"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
