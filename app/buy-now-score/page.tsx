import { Card, PageShell, SectionHeader } from "@/components/chrome";
import {
  calculateAffordability,
  calculateBuyNowScore,
  calculateEmi,
  calculateLoanProbability,
  formatCurrency
} from "@/lib/scoring";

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

export default function BuyNowScorePage() {
  return (
    <PageShell
      eyebrow="Buy Now Score"
      title="A single number for the final purchase decision."
      description="This view turns model outputs into a concise recommendation that can be shown to customers or bank reviewers."
    >
      <section className="section-block">
        <div className="page-shell two-col-grid">
          <Card>
            <SectionHeader eyebrow="Score" title="Recommendation result" description="A 0-100 score with a human-readable verdict." />
            <div className="display-title" style={{ fontSize: "5rem" }}>{recommendation.score}</div>
            <span className="badge badge-success">{recommendation.verdict}</span>
            <div className="summary-grid" style={{ marginTop: 18 }}>
              <Card className="metric-card">
                <span className="stat-label">Price</span>
                <strong className="stat-value">{formatCurrency(76499)}</strong>
              </Card>
              <Card className="metric-card">
                <span className="stat-label">Loan chance</span>
                <strong className="stat-value">{loanProbability}%</strong>
              </Card>
              <Card className="metric-card">
                <span className="stat-label">EMI</span>
                <strong className="stat-value">{formatCurrency(emi.monthlyPayment)}</strong>
              </Card>
            </div>
          </Card>

          <div className="stack">
            <Card>
              <SectionHeader eyebrow="Reasoning" title="Why the score is high" description="The score is driven by a reasonable EMI burden, strong approval likelihood, and a forecast that improves value if the user waits." />
              <div className="pill-row">
                <span className="pill pill-success">Healthy affordability</span>
                <span className="pill">Strong loan probability</span>
                <span className="pill pill-warning">Better in 30 days</span>
              </div>
            </Card>
            <Card>
              <SectionHeader eyebrow="Next step" title="Use this in the purchase workflow" description="The score can be surfaced on product cards, comparison pages, and application review screens." />
              <div className="metric-detail">Ideal for summaries, approvals, and customer-facing nudges.</div>
            </Card>
          </div>
        </div>
      </section>
    </PageShell>
  );
}