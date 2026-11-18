import { NextResponse } from "next/server";
import { persistLead } from "@/lib/leads/leadRepository";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { 
      companyName, 
      contactName, 
      workEmail, 
      email,
      phone, 
      industry, 
      plannerCalculations 
    } = body;

    const targetEmail = workEmail || email;

    if (!companyName || !targetEmail || !phone) {
      return NextResponse.json(
        { error: "Required corporate contact parameters missing" },
        { status: 400 }
      );
    }

    await persistLead("planner_submissions", {
      companyName,
      contactName: contactName || "",
      workEmail: targetEmail,
      phone,
      industry: industry || "General Commercial",
      plannerCalculations: plannerCalculations || {},
    });

    return NextResponse.json({
      success: true,
      message: "Custom campaign plan generated and logged in media planner queue.",
      calculationSummary: plannerCalculations
    });
  } catch (error) {
    console.error("[API Planner Error]", error);
    return NextResponse.json({ error: "Failed to process campaign plan" }, { status: 500 });
  }
}
