import { NextResponse } from "next/server";
import { forecastSeries } from "@/lib/site-data";

export function GET() {
  return NextResponse.json({
    product: "HP Victus Gaming Laptop",
    horizons: {
      sevenDays: forecastSeries["7"],
      fifteenDays: forecastSeries["15"],
      thirtyDays: forecastSeries["30"]
    }
  });
}