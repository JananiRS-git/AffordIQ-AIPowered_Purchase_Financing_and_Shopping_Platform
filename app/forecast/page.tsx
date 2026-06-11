import { Card, PageShell, SectionHeader } from "@/components/chrome";
import { forecastSeries } from "@/lib/site-data";
import { chartPath, formatCurrency } from "@/lib/scoring";

const series = forecastSeries["30"];
const path = chartPath(series.map(point => point.price), 620, 220);

export default function ForecastPage() {
  return (
    <PageShell
      eyebrow="Forecast"
      title="Should you buy now or wait?"
      description="The forecast page presents a simple view of price movement across selected horizons with an actionable recommendation."
    >
      <section className="section-block">
        <div className="page-shell">
          <Card className="forecast-panel">
            <SectionHeader
              eyebrow="Trend"
              title="30-day price outlook"
              description="A clear downward trend suggests a better buying window in the near future."
            />

            <div className="forecast-chart">
              <svg viewBox="0 0 620 220" width="100%" height="220" role="img" aria-label="30 day forecast">
                <defs>
                  <linearGradient id="forecastStroke" x1="0%" x2="100%" y1="0%" y2="0%">
                    <stop offset="0%" stopColor="#175ddc" />
                    <stop offset="100%" stopColor="#12b8a8" />
                  </linearGradient>
                  <linearGradient id="forecastFill" x1="0%" x2="0%" y1="0%" y2="100%">
                    <stop offset="0%" stopColor="rgba(23, 93, 220, 0.22)" />
                    <stop offset="100%" stopColor="rgba(23, 93, 220, 0)" />
                  </linearGradient>
                </defs>
                <path d={`${path} L 620 220 L 0 220 Z`} fill="url(#forecastFill)" />
                <path d={path} fill="none" stroke="url(#forecastStroke)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>

            <div className="forecast-stats">
              <Card className="metric-card">
                <span className="stat-label">Today</span>
                <strong className="stat-value">{formatCurrency(series[0].price)}</strong>
                <span className="stat-detail">Current price</span>
              </Card>
              <Card className="metric-card">
                <span className="stat-label">30 days</span>
                <strong className="stat-value">{formatCurrency(series.at(-1)?.price ?? 0)}</strong>
                <span className="stat-detail">Expected target</span>
              </Card>
              <Card className="metric-card">
                <span className="stat-label">Recommendation</span>
                <strong className="stat-value">Wait</strong>
                <span className="stat-detail">Savings are material</span>
              </Card>
            </div>
          </Card>
        </div>
      </section>
    </PageShell>
  );
}