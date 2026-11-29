import { InquiryData, LeadProcessingResult } from "@/types/lead";
import { appendToGoogleSheets } from "./googleSheets";
import { sendInquiryEmails } from "./emailService";
import { persistLead } from "./leadRepository";

export interface ProcessInquiryOptions {
  collectionName?:
    | "proposals"
    | "consultations"
    | "planner_submissions"
    | "media_kit_downloads"
    | "general_inquiries";
  type?: string;
  referenceNumber?: string;
  extraDbFields?: Record<string, unknown>;
}

/**
 * Unified Lead Management Service across all site enquiry & modal routes.
 *
 * Orchestrates:
 * 1. Kigali timezone timestamping
 * 2. Google Sheets CRM sync + Option A Apps Script email alerts (to hello@acceleratemedia.rw)
 * 3. MongoDB backup persistence (when DATABASE_URL is configured)
 * 4. Optional direct Next.js Resend/SMTP email dispatch (when RESEND_API_KEY or SMTP_PASS is configured)
 */
export async function processInquiry(
  lead: InquiryData,
  options: ProcessInquiryOptions = {}
): Promise<LeadProcessingResult> {
  const {
    collectionName = "general_inquiries",
    type,
    referenceNumber,
    extraDbFields,
  } = options;

  const submissionDate = new Date().toLocaleString("en-GB", {
    timeZone: "Africa/Kigali",
    dateStyle: "medium",
    timeStyle: "short",
  });

  const enrichedLead: InquiryData = {
    ...lead,
    submissionDate: lead.submissionDate || submissionDate,
    leadStatus: lead.leadStatus || "New",
  };

  console.log(`[Lead Service] Processing ${collectionName}:`, {
    name: enrichedLead.fullName,
    company: enrichedLead.companyName,
    email: enrichedLead.email,
    industry: enrichedLead.industry,
    objective: enrichedLead.service,
    referenceNumber: referenceNumber || undefined,
    date: enrichedLead.submissionDate,
  });

  const persistBackup = async () => {
    try {
      const dbResult = await persistLead(collectionName, {
        companyName: enrichedLead.companyName,
        contactName: enrichedLead.fullName,
        email: enrichedLead.email,
        workEmail: enrichedLead.email,
        phone: enrichedLead.phone,
        industry: enrichedLead.industry,
        inquiryType: enrichedLead.service,
        campaignStartDate: enrichedLead.campaignStartDate,
        budget: enrichedLead.budget,
        message: enrichedLead.message,
        leadStatus: enrichedLead.leadStatus,
        submissionDate: enrichedLead.submissionDate,
        ...(referenceNumber ? { referenceNumber } : {}),
        ...(extraDbFields || {}),
      });
      return Boolean(dbResult?.savedToDb);
    } catch (err) {
      console.warn("[Lead Service] Secondary DB backup error:", err);
      return false;
    }
  };

  const [sheetsSettled, dbSettled, emailSettled] = await Promise.allSettled([
    appendToGoogleSheets({
      ...enrichedLead,
      type,
      referenceNumber,
    }),
    persistBackup(),
    sendInquiryEmails(enrichedLead),
  ]);

  const sheetsResult =
    sheetsSettled.status === "fulfilled" ? sheetsSettled.value : { success: false };
  const dbSaved = dbSettled.status === "fulfilled" ? dbSettled.value : false;
  const emailResult =
    emailSettled.status === "fulfilled"
      ? emailSettled.value
      : { adminSent: false, visitorSent: false };

  return {
    success: true,
    sheetsSaved: sheetsResult.success,
    dbSaved,
    adminEmailSent: emailResult.adminSent,
    visitorEmailSent: emailResult.visitorSent,
    message:
      "Your consultation request has been received. Our team will contact you within 24 business hours.",
  };
}
