import { NextResponse } from "next/server";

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

    // Enterprise CRM Payload structure (HubSpot / Webhook integration simulation)
    const crmPayload = {
      leadSource: "Accelerate Media Web Portal - Proposal RFP",
      properties: {
        company: companyName,
        firstname: contactName.split(" ")[0] || contactName,
        lastname: contactName.split(" ").slice(1).join(" ") || "",
        email: workEmail,
        phone: phone,
        industry: industry,
        budget_range_rwf: budgetRwf,
        target_routes: selectedRoutes,
        campaign_notes: notes,
        lead_quality_score: "TIER_1_ENTERPRISE",
        submitted_at: new Date().toISOString()
      }
    };

    console.log("[Accelerate Media CRM Relay] Proposal Request Logged:", crmPayload);

    return NextResponse.json(
      { 
        success: true, 
        message: "Proposal request logged successfully. Our corporate accounts team will issue an audited media plan within 24 business hours.",
        rfpReference: `AM-RFP-${Math.floor(100000 + Math.random() * 900000)}`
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
