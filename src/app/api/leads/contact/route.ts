import { NextResponse } from "next/server";
import { persistLead } from "@/lib/leads/leadRepository";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { companyName, contactName, email, phone, inquiryType, message } = body;

    if (!companyName || !contactName || !email) {
      return NextResponse.json(
        { error: "Company name, contact name, and email are required." },
        { status: 400 }
      );
    }

    await persistLead("general_inquiries", {
      companyName,
      contactName,
      email,
      phone: phone || "",
      inquiryType: inquiryType || "General Commercial Inquiry",
      message: message || "",
    });

    return NextResponse.json(
      {
        success: true,
        message: "Your inquiry has been received. Our corporate commercial desk will respond within 24 business hours.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[API Contact Error]", error);
    return NextResponse.json(
      { error: "An unexpected error occurred while submitting your message." },
      { status: 500 }
    );
  }
}
