import { after, NextResponse } from "next/server";
import { processInquiry } from "@/lib/leads/leadService";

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
      plannerCalculations,
    } = body;

    const targetEmail = workEmail || email;

    if (!companyName || !targetEmail || !phone) {
      return NextResponse.json(
        { error: "Required corporate contact parameters missing" },
        { status: 400 }
      );
    }

    const calc = plannerCalculations as {
      busesCount?: number;
      durationWeeks?: number;
      slotType?: string;
      estimatedBudgetRwf?: string;
    } | undefined;
    const summaryText = calc
      ? `${calc.busesCount ?? "?"} buses, ${calc.durationWeeks ?? "?"} wks (${calc.slotType || "standard"})`
      : "Custom campaign plan";

    after(async () => {
      try {
        await processInquiry(
          {
            fullName: String(contactName || companyName).trim(),
            companyName: String(companyName).trim(),
            email: String(targetEmail).trim().toLowerCase(),
            phone: String(phone).trim(),
            industry: String(industry || "General Commercial").trim(),
            service: `Campaign Planner: ${summaryText}`,
            budget: String(calc?.estimatedBudgetRwf || "").trim(),
            message: calc ? JSON.stringify(calc) : "Custom campaign planner submission",
          },
          {
            collectionName: "planner_submissions",
            type: "Campaign Planner",
            extraDbFields: { plannerCalculations: plannerCalculations || {} },
          }
        );
      } catch (bgErr) {
        console.error("[API Planner Background Error]", bgErr);
      }
    });

    return NextResponse.json({
      success: true,
      message: "Custom campaign plan generated and logged in media planner queue.",
      calculationSummary: plannerCalculations,
    });
  } catch (error) {
    console.error("[API Planner Error]", error);
    return NextResponse.json({ error: "Failed to process campaign plan" }, { status: 500 });
  }
}
