import { NextResponse } from "next/server";
import { calculateAffordability, calculateBuyNowScore, calculateEmi, calculateLoanProbability } from "@/lib/scoring";

export function GET() {
  const loanProbability = calculateLoanProbability({
    monthlyIncome: 65000,
    monthlyExpenses: 28000,
    creditScore: 742,
    activeLoans: 1,
    employmentType: "SALARIED",
    age: 28
  });

  const emi = calculateEmi(76499, 10000, 12, 8.5);
  const affordability = calculateAffordability({
    monthlyIncome: 65000,
    monthlyExpenses: 28000,
    emiAmount: emi.monthlyPayment,
    creditScore: 742,
    activeLoans: 1
  });

  const recommendation = calculateBuyNowScore({
    marketPrice: 76499,
    historicalAverage: 78999,
    loanProbability,
    emiBurdenPct: affordability.emiBurdenPct,
    affordabilityScore: affordability.score,
    forecastDelta: -2699
  });

  return NextResponse.json({
    loanProbability,
    affordability,
    recommendation,
    emi: {
      principal: emi.principal,
      monthlyPayment: emi.monthlyPayment,
      totalInterest: emi.totalInterest
    }
  });
}