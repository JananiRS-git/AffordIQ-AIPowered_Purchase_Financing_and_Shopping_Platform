import Link from "next/link";
import { Card, PageShell, SectionHeader } from "@/components/chrome";
import { alternativeProducts } from "@/lib/site-data";
import { calculateLoanProbability, formatCurrency } from "@/lib/scoring";

type SearchParams = Promise<{
  price?: string;
  product?: string;
}>;

export default async function LoanEligibilityPage({ searchParams }: { searchParams?: SearchParams }) {
  const resolved = (await searchParams) ?? {};
  const selectedProduct = resolved.product ? decodeURIComponent(resolved.product) : "HP Victus Gaming Laptop";
  const selectedPrice = Number(resolved.price ?? 76499) || 76499;

  const approvalProbability = calculateLoanProbability({
    monthlyIncome: 65000,
    monthlyExpenses: 28000,
    creditScore: 742,
    activeLoans: 1,
    employmentType: "SALARIED",
    age: 28
  });

  const isEligible = approvalProbability >= 70;

  return (
    <PageShell eyebrow="Loan Eligibility" title="AI loan eligibility prediction" description="Step 4 reviews affordability signals and gives a clear Eligible or Not Eligible decision with a probability score.">
      <section className="section-block">
        <div className="page-shell two-col-grid">
          <Card>
            <SectionHeader eyebrow="Prediction" title={selectedProduct} description="The selected product is carried forward from the EMI screen." />
            <div className="summary-grid">
              <Card className="metric-card">
                <span className="stat-label">Product price</span>
                <strong className="stat-value">{formatCurrency(selectedPrice)}</strong>
              </Card>
              <Card className="metric-card">
                <span className="stat-label">Approval probability</span>
                <strong className="stat-value">{approvalProbability}%</strong>
              </Card>
              <Card className="metric-card">
                <span className="stat-label">Status</span>
                <strong className="stat-value">{isEligible ? "Eligible" : "Not Eligible"}</strong>
              </Card>
            </div>

            <div className="bar-track" style={{ marginTop: 18 }}>
              <div className="bar-fill" style={{ width: `${approvalProbability}%` }} />
            </div>

            <div className="action-link-row" style={{ marginTop: 18 }}>
              {isEligible ? (
                <Link className="button button-primary" href={`/loan/documents?product=${encodeURIComponent(selectedProduct)}&price=${selectedPrice}&score=${approvalProbability}`}>
                  Continue
                </Link>
              ) : (
                <Link className="button button-primary" href="/search">Return to Product Search</Link>
              )}
            </div>
          </Card>

          <Card>
            <SectionHeader eyebrow="Alternatives" title="If not eligible" description="Show lower-cost options when the model does not approve the current product." />
            <div className="timeline-list">
              {alternativeProducts.slice(0, 3).map(product => (
                <div key={product.name} className="timeline-item">
                  <div className="card-row">
                    <div>
                      <strong>{product.name}</strong>
                      <div className="metric-detail">{product.spec}</div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <strong>{formatCurrency(product.price)}</strong>
                      <div className="metric-detail" style={{ color: "var(--success)" }}>Save {formatCurrency(product.save)}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>
    </PageShell>
  );
}