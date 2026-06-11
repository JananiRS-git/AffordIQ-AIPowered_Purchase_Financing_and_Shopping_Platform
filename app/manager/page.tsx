"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Card, PageShell, SectionHeader } from "@/components/chrome";

type StoredApplication = {
  id: string;
  product: string;
  price: string;
  score: string;
  status: string;
  applicantPhone: string;
  branch: string;
  scheduledDate: string;
  scheduledTime: string;
  createdAt: string;
};

const defaultBranch = "Downtown Branch";
const defaultScheduledDate = "2026-06-18";
const defaultScheduledTime = "10:30";

function normalizeApplication(application: Partial<StoredApplication>, index: number): StoredApplication {
  return {
    id: application.id ?? `${application.createdAt ?? Date.now().toString()}-${application.product ?? "application"}-${index}`,
    product: application.product ?? "Selected Product",
    price: application.price ?? "76499",
    score: application.score ?? "87",
    status: application.status ?? "Pending Review",
    applicantPhone: application.applicantPhone ?? "",
    branch: application.branch ?? defaultBranch,
    scheduledDate: application.scheduledDate ?? defaultScheduledDate,
    scheduledTime: application.scheduledTime ?? defaultScheduledTime,
    createdAt: application.createdAt ?? new Date().toISOString()
  };
}

function sortBySchedule(applications: StoredApplication[]) {
  return [...applications].sort((left, right) => {
    const leftStamp = `${left.scheduledDate || "9999-12-31"}T${left.scheduledTime || "23:59"}`;
    const rightStamp = `${right.scheduledDate || "9999-12-31"}T${right.scheduledTime || "23:59"}`;
    return leftStamp.localeCompare(rightStamp);
  });
}

