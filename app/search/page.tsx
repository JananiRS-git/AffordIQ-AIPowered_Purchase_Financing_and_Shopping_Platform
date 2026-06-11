"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Card, PageShell, SectionHeader } from "@/components/chrome";
import { alternativeProducts, productOffers } from "@/lib/site-data";
import { formatCurrency } from "@/lib/scoring";

function buildMarketplaceUrl(marketplace: string, productName: string) {
  const query = encodeURIComponent(productName);
  if (marketplace === "Amazon") return `https://www.amazon.in/s?k=${query}`;
  if (marketplace === "Flipkart") return `https://www.flipkart.com/search?q=${query}`;
  if (marketplace === "Meesho") return `https://www.meesho.com/search?q=${query}`;
  return `https://www.google.com/search?q=${query}`;
}

const productCatalog = [
  {
    name: "HP Victus Gaming Laptop",
    category: "Laptops",
    price: 76499,
    marketplaces: productOffers,
    tag: "Best seller"
  },
  {
    name: "Lenovo LOQ 15",
    category: "Laptops",
    price: 62000,
    marketplaces: [
      { marketplace: "Flipkart", price: 62000, rating: 4.4, reviews: "2.9K reviews", bestPrice: true, url: "https://www.flipkart.com/search?q=Lenovo+LOQ+15" },
      { marketplace: "Amazon", price: 63999, rating: 4.1, reviews: "1.7K reviews", url: "https://www.amazon.in/s?k=Lenovo+LOQ+15" }
    ],
    tag: "Value pick"
  },
  {
    name: "Samsung Galaxy S24",
    category: "Phones",
    price: 45000,
    marketplaces: [
      { marketplace: "Amazon", price: 45999, rating: 4.6, reviews: "8.8K reviews", url: "https://www.amazon.in/s?k=Samsung+Galaxy+S24" },
      { marketplace: "Flipkart", price: 45000, rating: 4.5, reviews: "7.2K reviews", bestPrice: true, url: "https://www.flipkart.com/search?q=Samsung+Galaxy+S24" }
    ],
    tag: "Fast moving"
  },
  {
    name: "Sony Bravia 55\" TV",
    category: "TVs",
    price: 55000,
    marketplaces: [
      { marketplace: "Amazon", price: 55999, rating: 4.4, reviews: "1.2K reviews", url: "https://www.amazon.in/s?k=Sony+Bravia+55+TV" },
      { marketplace: "Flipkart", price: 55000, rating: 4.5, reviews: "980 reviews", bestPrice: true, url: "https://www.flipkart.com/search?q=Sony+Bravia+55+TV" }
    ],
    tag: "Popular TV"
  },
  {
    name: "LG 43\" UHD TV",
    category: "TVs",
    price: 36999,
    marketplaces: [
      { marketplace: "Amazon", price: 37999, rating: 4.3, reviews: "870 reviews", url: "https://www.amazon.in/s?k=LG+43+UHD+TV" },
      { marketplace: "Flipkart", price: 36999, rating: 4.4, reviews: "1.1K reviews", bestPrice: true, url: "https://www.flipkart.com/search?q=LG+43+UHD+TV" }
    ],
    tag: "Compact TV"
  },
  {
    name: "Samsung EcoBubble Washing Machine",
    category: "Appliances",
    price: 28999,
    marketplaces: [
      { marketplace: "Amazon", price: 29499, rating: 4.2, reviews: "640 reviews", url: "https://www.amazon.in/s?k=Samsung+EcoBubble+Washing+Machine" },
      { marketplace: "Flipkart", price: 28999, rating: 4.4, reviews: "740 reviews", bestPrice: true, url: "https://www.flipkart.com/search?q=Samsung+EcoBubble+Washing+Machine" }
    ],
    tag: "Laundry"
  },
  {
    name: "LG 260L Double Door Refrigerator",
    category: "Appliances",
    price: 24999,
    marketplaces: [
      { marketplace: "Amazon", price: 25499, rating: 4.1, reviews: "520 reviews", url: "https://www.amazon.in/s?k=LG+260L+Double+Door+Refrigerator" },
      { marketplace: "Flipkart", price: 24999, rating: 4.3, reviews: "610 reviews", bestPrice: true, url: "https://www.flipkart.com/search?q=LG+260L+Double+Door+Refrigerator" }
    ],
    tag: "Cooling"
  }
];

function hashText(value: string) {
  return value.split("").reduce((total, character) => total + character.charCodeAt(0), 0);
}

