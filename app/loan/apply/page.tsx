import Link from "next/link";
import { Card, PageShell, SectionHeader } from "@/components/chrome";

type SearchParams = Promise<{
  price?: string;
  product?: string;
}>;

export default async function LoanApplyPage({ searchParams }: { searchParams?: SearchParams }) {
  const resolved = (await searchParams) ?? {};
  const selectedProduct = resolved.product ? decodeURIComponent(resolved.product) : "Selected Product";
  const selectedPrice = Number(resolved.price ?? 76499) || 76499;

  return (
    <PageShell eyebrow="Loan Application" title="Start the loan flow" description="A clean handoff into the AI eligibility prediction step for the selected product.">
      <section className="section-block">
        <div className="page-shell" style={{ maxWidth: 760, margin: "0 auto" }}>
          <Card>
            <SectionHeader eyebrow="Selected item" title={selectedProduct} description="The product and price move forward into the loan decision flow." />
            <div className="summary-grid">
              <Card className="metric-card">
                <span className="stat-label">Product price</span>
                <strong className="stat-value">₹{selectedPrice}</strong>
              </Card>
              <Card className="metric-card">
                <span className="stat-label">Flow step</span>
                <strong className="stat-value">Step 4</strong>
              </Card>
            </div>
            <div className="action-link-row" style={{ marginTop: 18, justifyContent: "center" }}>
              <Link className="button button-primary" href={`/loan/eligibility?price=${selectedPrice}&product=${encodeURIComponent(selectedProduct)}`}>
                Continue to eligibility prediction
              </Link>
            </div>
          </Card>
        </div>
      </section>
    </PageShell>
  );
}