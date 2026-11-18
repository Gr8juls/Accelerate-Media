import { getDatabase } from "@/lib/db/mongodb";

export interface BaseLeadPayload {
  companyName: string;
  contactName?: string;
  workEmail?: string;
  email?: string;
  phone?: string;
  industry?: string;
  [key: string]: unknown;
}

export async function persistLead(
  collectionName: "proposals" | "consultations" | "planner_submissions" | "media_kit_downloads" | "general_inquiries" | "waitlist",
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
