import { NextResponse } from "next/server";
import { persistLead } from "@/lib/leads/leadRepository";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { companyName, contactName, workEmail, email, phone, industry } = body;

    const targetEmail = workEmail || email;

    if (!targetEmail || !companyName) {
      return NextResponse.json(
        { error: "Work email and company required for official rate card access" },
        { status: 400 }
      );
    }

    await persistLead("media_kit_downloads", {
      companyName,
      contactName: contactName || "",
      workEmail: targetEmail,
      phone: phone || "",
      industry: industry || "General Commercial",
      downloadVersion: "2026-Q1-Official",
    });

    return NextResponse.json({
      success: true,
      downloadUrl: "/docs/accelerate-media-rwanda-rate-card-2026.pdf",
      version: "2026-Q1-Official",
      message: "Media Kit unlocked. Direct download URL authorized."
    });
  } catch (error) {
    console.error("[API Media Kit Error]", error);
    return NextResponse.json({ error: "Failed to authorize media kit download" }, { status: 500 });
  }
}
