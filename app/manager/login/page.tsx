"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, PageShell } from "@/components/chrome";

export default function ManagerLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("manager@affordiq.com");
  const [password, setPassword] = useState("Manager@1234");
  const [error, setError] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (email !== "manager@affordiq.com" || password !== "Manager@1234") {
      setError("Invalid manager credentials");
      return;
    }

    window.localStorage.setItem("affordiq-session-name", "Bank Manager");
    window.localStorage.setItem("affordiq-session-role", "manager");
    router.push("/manager");
  }

  return (
    <PageShell
      eyebrow="Manager Access"
      title="Hidden manager login"
      description="This route is the bank-manager entry point for reviewing applications, verifying documents, scheduling meetings, and sending notifications."
    >
      <section className="section-block">
        <div className="page-shell two-col-grid">
          <Card>
            <h3 className="module-title">Manager sign in</h3>
            <form className="auth-form" onSubmit={handleSubmit}>
              <label className="form-field"><span>Email</span><input className="input" value={email} onChange={event => setEmail(event.target.value)} /></label>
              <label className="form-field"><span>Password</span><input className="input" type="password" value={password} onChange={event => setPassword(event.target.value)} /></label>
              {error ? <div className="search-summary" style={{ background: "rgba(214,69,69,0.1)", color: "var(--danger)" }}>{error}</div> : null}
              <button className="button button-primary" type="submit">Enter manager portal</button>
            </form>
          </Card>

          <Card>
            <h3 className="module-title">Demo credentials</h3>
            <div className="timeline-list">
              <div className="timeline-item"><strong>Email</strong><div className="metric-detail">manager@affordiq.com</div></div>
              <div className="timeline-item"><strong>Password</strong><div className="metric-detail">Manager@1234</div></div>
            </div>
            <div style={{ marginTop: 18 }}>
              <h3 className="module-title">Manager functions</h3>
              <div className="timeline-list">
                <div className="timeline-item"><strong>Review applications</strong><div className="metric-detail">See pending, approved, rejected, and needs-info cases.</div></div>
                <div className="timeline-item"><strong>Schedule verification</strong><div className="metric-detail">Set date, time, and branch before sending SMS.</div></div>
                <div className="timeline-item"><strong>Approve or reject</strong><div className="metric-detail">Update user status and notify them immediately.</div></div>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </PageShell>
  );
}