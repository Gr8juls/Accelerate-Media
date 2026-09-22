import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { companyName, contactName, workEmail, phone, industry } = body;

    if (!workEmail || !companyName) {
      return NextResponse.json(
        { error: "Work email and company required for official rate card access" },
        { status: 400 }
      );
    }

    console.log("[Accelerate Media Rate Card] Gated Download Requested:", {
      companyName,
      contactName,
      workEmail,
      phone,
      industry,
      timestamp: new Date().toISOString()
    });

    return NextResponse.json({
      success: true,
      downloadUrl: "/media/Accelerate_Media_Rwanda_Rate_Card_2026.pdf",
      version: "2026-Q1-Official",
      message: "Media Kit unlocked. Direct download URL authorized."
    });
  } catch (error) {
    return NextResponse.json({ error: "Failed to authorize media kit download" }, { status: 500 });
  }
}
