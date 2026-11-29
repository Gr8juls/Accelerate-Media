import { after, NextResponse } from "next/server";
import { processInquiry } from "@/lib/leads/leadService";
import { InquiryData } from "@/types/lead";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      fullName,
      companyName,
      email,
      phone,
      industry,
      service,          // campaign objective
      campaignStartDate,
      budget,
      message,
    } = body;

    // ── Validation ──────────────────────────────────────────────────────────
    if (!fullName || typeof fullName !== "string" || fullName.trim().length < 2) {
      return NextResponse.json(
        { error: "Please provide your full name." },
        { status: 400 }
      );
    }

    if (!companyName || typeof companyName !== "string" || companyName.trim().length < 1) {
      return NextResponse.json(
        { error: "Please provide your company or organisation name." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || typeof email !== "string" || !emailRegex.test(email.trim())) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!phone || typeof phone !== "string" || phone.trim().length < 6) {
      return NextResponse.json(
        { error: "Please provide a reachable phone or WhatsApp number." },
        { status: 400 }
      );
    }

    if (!industry || typeof industry !== "string") {
      return NextResponse.json(
        { error: "Please select your industry." },
        { status: 400 }
      );
    }

    if (!service || typeof service !== "string") {
      return NextResponse.json(
        { error: "Please select your campaign objective." },
        { status: 400 }
      );
    }

    // ── Build sanitized lead ────────────────────────────────────────────────
    const sanitizedData: InquiryData = {
      fullName: fullName.trim(),
      companyName: companyName.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      industry: industry.trim(),
      service: service.trim(),
      campaignStartDate: (campaignStartDate || "").trim(),
      budget: (budget || "").trim(),
      message: (message || "").trim(),
      leadStatus: "New",
    };

    // ── Flush CRM, DB, and email notifications asynchronously after response ──
    after(async () => {
      try {
        await processInquiry(sanitizedData);
      } catch (bgError) {
        console.error("[API Inquiries Background Error]", bgError);
      }
    });

    return NextResponse.json(
      {
        success: true,
        message:
          "Your consultation request has been received. Our team will contact you within 24 business hours.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[API Inquiries Error]", error);
    return NextResponse.json(
      {
        error:
          "An unexpected error occurred while processing your request. Please try again or reach out via WhatsApp.",
      },
      { status: 500 }
    );
  }
}
