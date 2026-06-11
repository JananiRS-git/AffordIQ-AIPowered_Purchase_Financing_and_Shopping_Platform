"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Card, PageShell, SectionHeader } from "@/components/chrome";

type StoredApplication = {
  id: string;
  product: string;
  price: string;
  score: string;
  aadhaarFile: string;
  panFile: string;
  salaryFile: string;
  bankFile: string;
  status: string;
  applicantPhone: string;
  branch: string;
  scheduledDate: string;
  scheduledTime: string;
  createdAt: string;
};

function FileRow({
  label,
  fileName,
  onPick,
  onClear
}: {
  label: string;
  fileName: string;
  onPick: (value: string) => void;
  onClear: () => void;
}) {
  return (
    <div className="upload-row">
      <div className="upload-label-row">
        <span>{label}</span>
        {fileName ? <span className="upload-chip">{fileName}</span> : <span className="upload-chip upload-empty">No file selected</span>}
      </div>
      <div className="upload-controls">
        <label className="button button-secondary upload-button">
          {fileName ? "Reupload" : "Choose File"}
          <input type="file" className="hidden-file-input" onChange={event => onPick(event.target.files?.[0]?.name ?? "")} />
        </label>
        <button className="button button-secondary" type="button" onClick={onClear} disabled={!fileName}>
          Remove
        </button>
      </div>
    </div>
  );
}

export default function LoanDocumentsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const selectedProduct = searchParams.get("product") ?? "Selected Product";
  const selectedPrice = searchParams.get("price") ?? "76499";
  const score = searchParams.get("score") ?? "87";
  const [aadhaarFile, setAadhaarFile] = useState("");
  const [panFile, setPanFile] = useState("");
  const [salaryFile, setSalaryFile] = useState("");
  const [bankFile, setBankFile] = useState("");
  const [applicantPhone, setApplicantPhone] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    setApplicantPhone(window.localStorage.getItem("affordiq-applicant-phone") ?? "");
  }, []);

  function getFileName(value: string) {
    return value.split("\\").pop() ?? value;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!aadhaarFile || !panFile || !salaryFile || !bankFile) {
      setError("Upload all required files before submitting");
      return;
    }

    if (!applicantPhone.trim()) {
      setError("Enter the mobile number for SMS notification");
      return;
    }

    const storedApplication: StoredApplication = {
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      product: selectedProduct,
      price: selectedPrice,
      score,
      aadhaarFile: getFileName(aadhaarFile),
      panFile: getFileName(panFile),
      salaryFile: getFileName(salaryFile),
      bankFile: getFileName(bankFile),
      status: "Pending Review",
      applicantPhone,
      branch: "",
      scheduledDate: "",
      scheduledTime: "",
      createdAt: new Date().toISOString()
    };

    const existingQueue = JSON.parse(window.localStorage.getItem("affordiq-application-queue") ?? "[]") as StoredApplication[];
    window.localStorage.setItem("affordiq-application-queue", JSON.stringify([storedApplication, ...existingQueue]));

    window.localStorage.setItem("affordiq-latest-application", JSON.stringify(storedApplication));
    window.localStorage.setItem("affordiq-applicant-phone", applicantPhone);
    window.localStorage.setItem("affordiq-user-notification", `Application submitted for ${selectedProduct}. Waiting for manager review.`);
    router.push("/dashboard");
  }

  return (
    <PageShell eyebrow="Documents" title="Upload supporting documents" description="Upload Aadhaar, PAN, salary slip, and bank statement before submission.">
      <section className="section-block">
        <div className="page-shell">
          <Card>
            <SectionHeader eyebrow="Application" title={selectedProduct} description="Your selected product moves straight through the loan workflow." />
            <div className="summary-grid">
              <Card className="metric-card">
                <span className="stat-label">Product price</span>
                <strong className="stat-value">₹{selectedPrice}</strong>
              </Card>
              <Card className="metric-card">
                <span className="stat-label">Eligibility score</span>
                <strong className="stat-value">{score}%</strong>
              </Card>
            </div>

            <form onSubmit={handleSubmit} className="stack" style={{ marginTop: 18 }}>
              <FileRow label="Aadhaar Card" fileName={aadhaarFile} onPick={setAadhaarFile} onClear={() => setAadhaarFile("")} />
              <FileRow label="PAN Card" fileName={panFile} onPick={setPanFile} onClear={() => setPanFile("")} />
              <FileRow label="Salary Slip" fileName={salaryFile} onPick={setSalaryFile} onClear={() => setSalaryFile("")} />
              <FileRow label="Bank Statement" fileName={bankFile} onPick={setBankFile} onClear={() => setBankFile("")} />
              <label className="form-field">
                <span>Applicant Mobile Number for SMS</span>
                <input className="input" value={applicantPhone} onChange={event => setApplicantPhone(event.target.value)} placeholder="10-digit mobile number" />
              </label>

              {error ? <div className="search-summary" style={{ background: "rgba(214,69,69,0.1)", color: "var(--danger)" }}>{error}</div> : null}

              <div className="action-link-row">
                <button className="button button-primary" type="submit">Submit Application</button>
                <Link className="button button-secondary" href={`/loan/eligibility?product=${encodeURIComponent(selectedProduct)}&price=${selectedPrice}&score=${score}`}>
                  Back
                </Link>
              </div>
            </form>
          </Card>
        </div>
      </section>
    </PageShell>
  );
}