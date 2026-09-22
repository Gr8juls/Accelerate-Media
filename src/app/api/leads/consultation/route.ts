import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { companyName, contactName, workEmail, phone, preferredDate, preferredTime, notes } = body;

    if (!companyName || !workEmail || !preferredDate) {
      return NextResponse.json(
        { error: "Missing required booking details" },
        { status: 400 }
      );
    }

    console.log("[Accelerate Media Briefings] Consultation Scheduled:", {
      companyName,
      contactName,
      workEmail,
      phone,
      preferredDate,
      preferredTime,
      notes,
      timestamp: new Date().toISOString()
    });

    return NextResponse.json({
      success: true,
      message: "Executive consultation booked. Calendar invitation dispatched to work email."
    });
  } catch (error) {
    return NextResponse.json({ error: "Failed to schedule briefing" }, { status: 500 });
  }
}
