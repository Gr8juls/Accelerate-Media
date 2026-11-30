import { ObjectId } from "mongodb";
import { getDatabase } from "@/lib/db/mongodb";

export const INQUIRY_COLLECTION_META = {
  general_inquiries: "Website / Contact",
  proposals: "RFP Proposal",
  consultations: "Consultation",
  planner_submissions: "Campaign Planner",
  media_kit_downloads: "Media Kit",
  waitlist: "Waitlist",
} as const;

export type InquiryCollectionName = keyof typeof INQUIRY_COLLECTION_META;

export const INQUIRY_COLLECTIONS = Object.keys(
  INQUIRY_COLLECTION_META
) as InquiryCollectionName[];

export const LEAD_PIPELINE_STATUSES = [
  "NEW",
  "CONTACTED",
  "QUALIFIED",
  "PROPOSAL_SENT",
  "CLOSED_WON",
  "CLOSED_LOST",
] as const;

export type LeadPipelineStatus = (typeof LEAD_PIPELINE_STATUSES)[number];

export interface AdminInquiryRecord {
  id: string;
  collection: InquiryCollectionName;
  sourceLabel: string;
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  industry: string;
  service: string;
  budget: string;
  campaignStartDate: string;
  message: string;
  referenceNumber: string;
  status: LeadPipelineStatus;
  adminNotes: string;
  createdAt: string;
  submissionDate: string;
}

export interface BaseLeadPayload {
  companyName: string;
  contactName?: string;
  workEmail?: string;
  email?: string;
  phone?: string;
  industry?: string;
  [key: string]: unknown;
}

function normalizePipelineStatus(raw: unknown): LeadPipelineStatus {
  if (
    typeof raw === "string" &&
    (LEAD_PIPELINE_STATUSES as readonly string[]).includes(raw)
  ) {
    return raw as LeadPipelineStatus;
  }
  return "NEW";
}

function toIsoDate(value: unknown): string {
  if (value instanceof Date) return value.toISOString();
  if (typeof value === "string" && !Number.isNaN(Date.parse(value))) {
    return new Date(value).toISOString();
  }
  return new Date(0).toISOString();
}

function serializeInquiryDoc(
  doc: Record<string, unknown>,
  collection: InquiryCollectionName
): AdminInquiryRecord {
  const createdAt = toIsoDate(doc.createdAt);
  const fullName = String(doc.contactName || doc.fullName || doc.name || "").trim();
  const companyName = String(doc.companyName || doc.company || "").trim();
  const email = String(doc.email || doc.workEmail || "").trim();
  const phone = String(doc.phone || "").trim();
  const industry = String(doc.industry || "").trim();
  const roleLabel = doc.role ? `Waitlist (${String(doc.role)})` : "";
  const service = String(doc.inquiryType || doc.service || roleLabel || "").trim();
  const budget = String(doc.budget || doc.budgetRwf || "").trim();
  const campaignStartDate = String(
    doc.campaignStartDate || doc.preferredDate || ""
  ).trim();
  const message = String(doc.message || doc.notes || "").trim();
  const referenceNumber = String(
    doc.referenceNumber || doc.rfpReference || ""
  ).trim();
  const submissionDate = String(doc.submissionDate || "").trim();

  return {
    id: String(doc._id || ""),
    collection,
    sourceLabel: INQUIRY_COLLECTION_META[collection],
    fullName,
    companyName,
    email,
    phone,
    industry,
    service,
    budget,
    campaignStartDate,
    message,
    referenceNumber,
    status: normalizePipelineStatus(doc.status),
    adminNotes: String(doc.adminNotes || "").trim(),
    createdAt,
    submissionDate,
  };
}

