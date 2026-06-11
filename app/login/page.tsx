"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Card, PageShell } from "@/components/chrome";

type RegisteredUser = {
  fullName: string;
  email: string;
  mobile: string;
  password: string;
};

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("demo@affordiq.com");
  const [password, setPassword] = useState("Demo@1234");
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const registered = window.localStorage.getItem("affordiq-registered-user");

    if (registered) {
      const user = JSON.parse(registered) as RegisteredUser;
      if (user.email !== email) {
        setError("User Not Found");
        return;
      }
      if (user.password !== password) {
        setError("Invalid Password");
        return;
      }

      window.localStorage.setItem("affordiq-session-name", user.fullName);
      window.localStorage.setItem("affordiq-session-role", "user");
      router.push("/dashboard");
      return;
    }

    if (email !== "demo@affordiq.com") {
      setError("User Not Found");
      return;
    }

    if (password !== "Demo@1234") {
      setError("Invalid Password");
      return;
    }

    window.localStorage.setItem("affordiq-session-name", "Demo User");
    window.localStorage.setItem("affordiq-session-role", "user");
    router.push("/dashboard");
  }

  return (
    <PageShell
      eyebrow="Login"
      title="Sign in to AffordIQ"
      description="Normal users can log in here. Manager access uses /manager/login."
    >
      <section className="section-block">
        <div className="page-shell two-col-grid">
          <Card>
            <h3 className="module-title">Welcome back</h3>
            <p className="section-description">Use your registered email and password to continue into your dashboard.</p>
            <form className="auth-form" onSubmit={handleSubmit}>
              <label className="form-field">
                <span>Email</span>
                <input className="input" value={email} onChange={event => setEmail(event.target.value)} placeholder="you@example.com" />
              </label>
              <label className="form-field">
                <span>Password</span>
                <input className="input" type="password" value={password} onChange={event => setPassword(event.target.value)} placeholder="••••••••" />
              </label>
              {error ? <div className="search-summary" style={{ background: "rgba(214,69,69,0.1)", color: "var(--danger)" }}>{error}</div> : null}
              <button className="button button-primary" type="submit">Login</button>
            </form>
          </Card>

          <Card>
            <h3 className="module-title">Demo account</h3>
            <p className="section-description">If you have not signed up yet, use the seeded demo credentials below.</p>
            <div className="timeline-list">
              <div className="timeline-item"><strong>Email</strong><div className="metric-detail">demo@affordiq.com</div></div>
              <div className="timeline-item"><strong>Password</strong><div className="metric-detail">Demo@1234</div></div>
            </div>
            <div style={{ marginTop: 18 }}>
              <h3 className="module-title">Manager portal</h3>
              <p className="section-description">Use the hidden manager route to review applications, verify documents, schedule meetings, and send SMS updates.</p>
              <div className="action-link-row">
                <a className="button button-secondary" href="/manager/login">Open /manager/login</a>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </PageShell>
  );
}