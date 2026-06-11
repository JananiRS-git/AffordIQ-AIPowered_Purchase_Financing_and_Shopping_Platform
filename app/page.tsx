import { Button, Card } from "@/components/chrome";

export default function HomePage() {
  return (
    <main className="page-shell">
      <section className="hero compact-home">
        <div className="eyebrow">AffordIQ</div>
        <h1>Sign in fast and start from the essentials.</h1>
        <p className="hero-copy">Use the home page to log in, sign up, or sign in again without extra clutter.</p>
        <div className="hero-actions">
          <Button href="/login">Login</Button>
          <Button href="/signup" variant="secondary">Signup</Button>
        </div>
        <div className="hero-actions" style={{ marginTop: 12 }}>
          <Button href="/login" variant="secondary">Signin</Button>
        </div>
        <p className="section-description" style={{ marginTop: 16 }}>Manager access lives at /manager/login.</p>
      </section>
    </main>
  );
}