export async function persistLead(
  collectionName: InquiryCollectionName,
  payload: BaseLeadPayload
) {
  const timestamp = new Date();
  const normalizedEmail = (payload.workEmail || payload.email || "").toLowerCase().trim();
  const normalizedLead = {
    ...payload,
    workEmail: normalizedEmail,
    email: normalizedEmail,
    source: "Accelerate Media Web Portal",
    createdAt: timestamp,
    updatedAt: timestamp,
    status: "NEW",
  };

  // 1. Structured server log so all lead data is immediately preserved in hosting logs
  console.log(`[Accelerate Lead Intake] [${collectionName.toUpperCase()}] Received:`, {
    company: normalizedLead.companyName,
    contact: normalizedLead.contactName,
    email: normalizedLead.workEmail,
    phone: normalizedLead.phone,
    timestamp: timestamp.toISOString(),
  });

  // 2. Persist to MongoDB if database connection is available
  try {
    const db = await getDatabase();
    if (db) {
      // Upsert into master `leads` collection
      if (normalizedEmail) {
        await db.collection("leads").updateOne(
          { email: normalizedEmail },
          {
            $set: {
              companyName: normalizedLead.companyName,
              contactName: normalizedLead.contactName || "",
              phone: normalizedLead.phone || "",
              industry: normalizedLead.industry || "General Commercial",
              lastInquiryType: collectionName,
              updatedAt: timestamp,
            },
            $setOnInsert: {
              createdAt: timestamp,
              status: "NEW",
            },
          },
          { upsert: true }
        );
      }

      // Insert full inquiry into specific collection
      const result = await db.collection(collectionName).insertOne(normalizedLead);
      return { success: true, savedToDb: true, id: result.insertedId.toString() };
    }
  } catch (dbError) {
    console.warn(`[Accelerate Leads] Failed to write to MongoDB (${collectionName}):`, dbError instanceof Error ? dbError.message : dbError);
  }

  return { success: true, savedToDb: false };
}

/**
 * Fetches and aggregates all inquiries across all submission collections, newest first.
 */
export async function listAllInquiries(): Promise<{
  dbConnected: boolean;
  inquiries: AdminInquiryRecord[];
}> {
  const db = await getDatabase();
  if (!db) {
    return { dbConnected: false, inquiries: [] };
  }

  const results = await Promise.all(
    INQUIRY_COLLECTIONS.map(async (collection) => {
      const docs = await db
        .collection(collection)
        .find({})
        .sort({ createdAt: -1 })
        .limit(500)
        .toArray();
      return docs.map((doc) =>
        serializeInquiryDoc(doc as Record<string, unknown>, collection)
      );
    })
  );

  const inquiries = results
    .flat()
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));

  return { dbConnected: true, inquiries };
}

/**
 * Updates the pipeline status and optional admin notes for a specific inquiry document.
 */
export async function updateInquiryRecord(params: {
  id: string;
  collection: InquiryCollectionName;
  status?: LeadPipelineStatus;
  adminNotes?: string;
}): Promise<{ ok: boolean; error?: string }> {
  if (!ObjectId.isValid(params.id)) {
    return { ok: false, error: "Invalid inquiry ID" };
  }
  if (!INQUIRY_COLLECTIONS.includes(params.collection)) {
    return { ok: false, error: "Invalid collection name" };
  }

  const db = await getDatabase();
  if (!db) {
    return { ok: false, error: "Database connection unavailable" };
  }

  const objectId = new ObjectId(params.id);
  const updates: Record<string, unknown> = { updatedAt: new Date() };
  if (params.status) {
    if (!LEAD_PIPELINE_STATUSES.includes(params.status)) {
      return { ok: false, error: "Invalid lead status" };
    }
    updates.status = params.status;
  }
  if (typeof params.adminNotes === "string") {
    updates.adminNotes = params.adminNotes.trim();
  }

  const doc = await db.collection(params.collection).findOne({ _id: objectId });
  if (!doc) {
    return { ok: false, error: "Inquiry not found" };
  }

  await db
    .collection(params.collection)
    .updateOne({ _id: objectId }, { $set: updates });

  const email = String(doc.email || doc.workEmail || "").toLowerCase().trim();
  if (params.status && email) {
    await db
      .collection("leads")
      .updateOne(
        { email },
        { $set: { status: params.status, updatedAt: new Date() } }
      );
  }

  return { ok: true };
}

/**
 * Deletes an inquiry document by ID from its collection.
 */
export async function deleteInquiryRecord(params: {
  id: string;
  collection: InquiryCollectionName;
}): Promise<{ ok: boolean; error?: string }> {
  if (!ObjectId.isValid(params.id)) {
    return { ok: false, error: "Invalid inquiry ID" };
  }
  if (!INQUIRY_COLLECTIONS.includes(params.collection)) {
    return { ok: false, error: "Invalid collection name" };
  }

  const db = await getDatabase();
  if (!db) {
    return { ok: false, error: "Database connection unavailable" };
  }

  const result = await db
    .collection(params.collection)
    .deleteOne({ _id: new ObjectId(params.id) });

  if (result.deletedCount === 0) {
    return { ok: false, error: "Inquiry not found" };
  }

  return { ok: true };
}
