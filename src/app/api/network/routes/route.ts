import { NextResponse } from "next/server";
import { RWANDA_ROUTES, RWANDA_HUB_KIGALI, NETWORK_TOTALS } from "@/data/networkRoutes";

export async function GET() {
  return NextResponse.json({
    totals: NETWORK_TOTALS,
    kigaliHub: RWANDA_HUB_KIGALI,
    routes: RWANDA_ROUTES,
    lastTelemetrySync: new Date().toISOString()
  });
}