export default function ManagerPage() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [queueApplications, setQueueApplications] = useState<StoredApplication[]>([]);
  const [selectedApplicationId, setSelectedApplicationId] = useState("");
  const [decision, setDecision] = useState<"Approved" | "Rejected">("Approved");
  const [branch, setBranch] = useState(defaultBranch);
  const [scheduledDate, setScheduledDate] = useState(defaultScheduledDate);
  const [scheduledTime, setScheduledTime] = useState(defaultScheduledTime);
  const [lastSms, setLastSms] = useState("");

  useEffect(() => {
    const role = window.localStorage.getItem("affordiq-session-role");
    if (role !== "manager") {
      router.replace("/manager/login");
      return;
    }

    const storedQueue = JSON.parse(window.localStorage.getItem("affordiq-application-queue") ?? "[]") as Partial<StoredApplication>[];
    const storedApplication = window.localStorage.getItem("affordiq-latest-application");
    const mergedQueue = storedQueue.length
      ? storedQueue.map((application, index) => normalizeApplication(application, index))
      : storedApplication
        ? [normalizeApplication(JSON.parse(storedApplication) as Partial<StoredApplication>, 0)]
        : [];
    const sortedQueue = sortBySchedule(mergedQueue);

    setQueueApplications(sortedQueue);
    setSelectedApplicationId(sortedQueue[0]?.id ?? "");
    window.localStorage.setItem("affordiq-application-queue", JSON.stringify(sortedQueue));

    setReady(true);
  }, [router]);

  useEffect(() => {
    if (!selectedApplication) return;

    setDecision(selectedApplication.status === "Rejected" ? "Rejected" : "Approved");
    setBranch(selectedApplication.branch || defaultBranch);
    setScheduledDate(selectedApplication.scheduledDate || defaultScheduledDate);
    setScheduledTime(selectedApplication.scheduledTime || defaultScheduledTime);
  }, [selectedApplicationId, queueApplications]);

  const selectedApplication = queueApplications.find(application => application.id === selectedApplicationId) ?? queueApplications[0] ?? null;
  const totalApplications = queueApplications.length;
  const approvedLoans = queueApplications.filter(row => row.status === "Approved").length;
  const rejectedLoans = queueApplications.filter(row => row.status === "Rejected").length;
  const pendingApplications = queueApplications.filter(row => row.status === "Pending Review" || row.status === "Pending" || row.status === "Needs Info").length;
  const today = new Date().toISOString().slice(0, 10);
  const todaysVerifications = queueApplications.filter(row => row.scheduledDate === today).length;

  function updateDecision(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedApplication) return;

    const updatedApplication: StoredApplication = {
      ...selectedApplication,
      status: decision,
      branch,
      scheduledDate,
      scheduledTime
    };
    const smsMessage = `SMS to ${updatedApplication.applicantPhone}: Your AffordIQ application for ${updatedApplication.product} has been ${decision.toLowerCase()}. Branch: ${branch}. Date: ${scheduledDate}. Time: ${scheduledTime}.`;

    const updatedQueue = sortBySchedule(
      queueApplications.map(application => (application.id === updatedApplication.id ? updatedApplication : application))
    );

    window.localStorage.setItem("affordiq-latest-application", JSON.stringify(updatedApplication));
    window.localStorage.setItem("affordiq-application-queue", JSON.stringify(updatedQueue));
    window.localStorage.setItem("affordiq-user-notification", smsMessage);
    window.localStorage.setItem("affordiq-sms-log", smsMessage);
    setQueueApplications(updatedQueue);
    setSelectedApplicationId(updatedApplication.id);
    setLastSms(smsMessage);
  }

  if (!ready) return null;

  return (
    <PageShell
      eyebrow="Manager Portal"
      title="Review applications and make a decision."
      description="This hidden manager screen keeps the user app clean while still allowing accept and reject actions with a branch schedule."
    >
      <section className="section-block">
        <div className="page-shell dashboard-grid">
          <Card>
            <SectionHeader eyebrow="Overview" title="Dashboard metrics" description="At-a-glance counts for the manager workflow." />
            <div className="summary-grid">
              <Card className="metric-card"><span className="stat-label">Total Applications</span><strong className="stat-value">{totalApplications}</strong></Card>
              <Card className="metric-card"><span className="stat-label">Pending Applications</span><strong className="stat-value">{pendingApplications}</strong></Card>
              <Card className="metric-card"><span className="stat-label">Approved Loans</span><strong className="stat-value">{approvedLoans}</strong></Card>
              <Card className="metric-card"><span className="stat-label">Rejected Loans</span><strong className="stat-value">{rejectedLoans}</strong></Card>
              <Card className="metric-card"><span className="stat-label">Today's Verifications</span><strong className="stat-value">{todaysVerifications}</strong></Card>
            </div>
          </Card>

          <Card>
            <SectionHeader
              eyebrow="Decision"
              title="Latest application"
              description="Choose a decision, branch, and schedule so the SMS sent to the user includes the next step."
              action={<Button href="/logout" variant="secondary">Logout</Button>}
            />

            {selectedApplication ? (
              <div className="summary-grid">
                <Card className="metric-card">
                  <span className="stat-label">Product</span>
                  <strong className="stat-value">{selectedApplication.product}</strong>
                </Card>
                <Card className="metric-card">
                  <span className="stat-label">Phone</span>
                  <strong className="stat-value">{selectedApplication.applicantPhone}</strong>
                </Card>
                <Card className="metric-card">
                  <span className="stat-label">Status</span>
                  <strong className="stat-value">{selectedApplication.status}</strong>
                </Card>
              </div>
            ) : (
              <div className="search-summary">No submitted application was found.</div>
            )}

            {queueApplications.length ? (
              <label className="form-field" style={{ marginTop: 18 }}>
                <span>Active queue item</span>
                <select className="select" value={selectedApplicationId} onChange={event => setSelectedApplicationId(event.target.value)}>
                  {queueApplications.map(application => (
                    <option key={application.id} value={application.id}>
                      {application.product} - {application.scheduledDate || "unscheduled"} {application.scheduledTime || ""}
                    </option>
                  ))}
                </select>
              </label>
            ) : null}

            <form className="stack" onSubmit={updateDecision} style={{ marginTop: 18 }}>
              <div className="form-grid">
                <label className="form-field">
                  <span>Decision</span>
                  <select className="select" value={decision} onChange={event => setDecision(event.target.value as "Approved" | "Rejected")}>
                    <option value="Approved">Approved</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </label>
                <label className="form-field">
                  <span>Branch</span>
                  <select className="select" value={branch} onChange={event => setBranch(event.target.value)}>
                    <option>Downtown Branch</option>
                    <option>City Center Branch</option>
                    <option>North Hub Branch</option>
                  </select>
                </label>
                <label className="form-field">
                  <span>Scheduled date</span>
                  <input className="input" type="date" value={scheduledDate} onChange={event => setScheduledDate(event.target.value)} />
                </label>
                <label className="form-field">
                  <span>Scheduled time</span>
                  <input className="input" type="time" value={scheduledTime} onChange={event => setScheduledTime(event.target.value)} />
                </label>
              </div>

              <div className="action-link-row">
                <button className="button button-primary" type="submit" disabled={!selectedApplication}>
                  Send SMS update
                </button>
              </div>
            </form>

            {lastSms ? <div className="search-summary" style={{ marginTop: 16 }}>{lastSms}</div> : null}
          </Card>

          <Card>
            <SectionHeader eyebrow="Queue" title="Scheduled applications" description="The real queue is loaded from submitted applications and sorted by appointment date and time." />
            <div className="table-card">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Application</th>
                    <th>Product</th>
                    <th>Scheduled Date</th>
                    <th>Scheduled Time</th>
                    <th>Branch</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {queueApplications.length ? queueApplications.map(row => (
                    <tr key={row.id}>
                        <td><strong>{row.id ? row.id.slice(0, 8) : row.product.slice(0, 8)}</strong></td>
                      <td>{row.product}</td>
                      <td>{row.scheduledDate || defaultScheduledDate}</td>
                      <td>{row.scheduledTime || defaultScheduledTime}</td>
                      <td>{row.branch || defaultBranch}</td>
                      <td>
                        <span className={
                          row.status === "Approved"
                            ? "badge badge-success"
                            : row.status === "Rejected"
                              ? "badge badge-danger"
                              : "badge badge-warning"
                        }>
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  )) : (
                    <tr>
                      <td colSpan={6}>
                        <div className="search-summary">No queued applications yet. Submit a loan application to populate the schedule.</div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </Card>

          <Card>
            <SectionHeader eyebrow="Workflow" title="Manager functions" description="Review, verify, schedule, and notify from this portal." />
            <div className="timeline-list">
              <div className="timeline-item"><strong>View all applications</strong><div className="metric-detail">Search and filter the review queue.</div></div>
              <div className="timeline-item"><strong>View applicant details</strong><div className="metric-detail">Inspect identity, income, loans, and product information.</div></div>
              <div className="timeline-item"><strong>Document verification</strong><div className="metric-detail">Download, preview, verify, or mark invalid.</div></div>
              <div className="timeline-item"><strong>Request extra documents</strong><div className="metric-detail">Send follow-up messages when uploads are incomplete.</div></div>
            </div>
          </Card>
        </div>
      </section>
    </PageShell>
  );
}