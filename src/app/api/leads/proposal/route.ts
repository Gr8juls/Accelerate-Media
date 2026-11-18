import { NextResponse } from "next/server";
import { persistLead } from "@/lib/leads/leadRepository";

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
      notes 
    } = body;

    if (!companyName || !contactName || !workEmail || !phone) {
      return NextResponse.json(
        { error: "Missing required contact information" },
        { status: 400 }
      );
    }

    const rfpReference = `AM-RFP-${Math.floor(100000 + Math.random() * 900000)}`;

    await persistLead("proposals", {
      rfpReference,
      companyName,
      contactName,
      workEmail,
      phone,
      industry: industry || "General Commercial",
      budgetRwf: budgetRwf || "Not specified",
      selectedRoutes: selectedRoutes || [],
      notes: notes || "",
    });

    return NextResponse.json(
      { 
        success: true, 
        message: "Proposal request logged successfully. Our corporate accounts team will issue an audited media plan within 24 business hours.",
        rfpReference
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
