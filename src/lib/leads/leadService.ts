import { InquiryData, LeadProcessingResult } from "@/types/lead";
import { appendToGoogleSheets } from "./googleSheets";
import { sendInquiryEmails } from "./emailService";
import { persistLead } from "./leadRepository";

/**
 * Lead Management Service — Phase 1 CRM Architecture
 *
 * Orchestrates the full lifecycle of an advertising inquiry:
 * 1. Timestamps the submission
 * 2. Syncs to Google Sheets (primary lightweight CRM)
 * 3. Persists to MongoDB (secondary backup)
 * 4. Dispatches notification email to Accelerate Media commercial team
 * 5. Dispatches confirmation email to the prospective client
 */
export async function processInquiry(lead: InquiryData): Promise<LeadProcessingResult> {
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

  // Structured server log for hosting telemetry & traceability
  console.log("[Lead Service] Processing new advertising inquiry:", {
    name: enrichedLead.fullName,
    company: enrichedLead.companyName,
    email: enrichedLead.email,
    industry: enrichedLead.industry,
    objective: enrichedLead.service,
    startDate: enrichedLead.campaignStartDate,
    budget: enrichedLead.budget,
    date: enrichedLead.submissionDate,
  });

  // Step 1: Send to Google Sheets (Primary Phase 1 CRM)
  const sheetsResult = await appendToGoogleSheets(enrichedLead);

  // Step 2: Database backup persistence (MongoDB)
  let dbSaved = false;
  try {
    const dbResult = await persistLead("general_inquiries", {
      companyName: enrichedLead.companyName,
      contactName: enrichedLead.fullName,
      email: enrichedLead.email,
      phone: enrichedLead.phone,
      industry: enrichedLead.industry,
      inquiryType: enrichedLead.service,
      campaignStartDate: enrichedLead.campaignStartDate,
      budget: enrichedLead.budget,
      message: enrichedLead.message,
      leadStatus: enrichedLead.leadStatus,
      submissionDate: enrichedLead.submissionDate,
    });
    dbSaved = Boolean(dbResult?.savedToDb);
  } catch (err) {
    console.warn("[Lead Service] Secondary DB backup error:", err);
  }

  // Step 3 & 4: Dispatch emails (Commercial team alert + Visitor acknowledgment)
  const emailResult = await sendInquiryEmails(enrichedLead);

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
