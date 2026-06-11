import { NextResponse } from "next/server";
import { calculateAffordability, calculateLoanProbability, calculateEmi } from "@/lib/scoring";

export function GET() {
  const emi = calculateEmi(76499, 10000, 12, 8.5);
  const loanProbability = calculateLoanProbability({
    monthlyIncome: 65000,
    monthlyExpenses: 28000,
    creditScore: 742,
    activeLoans: 1,
    employmentType: "SALARIED",
    age: 28
  });

  const affordability = calculateAffordability({
    monthlyIncome: 65000,
    monthlyExpenses: 28000,
    emiAmount: emi.monthlyPayment,
    creditScore: 742,
    activeLoans: 1
  });

  return NextResponse.json({
    probability: loanProbability,
    affordability,
    emi: {
      principal: emi.principal,
      monthlyPayment: emi.monthlyPayment
    }
  });
}