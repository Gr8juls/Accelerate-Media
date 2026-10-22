import { InquiryData } from "./types";

/**
 * Appends a new inquiry row to Google Sheets via Google Apps Script Webhook.
 *
 * Columns: Submission Date | Full Name | Company Name | Email | Phone | Industry |
 *          Campaign Objective | Start Date | Monthly Budget | Additional Notes | Lead Status
 */
export async function appendToGoogleSheets(
  lead: InquiryData
): Promise<{ success: boolean; error?: string }> {
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;

  if (!webhookUrl) {
    console.warn(
      "[Google Sheets CRM] GOOGLE_SHEETS_WEBHOOK_URL is not defined. Lead logged locally."
    );
    return {
      success: false,
      error: "Google Sheets webhook URL is not configured. Lead logged locally.",
    };
  }

  const payload = {
    submissionDate: lead.submissionDate || new Date().toISOString(),
    fullName: lead.fullName || (lead as Record<string, unknown>).name || "",
    companyName: lead.companyName || (lead as Record<string, unknown>).company || "",
    email: lead.email,
    phone: lead.phone || "",
    industry: lead.industry || "",
    service: lead.service || (lead as Record<string, unknown>).role || "General",
    campaignStartDate: lead.campaignStartDate || "",
    budget: lead.budget || "",
    message: lead.message || (lead as Record<string, unknown>).notes || ((lead as Record<string, unknown>).referenceNumber ? `Waitlist Ref: ${(lead as Record<string, unknown>).referenceNumber}` : ""),
    leadStatus: lead.leadStatus || "New",
    referenceNumber: (lead as Record<string, unknown>).referenceNumber || "",
    type: (lead as Record<string, unknown>).referenceNumber ? "Waitlist" : "Inquiry",
  };

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 s timeout

    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      redirect: "follow",
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      const errorText = await response.text().catch(() => "Unknown response");
      console.error(
        "[Google Sheets CRM] Error response from webhook:",
        response.status,
        errorText
      );
      return {
        success: false,
        error: `Webhook responded with status ${response.status}`,
      };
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
