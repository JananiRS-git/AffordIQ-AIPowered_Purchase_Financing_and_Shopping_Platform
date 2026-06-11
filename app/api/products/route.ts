import { NextResponse } from "next/server";
import { productOffers } from "@/lib/site-data";

export function GET() {
  return NextResponse.json({
    query: "HP Victus Gaming Laptop",
    results: productOffers
  });
}