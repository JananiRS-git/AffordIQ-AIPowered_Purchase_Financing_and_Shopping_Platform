import { NextResponse } from "next/server";
import { calculateAffordability, calculateEmi } from "@/lib/scoring";

export function GET() {
  const emi = calculateEmi(76499, 10000, 12, 8.5);
  const affordability = calculateAffordability({
    monthlyIncome: 65000,
    monthlyExpenses: 28000,
    emiAmount: emi.monthlyPayment,
    creditScore: 742,
    activeLoans: 1
  });

  return NextResponse.json(affordability);
}