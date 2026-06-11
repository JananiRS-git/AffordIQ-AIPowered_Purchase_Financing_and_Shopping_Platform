import { Button, Card, PageShell, SectionHeader } from "@/components/chrome";
import { calculateAffordability, calculateEmi, calculateLoanProbability, formatCurrency } from "@/lib/scoring";

type SearchParams = {
  price?: string;
  product?: string;
};

export default function CalculatorPage({ searchParams }: { searchParams?: SearchParams }) {
  const selectedProduct = searchParams?.product ? decodeURIComponent(searchParams.product) : "HP Victus Gaming Laptop";
  const selectedPrice = Number(searchParams?.price ?? 76499) || 76499;
  const selectedEmi = calculateEmi(selectedPrice, 10000, 12, 8.5);

  return (
    <PageShell
      eyebrow="Calculator"
      title="See the payment impact before you commit."
      description="The EMI calculator and loan checker are designed as a single flow so the user understands affordability in context."
    >
      <section className="section-block">
        <div className="page-shell two-col-grid">
          <Card>
            <SectionHeader eyebrow="EMI" title={selectedProduct} description="A realistic financing snapshot for the selected product." />

            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="price">Product price</label>
                <input id="price" className="input" defaultValue={String(selectedPrice)} />
              </div>
              <div className="form-field">
                <label htmlFor="down">Down payment</label>
                <input id="down" className="input" defaultValue="10000" />
              </div>
              <div className="form-field">
                <label htmlFor="tenure">Tenure</label>
                <select id="tenure" className="select" defaultValue="12">
                  <option>6</option>
                  <option>12</option>
                  <option>24</option>
                  <option>36</option>
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="rate">Interest rate</label>
                <input id="rate" className="input" defaultValue="8.5" />
              </div>
            </div>

            <div className="summary-grid" style={{ marginTop: 18 }}>
              <Card className="metric-card">
                <span className="stat-label">Loan amount</span>
                <strong className="stat-value">{formatCurrency(selectedEmi.principal)}</strong>
              </Card>
              <Card className="metric-card">
                <span className="stat-label">Monthly EMI</span>
                <strong className="stat-value">{formatCurrency(selectedEmi.monthlyPayment)}</strong>
              </Card>
              <Card className="metric-card">
                <span className="stat-label">Total interest</span>
                <strong className="stat-value">{formatCurrency(selectedEmi.totalInterest)}</strong>
              </Card>
            </div>

            <div className="pill-row" style={{ marginTop: 18 }}>
              <span className="pill pill-success">Step 3 of 4</span>
              <span className="pill">EMI selected</span>
              <span className="pill">Ready for AI eligibility prediction</span>
            </div>

            <div className="action-link-row" style={{ marginTop: 18 }}>
              <Button href={`/loan/apply?price=${selectedPrice}&product=${encodeURIComponent(selectedProduct)}`}>Book Now</Button>
            </div>
          </Card>

          <Card>
            <SectionHeader eyebrow="Next step" title="AI loan eligibility prediction" description="Book Now takes the selected product into the eligibility model instead of opening an external placeholder." />
            <p className="section-description">The next screen shows Eligible or Not Eligible, along with the approval probability and alternative products when needed.</p>
          </Card>
        </div>
      </section>
    </PageShell>
  );
}