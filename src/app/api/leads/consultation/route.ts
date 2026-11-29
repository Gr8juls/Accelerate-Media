import { after, NextResponse } from "next/server";
import { processInquiry } from "@/lib/leads/leadService";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      companyName,
      contactName,
      workEmail,
      email,
      phone,
      preferredDate,
      preferredTime,
      notes,
      message,
      industry,
    } = body;

    const targetEmail = workEmail || email;

    if (!companyName || !targetEmail) {
      return NextResponse.json(
        { error: "Company name and contact email are required." },
        { status: 400 }
      );
    }

    const bookingDate = preferredDate || new Date().toISOString().split("T")[0];
    const bookingTime = preferredTime || "10:00 AM CAT";

    after(async () => {
      try {
        await processInquiry(
          {
            fullName: String(contactName || companyName).trim(),
            companyName: String(companyName).trim(),
            email: String(targetEmail).trim().toLowerCase(),
            phone: String(phone || "").trim(),
            industry: String(industry || "General Commercial").trim(),
            service: `Executive Consultation (${bookingDate} ${bookingTime})`,
            campaignStartDate: String(bookingDate),
            message: String(notes || message || "Requested executive media consultation.").trim(),
          },
          {
            collectionName: "consultations",
            type: "Consultation",
            extraDbFields: {
              preferredDate: bookingDate,
              preferredTime: bookingTime,
              notes: notes || message || "",
            },
          }
        );
      } catch (bgErr) {
        console.error("[API Consultation Background Error]", bgErr);
      }
    });

    return NextResponse.json({
      success: true,
      message: "Executive consultation booked. Calendar invitation dispatched to work email.",
    });
  } catch (error) {
    console.error("[API Consultation Error]", error);
    return NextResponse.json({ error: "Failed to schedule briefing" }, { status: 500 });
  }
}
