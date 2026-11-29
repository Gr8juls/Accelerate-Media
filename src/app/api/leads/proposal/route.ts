import { after, NextResponse } from "next/server";
import { processInquiry } from "@/lib/leads/leadService";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      companyName,
      contactName,
      workEmail,
      phone,
      industry,
      budgetRwf,
      selectedRoutes,
      notes,
    } = body;

    if (!companyName || !contactName || !workEmail || !phone) {
      return NextResponse.json(
        { error: "Missing required contact information" },
        { status: 400 }
      );
    }

    const rfpReference = `AM-RFP-${Math.floor(100000 + Math.random() * 900000)}`;
    const routesSummary = Array.isArray(selectedRoutes) && selectedRoutes.length > 0
      ? selectedRoutes.join(", ")
      : "Not specified";

    after(async () => {
      try {
        await processInquiry(
          {
            fullName: String(contactName).trim(),
            companyName: String(companyName).trim(),
            email: String(workEmail).trim().toLowerCase(),
            phone: String(phone).trim(),
            industry: String(industry || "General Commercial").trim(),
            service: "Proposal Request (RFP)",
            budget: String(budgetRwf || "Not specified").trim(),
            message: `[Ref: ${rfpReference}] Routes: ${routesSummary}${notes ? ` | Notes: ${String(notes).trim()}` : ""}`,
          },
          {
            collectionName: "proposals",
            type: "RFP Proposal",
            referenceNumber: rfpReference,
            extraDbFields: {
              rfpReference,
              budgetRwf: budgetRwf || "Not specified",
              selectedRoutes: selectedRoutes || [],
              notes: notes || "",
            },
          }
        );
      } catch (bgErr) {
        console.error("[API Proposal Background Error]", bgErr);
      }
    });

    return NextResponse.json(
      {
        success: true,
        message: "Proposal request logged successfully. Our corporate accounts team will issue an audited media plan within 24 business hours.",
        rfpReference,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[API Proposal Error]", error);
    return NextResponse.json(
      { error: "Internal server error processing proposal request" },
      { status: 500 }
    );
  }
}
