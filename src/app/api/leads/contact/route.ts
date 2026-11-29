import { after, NextResponse } from "next/server";
import { processInquiry } from "@/lib/leads/leadService";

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

    const cleanEmail = String(email).trim().toLowerCase();

    after(async () => {
      try {
        await processInquiry(
          {
            fullName: String(contactName).trim(),
            companyName: String(companyName).trim(),
            email: cleanEmail,
            phone: String(phone || "").trim(),
            industry: "Commercial Contact Page",
            service: String(inquiryType || "General Commercial Inquiry").trim(),
            message: String(message || "").trim(),
          },
          { collectionName: "general_inquiries", type: "Contact Page" }
        );
      } catch (bgErr) {
        console.error("[API Contact Background Error]", bgErr);
      }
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
