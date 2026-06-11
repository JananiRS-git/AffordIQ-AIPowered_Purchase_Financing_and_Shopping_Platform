"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Card, PageShell, SectionHeader } from "@/components/chrome";

export default function DashboardPage() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [query, setQuery] = useState("");
  const [notification, setNotification] = useState("");

  useEffect(() => {
    const sessionName = window.localStorage.getItem("affordiq-session-name");
    if (!sessionName) {
      router.replace("/login");
      return;
    }

    setNotification(window.localStorage.getItem("affordiq-user-notification") ?? "");
    setReady(true);
  }, [router]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const searchTerm = query.trim();

    if (searchTerm) {
      router.push(`/search?query=${encodeURIComponent(searchTerm)}`);
      return;
    }

    router.push("/search");
  }

  if (!ready) return null;

  return (
    <PageShell
      eyebrow="Dashboard"
      title="Search first, then continue"
      description="The logged-in view now centers on a single search tool and the latest manager message."
    >
      <section className="section-block">
        <div className="page-shell two-col-grid">
          <Card>
            <SectionHeader eyebrow="Search" title="Find a product" description="Type here to jump straight into the catalog." action={<Button href="/search">Open advanced search</Button>} />
            <form className="stack" onSubmit={handleSubmit} style={{ marginTop: 16 }}>
              <label className="form-field">
                <span>Search bar</span>
                <input
                  className="input"
                  value={query}
                  onChange={event => setQuery(event.target.value)}
                  placeholder="Search TV, appliance, phone, or laptop"
                />
              </label>
              <div className="action-link-row">
                <button className="button button-primary" type="submit">Search now</button>
                <Button href="/logout" variant="secondary">Logout</Button>
              </div>
            </form>
          </Card>

          <Card>
            <SectionHeader eyebrow="Updates" title="Latest SMS" description="Manager decisions show up here for the user." />
            {notification ? <div className="search-summary">{notification}</div> : <div className="search-summary">No notification yet.</div>}
          </Card>
        </div>
      </section>
    </PageShell>
  );
}