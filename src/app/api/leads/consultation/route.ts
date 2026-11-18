import { NextResponse } from "next/server";
import { persistLead } from "@/lib/leads/leadRepository";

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
      industry 
    } = body;

    const targetEmail = workEmail || email;

    if (!companyName || !targetEmail) {
      return NextResponse.json(
        { error: "Company name and contact email are required." },
        { status: 400 }
      );
    }

    await persistLead("consultations", {
      companyName,
      contactName: contactName || "",
      workEmail: targetEmail,
      phone: phone || "",
      industry: industry || "General Commercial",
      preferredDate: preferredDate || new Date().toISOString().split("T")[0],
      preferredTime: preferredTime || "10:00 AM CAT",
      notes: notes || message || "",
    });

    return NextResponse.json({
      success: true,
      message: "Executive consultation booked. Calendar invitation dispatched to work email."
    });
  } catch (error) {
    console.error("[API Consultation Error]", error);
    return NextResponse.json({ error: "Failed to schedule briefing" }, { status: 500 });
  }
}
