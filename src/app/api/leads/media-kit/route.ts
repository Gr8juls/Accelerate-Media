import { after, NextResponse } from "next/server";
import { processInquiry } from "@/lib/leads/leadService";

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

    after(async () => {
      try {
        await processInquiry(
          {
            fullName: String(contactName || companyName).trim(),
            companyName: String(companyName).trim(),
            email: String(targetEmail).trim().toLowerCase(),
            phone: String(phone || "").trim(),
            industry: String(industry || "General Commercial").trim(),
            service: "2026 Media Kit Download",
            message: "Downloaded official Accelerate Media Rwanda 2026 Rate Card / Media Kit.",
          },
          {
            collectionName: "media_kit_downloads",
            type: "Media Kit",
            extraDbFields: { downloadVersion: "2026-Q1-Official" },
          }
        );
      } catch (bgErr) {
        console.error("[API Media Kit Background Error]", bgErr);
      }
    });

    return NextResponse.json({
      success: true,
      downloadUrl: "/docs/accelerate-media-rwanda-rate-card-2026.pdf",
      version: "2026-Q1-Official",
      message: "Media Kit unlocked. Direct download URL authorized.",
    });
  } catch (error) {
    console.error("[API Media Kit Error]", error);
    return NextResponse.json({ error: "Failed to authorize media kit download" }, { status: 500 });
  }
}
