import { Card, PageShell, SectionHeader } from "@/components/chrome";
import { alternativeProducts } from "@/lib/site-data";
import { calculateAffordability, calculateEmi, formatCurrency } from "@/lib/scoring";

const emi = calculateEmi(76499, 10000, 12, 8.5);
const affordability = calculateAffordability({
  monthlyIncome: 65000,
  monthlyExpenses: 28000,
  emiAmount: emi.monthlyPayment,
  creditScore: 742,
  activeLoans: 1
});

export default function AffordabilityPage() {
  return (
    <PageShell
      eyebrow="Affordability"
      title="Understand the real financial position before buying."
      description="This screen converts income, obligations, and EMI burden into a clear safety score and practical alternatives."
    >
      <section className="section-block">
        <div className="page-shell two-col-grid">
          <Card>
            <SectionHeader eyebrow="Score" title="Affordability analysis" description="A high-level reading of purchase safety based on the current sample profile." />

            <div className="display-title" style={{ fontSize: "4.8rem" }}>{affordability.score}</div>
            <div className="bar-track" style={{ marginTop: 16 }}>
              <div className="bar-fill" style={{ width: `${affordability.score}%` }} />
            </div>

            <div className="summary-grid" style={{ marginTop: 18 }}>
              <Card className="metric-card">
                <span className="stat-label">EMI burden</span>
                <strong className="stat-value">{affordability.emiBurdenPct}%</strong>
              </Card>
              <Card className="metric-card">
                <span className="stat-label">Debt-to-income</span>
                <strong className="stat-value">{affordability.debtToIncome}</strong>
              </Card>
              <Card className="metric-card">
                <span className="stat-label">Monthly EMI</span>
                <strong className="stat-value">{formatCurrency(emi.monthlyPayment)}</strong>
              </Card>
            </div>
          </Card>

          <div className="stack">
            <Card>
              <SectionHeader eyebrow="Guidance" title="Suggested interpretation" description="The profile lands in the safe purchase range, but the score still leaves room for a better price point." />
              <div className="pill-row">
                <span className="pill pill-success">Safe purchase</span>
                <span className="pill">Low risk</span>
                <span className="pill">Stable cash flow</span>
              </div>
            </Card>

            <Card>
              <SectionHeader eyebrow="Alternatives" title="Better-value options" description="Lower-cost alternatives that preserve most of the original use case." />
              <div className="timeline-list">
                {alternativeProducts.map(item => (
                  <div key={item.name} className="timeline-item">
                    <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                      <div>
                        <strong>{item.name}</strong>
                        <div className="metric-detail">{item.spec}</div>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <strong>{formatCurrency(item.price)}</strong>
                        <div className="metric-detail" style={{ color: "var(--success)" }}>Save {formatCurrency(item.save)}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </section>
    </PageShell>
  );
}