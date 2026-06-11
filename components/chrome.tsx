"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { navigation } from "@/lib/site-data";

export function SiteHeader() {
  const [sessionName, setSessionName] = useState("");

  useEffect(() => {
    setSessionName(window.localStorage.getItem("affordiq-session-name") ?? "");
  }, []);

  return (
    <header className="site-header">
      <div className="brand-wrap">
        <Link href="/" className="brand-mark" aria-label="AffordIQ home">
          AI
        </Link>
        <div className="brand-copy">
          <div className="brand-name">AffordIQ</div>
          <div className="brand-subtitle">AI-powered purchase intelligence</div>
        </div>
      </div>

      <nav className="nav-links" aria-label="Primary navigation">
        {navigation.map(item => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="header-actions">
        <span className="session-chip">{sessionName ? sessionName : "Guest"}</span>
        <Link href="/login" className="button button-primary">
          Login
        </Link>
        <Link href="/signup" className="button button-secondary">
          Signup
        </Link>
        {sessionName ? (
          <Link href="/logout" className="button button-secondary">
            Logout
          </Link>
        ) : null}
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <div className="footer-brand">AffordIQ</div>
          <p>
            A polished purchase intelligence workspace that combines price comparison, loan prediction, affordability scoring, and manager review workflows.
          </p>
        </div>
        <div>
          <div className="footer-heading">Platform</div>
          <ul>
            <li><Link href="/search">Product Search</Link></li>
            <li><Link href="/calculator">EMI Calculator</Link></li>
            <li><Link href="/forecast">Price Forecast</Link></li>
          </ul>
        </div>
        <div>
          <div className="footer-heading">Workflow</div>
          <ul>
            <li><Link href="/affordability">Affordability</Link></li>
            <li><Link href="/dashboard">Dashboard</Link></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 AffordIQ</span>
        <span>Built for smarter purchase decisions.</span>
      </div>
    </footer>
  );
}

export function PageShell({
  eyebrow,
  title,
  description,
  children
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <main className="page-shell">
      <section className="page-hero compact-hero">
        <div className="eyebrow">{eyebrow}</div>
        <h1>{title}</h1>
        <p>{description}</p>
      </section>
      {children}
    </main>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  action
}: {
  eyebrow: string;
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="section-heading">
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h2 className="section-title">{title}</h2>
        <p className="section-description">{description}</p>
      </div>
      {action ? <div>{action}</div> : null}
    </div>
  );
}

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`card ${className}`.trim()}>{children}</div>;
}

export function Button({
  href,
  children,
  variant = "primary"
}: {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
}) {
  const className = variant === "primary" ? "button button-primary" : "button button-secondary";

  if (href) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }

  return <button className={className}>{children}</button>;
}

export function StatCard({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <div className="stat-card">
      <span className="stat-label">{label}</span>
      <strong className="stat-value">{value}</strong>
      <span className="stat-detail">{detail}</span>
    </div>
  );
}