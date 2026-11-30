import { InquiryData } from "@/types/lead";
import { hasDirectEmailTransport } from "./emailService";

/**
 * Appends a new enquiry row to Google Sheets via Google Apps Script Webhook (Option A CRM + Email Alert).
 *
 * Columns: Submission Date | Full Name | Company Name | Email | Phone | Industry |
 *          Campaign Objective | Start Date | Monthly Budget | Additional Notes | Lead Status | Type
 */
export type SheetLeadInput = Partial<InquiryData> & {
  name?: string;
  company?: string;
  role?: string;
  notes?: string;
  referenceNumber?: string;
  type?: string;
  email: string;
};

export async function appendToGoogleSheets(
  lead: SheetLeadInput
): Promise<{ success: boolean; error?: string }> {
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  const isPlaceholder =
    !webhookUrl ||
    webhookUrl.includes("AKfycbx...") ||
    webhookUrl.includes("YOUR_") ||
    webhookUrl.includes("placeholder");

  if (isPlaceholder) {
    console.warn(
      "[Google Sheets CRM] GOOGLE_SHEETS_WEBHOOK_URL is not configured with a live Apps Script /exec URL. Lead logged locally."
    );
    return {
      success: false,
      error: "Google Sheets webhook URL is not configured. Lead logged locally.",
    };
  }

  const notifyEmail =
    process.env.NOTIFICATION_EMAIL ||
    process.env.NEXT_PUBLIC_SALES_EMAIL ||
    "hello@acceleratemedia.rw";

  const payload = {
    submissionDate: lead.submissionDate || new Date().toISOString(),
    fullName: lead.fullName || lead.name || "",
    companyName: lead.companyName || lead.company || "",
    email: lead.email,
    phone: lead.phone || "",
    industry: lead.industry || "",
    service: lead.service || lead.role || "General",
    campaignStartDate: lead.campaignStartDate || "",
    budget: lead.budget || "",
    message:
      lead.message ||
      lead.notes ||
      (lead.referenceNumber ? `Ref: ${lead.referenceNumber}` : ""),
    leadStatus: lead.leadStatus || "New",
    referenceNumber: lead.referenceNumber || "",
    type: lead.type || (lead.referenceNumber ? "Proposal / Lead" : "Inquiry"),
    notifyEmail,
    replyToEmail: "hello@acceleratemedia.rw",
    skipEmailNotifications: hasDirectEmailTransport(),
  };

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000);

    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      redirect: "follow",
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    const text = await response.text().catch(() => "");
    if (!response.ok) {
      console.error(
        "[Google Sheets CRM] Error response from webhook:",
        response.status,
        text.slice(0, 200)
      );
      return {
        success: false,
        error: `Webhook responded with status ${response.status}`,
      };
    }

    if (response.url.includes("accounts.google.com") || text.trimStart().startsWith("<")) {
      console.error(
        "[Google Sheets CRM] Webhook returned HTML/auth redirect instead of Apps Script JSON:",
        response.url
      );
      return {
        success: false,
        error: "Google Sheets Web App is not publicly accessible ('Anyone').",
      };
    }

    try {
      const parsed = JSON.parse(text) as { status?: string; message?: string };
      if (parsed.status === "error") {
        console.error("[Google Sheets CRM] Apps Script reported error:", parsed.message);
        return { success: false, error: parsed.message || "Apps Script execution failed." };
      }
    } catch {
      // Non-JSON 2xx plain text from custom webhook is acceptable
    }

    console.log(
      "[Google Sheets CRM] Successfully synchronized inquiry to Google Sheets for:",
      lead.email
    );
    return { success: true };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    console.error(
      "[Google Sheets CRM] Failed to append row to Google Sheets:",
      message
    );
    return { success: false, error: message };
  }
}
