export function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value);
}

export function calculateEmi(
  price: number,
  downPayment: number,
  tenureMonths: number,
  annualInterestRate: number
) {
  const principal = Math.max(price - downPayment, 0);
  const monthlyRate = annualInterestRate / 100 / 12;

  const monthlyPayment =
    monthlyRate === 0
      ? principal / tenureMonths
      : (principal * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths)) /
        (Math.pow(1 + monthlyRate, tenureMonths) - 1);

  const totalPayable = monthlyPayment * tenureMonths;
  const totalInterest = totalPayable - principal;

  return {
    principal,
    monthlyPayment,
    totalPayable,
    totalInterest
  };
}

export function calculateLoanProbability(input: {
  monthlyIncome: number;
  monthlyExpenses: number;
  creditScore: number;
  activeLoans: number;
  employmentType: "SALARIED" | "SELF_EMPLOYED" | "BUSINESS" | "STUDENT";
  age: number;
}) {
  let probability = 52;

  const disposableIncome = Math.max(input.monthlyIncome - input.monthlyExpenses, 0);

  if (input.monthlyIncome >= 100000) probability += 18;
  else if (input.monthlyIncome >= 60000) probability += 12;
  else if (input.monthlyIncome >= 40000) probability += 6;

  if (disposableIncome >= 35000) probability += 10;
  else if (disposableIncome >= 20000) probability += 4;
  else probability -= 8;

  if (input.creditScore >= 780) probability += 18;
  else if (input.creditScore >= 720) probability += 12;
  else if (input.creditScore >= 650) probability += 6;
  else probability -= 15;

  if (input.activeLoans === 0) probability += 8;
  else if (input.activeLoans === 1) probability += 2;
  else probability -= 10;

  if (input.employmentType === "SALARIED") probability += 8;
  else if (input.employmentType === "BUSINESS") probability += 3;
  else if (input.employmentType === "SELF_EMPLOYED") probability += 1;
  else probability -= 6;

  if (input.age >= 23 && input.age <= 58) probability += 4;
  else probability -= 5;

  return Math.max(8, Math.min(98, Math.round(probability)));
}

export function calculateAffordability(input: {
  monthlyIncome: number;
  monthlyExpenses: number;
  emiAmount: number;
  creditScore: number;
  activeLoans: number;
}) {
  const emiBurdenPct = input.monthlyIncome > 0 ? (input.emiAmount / input.monthlyIncome) * 100 : 0;
  const debtToIncome = input.monthlyIncome > 0
    ? ((input.monthlyExpenses + input.emiAmount) / input.monthlyIncome)
    : 0;

  let score = 38;
  score += Math.min(28, Math.max(0, (input.monthlyIncome - input.monthlyExpenses) / 2500));
  score += Math.max(0, 24 - emiBurdenPct * 0.9);
  score += Math.max(0, (input.creditScore - 600) * 0.08);
  score -= input.activeLoans * 4;

  const normalized = Math.max(0, Math.min(100, Math.round(score)));

  return {
    score: normalized,
    emiBurdenPct: Number(emiBurdenPct.toFixed(1)),
    debtToIncome: Number(debtToIncome.toFixed(2)),
    riskBand: normalized >= 71 ? "LOW" : normalized >= 41 ? "MODERATE" : "HIGH"
  } as const;
}

export function calculateBuyNowScore(input: {
  marketPrice: number;
  historicalAverage: number;
  loanProbability: number;
  emiBurdenPct: number;
  affordabilityScore: number;
  forecastDelta: number;
}) {
  const priceValue = Math.max(0, 100 - ((input.marketPrice / input.historicalAverage) * 100 - 95) * 4);
  const loanValue = input.loanProbability * 0.3;
  const emiValue = Math.max(0, 30 - input.emiBurdenPct * 0.9);
  const affordabilityValue = input.affordabilityScore * 0.1;
  const trendValue = input.forecastDelta < 0 ? 9 : input.forecastDelta > 0 ? 2 : 5;

  const score = Math.max(
    0,
    Math.min(100, Math.round(priceValue * 0.25 + loanValue + emiValue * 0.2 + trendValue + affordabilityValue))
  );

  return {
    score,
    verdict: score >= 85 ? "Strongly Recommended" : score >= 70 ? "Recommended" : score >= 50 ? "Consider Waiting" : "Not Recommended"
  };
}

export function chartPath(series: number[], width = 620, height = 220) {
  if (!series.length) return "";

  const max = Math.max(...series);
  const min = Math.min(...series);
  const range = max - min || 1;
  const step = series.length === 1 ? 0 : width / (series.length - 1);

  return series
    .map((value, index) => {
      const x = index * step;
      const y = height - ((value - min) / range) * (height - 24) - 12;
      return `${index === 0 ? "M" : "L"} ${x.toFixed(2)} ${y.toFixed(2)}`;
    })
    .join(" ");
}