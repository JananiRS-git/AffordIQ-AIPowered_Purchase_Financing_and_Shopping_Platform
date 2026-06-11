"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, PageShell } from "@/components/chrome";

export default function SignupPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!/^\d{10}$/.test(mobile.replace(/\D/g, ""))) {
      setError("Enter a valid 10-digit mobile number");
      return;
    }

    if (password !== confirmPassword) {
      setError("Password and Confirm Password must match");
      return;
    }

    const existingUser = window.localStorage.getItem("affordiq-registered-user");
    if (existingUser) {
      const parsed = JSON.parse(existingUser) as { email?: string };
      if (parsed.email === email) {
        setError("Email already exists");
        return;
      }
    }

    window.localStorage.setItem(
      "affordiq-registered-user",
      JSON.stringify({ fullName, email, mobile, password })
    );
    router.push("/login");
  }

  return (
    <PageShell
      eyebrow="Signup"
      title="Create a normal user account"
      description="Signup is visible only to users. Manager access stays hidden behind a dedicated URL."
    >
      <section className="section-block">
        <div className="page-shell two-col-grid">
          <Card>
            <h3 className="module-title">Create account</h3>
            <form className="auth-form" onSubmit={handleSubmit}>
              <label className="form-field"><span>Full Name</span><input className="input" value={fullName} onChange={event => setFullName(event.target.value)} /></label>
              <label className="form-field"><span>Email</span><input className="input" value={email} onChange={event => setEmail(event.target.value)} /></label>
              <label className="form-field"><span>Mobile Number</span><input className="input" value={mobile} onChange={event => setMobile(event.target.value)} /></label>
              <label className="form-field"><span>Password</span><input className="input" type="password" value={password} onChange={event => setPassword(event.target.value)} /></label>
              <label className="form-field"><span>Confirm Password</span><input className="input" type="password" value={confirmPassword} onChange={event => setConfirmPassword(event.target.value)} /></label>
              {error ? <div className="search-summary" style={{ background: "rgba(214,69,69,0.1)", color: "var(--danger)" }}>{error}</div> : null}
              <button className="button button-primary" type="submit">Create account</button>
            </form>
          </Card>

          <Card>
            <h3 className="module-title">After signup</h3>
            <p className="section-description">You’ll be redirected to the login page so the flow matches the project requirements.</p>
          </Card>
        </div>
      </section>
    </PageShell>
  );
}