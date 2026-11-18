import { NextResponse } from "next/server";
import { persistLead } from "@/lib/leads/leadRepository";
import { sendWaitlistEmails } from "@/lib/leads/emailService";
import { appendToGoogleSheets } from "@/lib/leads/googleSheets";
import { getDatabase } from "@/lib/db/mongodb";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, company, role, phone, notes } = body;

    const trimmedName = typeof name === "string" ? name.trim() : "";
    const trimmedEmail = typeof email === "string" ? email.trim().toLowerCase() : "";
    const trimmedRole = typeof role === "string" ? role.toLowerCase() : "brand";
    const roleLabel =
      trimmedRole === "fleet"
        ? "Fleet Operator"
        : trimmedRole === "agency"
        ? "Advertising Agency"
        : "Brand Advertiser";

    const trimmedCompany =
      typeof company === "string" && company.trim().length > 0
        ? company.trim()
        : roleLabel;

    // Validation
    if (!trimmedName || trimmedName.length < 2) {
      return NextResponse.json(
        { error: "Please enter your name." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmedEmail || !emailRegex.test(trimmedEmail)) {
      return NextResponse.json(
        { error: "Please enter a valid work email address." },
        { status: 400 }
      );
    }

    // Generate reference code
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const referenceNumber = `AM-WL-${randomSuffix}`;
    const timestamp = new Date().toISOString();

    // 1. Hosting Telemetry Log (Permanent in Render logs even without DB)
    console.log("[ACCELERATE_WAITLIST_SUBMISSION]", JSON.stringify({
      referenceNumber,
      name: trimmedName,
      email: trimmedEmail,
      company: trimmedCompany,
      role: trimmedRole,
      phone: phone || "",
      notes: notes || "",
      timestamp,
    }));

    // 2. Persist to MongoDB (with 2.5s fast timeout resilience)
    let savedToDb = false;
    try {
      const dbResult = await persistLead("waitlist", {
        referenceNumber,
        companyName: trimmedCompany,
        contactName: trimmedName,
        workEmail: trimmedEmail,
        email: trimmedEmail,
        role: trimmedRole,
        phone: phone || "",
        industry: roleLabel,
        notes: `[Waitlist Ref: ${referenceNumber}] Role: ${trimmedRole.toUpperCase()}`,
        status: "WAITLIST_CONFIRMED",
      });
      savedToDb = Boolean(dbResult?.savedToDb);
    } catch (dbErr) {
      console.warn("[Waitlist API] DB persistence warning:", dbErr);
    }

    // 3. Dispatch automated confirmation email & admin alert
    let emailSent = false;
    try {
      const emailResult = await sendWaitlistEmails({
        name: trimmedName,
        email: trimmedEmail,
        company: trimmedCompany,
        role: trimmedRole,
        referenceNumber,
      });
      emailSent = emailResult.visitorSent || emailResult.adminSent;
    } catch (emailErr) {
      console.warn("[Waitlist API] Email notification warning:", emailErr);
    }

    // 4. Synchronize to Google Sheets CRM (triggers instant email alert + visitor confirmation via Google Apps Script)
    try {
      await appendToGoogleSheets({
        fullName: trimmedName,
        companyName: trimmedCompany,
        email: trimmedEmail,
        phone: phone || "",
        industry: roleLabel,
        service: `Waitlist: ${trimmedRole.toUpperCase()}`,
        message: `Reference ID: ${referenceNumber}${notes ? " | " + notes : ""}`,
        submissionDate: new Date().toLocaleString("en-GB", { timeZone: "Africa/Kigali" }),
        leadStatus: "New Waitlist",
      });
    } catch (sheetErr) {
      console.warn("[Waitlist API] Google Sheets synchronization warning:", sheetErr);
    }

    // 4. Return success response with reference details for UI
    return NextResponse.json({
      success: true,
      referenceNumber,
      name: trimmedName,
      email: trimmedEmail,
      company: trimmedCompany,
      role: trimmedRole,
      savedToDb,
      emailSent,
      message: "Waitlist spot reserved successfully.",
    });
  } catch (error) {
    console.error("[Waitlist API Error]", error);
    return NextResponse.json(
      { error: "Failed to process waitlist request. Please reach out via WhatsApp." },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const db = await getDatabase();
    if (!db) {
      return NextResponse.json({
        success: false,
        message: "Database not connected. Check DATABASE_URL in environment.",
        count: 0,
        entries: [],
      });
    }

    const waitlistCollection = db.collection("waitlist");
    const count = await waitlistCollection.countDocuments();
    const recent = await waitlistCollection
      .find({})
      .sort({ createdAt: -1 })
      .limit(50)
      .toArray();

    return NextResponse.json({
      success: true,
      count,
      entries: recent,
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return NextResponse.json(
      { success: false, error: msg },
      { status: 500 }
    );
  }
}