function getFallbackResults(query: string, category: string) {
  const normalizedQuery = query.toLowerCase();
  let pool = productCatalog.filter(product => product.category === "TVs" || product.category === "Appliances");

  if (category === "TVs") {
    pool = productCatalog.filter(product => product.category === "TVs");
  } else if (category === "Appliances") {
    pool = productCatalog.filter(product => product.category === "Appliances");
  } else if (normalizedQuery.includes("tv")) {
    pool = productCatalog.filter(product => product.category === "TVs");
  } else if (normalizedQuery.includes("appliance") || normalizedQuery.includes("fridge") || normalizedQuery.includes("washing")) {
    pool = productCatalog.filter(product => product.category === "Appliances");
  }

  if (!pool.length) {
    pool = productCatalog;
  }

  const offset = hashText(`${query}:${category}`) % pool.length;
  return [pool[offset], pool[(offset + 1) % pool.length]].filter(Boolean);
}

export default function SearchPage() {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState("HP Victus Gaming Laptop 16GB");
  const [budget, setBudget] = useState("80000");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    const initialQuery = searchParams.get("query");
    if (initialQuery) {
      setQuery(initialQuery);
    }
  }, [searchParams]);

  const results = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const maxBudget = Number(budget) || Number.POSITIVE_INFINITY;

    return productCatalog.filter(product => {
      const searchableText = [product.name, product.category, product.tag, ...product.marketplaces.map(offer => offer.marketplace)].join(" ").toLowerCase();
      const matchesQuery = !normalizedQuery || searchableText.includes(normalizedQuery);
      const matchesCategory = category === "All" || product.category === category;
      const matchesBudget = product.price <= maxBudget;
      return matchesQuery && matchesCategory && matchesBudget;
    });
  }, [budget, category, query]);

  const visibleResults = results.length ? results : getFallbackResults(query, category);
  const usingFallback = results.length === 0;

  return (
    <PageShell
      eyebrow="Product Search"
      title="Compare prices across marketplaces with a cleaner search flow."
      description="AffordIQ keeps the search tool focused on products, budget, and loan entry without a noisy outcome block."
    >
      <section className="section-block">
        <div className="page-shell two-col-grid">
          <Card>
            <SectionHeader
              eyebrow="Search tool"
              title="Type a product and filter instantly"
              description="This search panel now filters a real demo catalog instead of showing static cards only."
            />

            <div className="form-grid">
              <div className="form-field span-2">
                <label htmlFor="query">Search product</label>
                <input id="query" className="input" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search phone, laptop, TV, appliance" />
              </div>
              <div className="form-field">
                <label htmlFor="category">Category</label>
                <select id="category" className="select" value={category} onChange={event => setCategory(event.target.value)}>
                  <option>All</option>
                  <option>Laptops</option>
                  <option>Phones</option>
                  <option>TVs</option>
                  <option>Appliances</option>
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="budget">Budget</label>
                <input id="budget" className="input" value={budget} onChange={event => setBudget(event.target.value)} />
              </div>
            </div>

            <div className="search-summary" style={{ marginTop: 16 }}>
              {usingFallback ? "No exact match found. Showing nearby TV and appliance models instead." : `Showing ${results.length} result${results.length === 1 ? "" : "s"} for ${category === "All" ? "all categories" : category}`}
            </div>

            <div className="offer-list" style={{ marginTop: 18 }}>
              {visibleResults.map(result => (
                <div key={result.name} className="offer-item best">
                  <div className="card-row">
                    <div>
                      <strong>{result.name}</strong>
                      <div className="metric-detail">{result.category} · {result.tag}</div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <strong>{formatCurrency(result.price)}</strong>
                    </div>
                  </div>
                  <div className="action-link-row">
                    <a
                      className="button button-secondary"
                      href={buildMarketplaceUrl(result.marketplaces[0]?.marketplace ?? "Google", result.name)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Direct Buy Without Loan
                    </a>
                    <Link className="button button-primary" href={`/loan/apply?price=${result.price}&product=${encodeURIComponent(result.name)}`}>
                      Buy Through Loan
                    </Link>
                  </div>
                  <div className="metric-detail" style={{ marginTop: 10 }}>
                    Loan journey starts only when you choose Buy Through Loan.
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <div className="stack">
            <Card>
              <SectionHeader eyebrow="Alternatives" title="Better value picks" description="Lower-cost products that still match the intent of the original search." />
              <div className="timeline-list">
                {alternativeProducts.map(product => (
                  <div key={product.name} className="timeline-item">
                    <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                      <div>
                        <strong>{product.name}</strong>
                        <div className="metric-detail">{product.spec}</div>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <strong>{formatCurrency(product.price)}</strong>
                        <div className="metric-detail" style={{ color: "var(--success)" }}>Save {formatCurrency(product.save)}</div>
                      </div>
                    </div>
                    <div className="action-link-row" style={{ marginTop: 12 }}>
                      <a className="button button-secondary" href={buildMarketplaceUrl("Google", product.name)} target="_blank" rel="noreferrer">
                        Direct Buy Without Loan
                      </a>
                      <Link className="button button-primary" href={`/loan/apply?price=${product.price}&product=${encodeURIComponent(product.name)}`}>
                        Buy Through Loan
                      </Link>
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