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
      plannerCalculations 
    } = body;

    if (!companyName || !workEmail || !phone) {
      return NextResponse.json(
        { error: "Required corporate contact parameters missing" },
        { status: 400 }
      );
    }

    console.log("[Accelerate Media CRM] Campaign Planner Submission:", {
      companyName,
      contactName,
      workEmail,
      phone,
      industry,
      plannerCalculations,
      timestamp: new Date().toISOString()
    });

    return NextResponse.json({
      success: true,
      message: "Custom campaign plan generated and logged in media planner queue.",
      calculationSummary: plannerCalculations
    });
  } catch (error) {
    return NextResponse.json({ error: "Failed to process campaign plan" }, { status: 500 });
  }
}
