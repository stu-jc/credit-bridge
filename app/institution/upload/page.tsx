"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertTriangle, ArrowLeft, CheckCircle2, FileText, FileUp, Loader2 } from "lucide-react";
import { useAction, useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";

const sampleOutline = `Subject: Pattern Recognition and Deep Learning
University: NTU Singapore
Code: CZ4042
Level: Year 4 undergraduate
Credit points: 4
Faculty: College of Computing and Data Science
Description: Studies statistical pattern recognition, supervised classifiers, deep neural networks, and practical model evaluation.
Learning outcomes:
- Implement supervised pattern recognition systems
- Train and evaluate deep neural network models
- Compare classifiers using appropriate metrics
- Apply feature extraction and representation learning
Topics: Bayesian classifiers, support vector machines, feature extraction, deep learning, neural networks, model evaluation
Prerequisites: Data structures; Probability and statistics; Linear algebra
Assessment: labs 30%, project 30%, final exam 40%`;

type ExtractResult =
  | { status: "valid"; subjectId: Id<"subjects"> }
  | { status: "invalid"; reason: string }
  | { status: "failed"; reason: string };

export default function UploadPage() {
  const createMetadata = useMutation(api.uploads.createMetadata);
  const extract = useAction(api.extractSubject.extract);

  const [outlineText, setOutlineText] = useState(sampleOutline);
  const [phase, setPhase] = useState<"idle" | "saving" | "extracting" | "done">("idle");
  const [error, setError] = useState<string | null>(null);
  const [uploadId, setUploadId] = useState<Id<"uploadedFiles"> | null>(null);
  const [result, setResult] = useState<ExtractResult | null>(null);

  const upload = useQuery(api.uploads.get, uploadId ? { id: uploadId } : "skip");
  const subjectId = result?.status === "valid" ? result.subjectId : null;
  const subject = useQuery(api.subjects.get, subjectId ? { id: subjectId } : "skip");

  const handleSubmit = async () => {
    if (!outlineText.trim()) {
      setError("Paste outline text before submitting.");
      return;
    }

    setError(null);
    setResult(null);
    setPhase("saving");

    let createdUploadId: Id<"uploadedFiles">;
    try {
      createdUploadId = await createMetadata({
        filename: `outline-${Date.now()}.txt`,
        content_type: "text/plain",
        raw_text: outlineText
      });
      setUploadId(createdUploadId);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save upload.");
      setPhase("idle");
      return;
    }

    setPhase("extracting");
    try {
      const extractResult = await extract({ uploadId: createdUploadId, rawText: outlineText });
      setResult(extractResult);
      setPhase("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Extraction failed.");
      setPhase("done");
    }
  };

  const isWorking = phase === "saving" || phase === "extracting";
  const buttonLabel =
    phase === "saving"
      ? "Saving outline…"
      : phase === "extracting"
        ? "Calling extraction model…"
        : "Extract structured fields";

  return (
    <main className="page">
      <div className="page-narrow upload-grid">
        <aside className="panel stack">
          <Link className="button button-secondary" href="/institution">
            <ArrowLeft aria-hidden="true" size={16} />
            Back to dashboard
          </Link>
          <div>
            <p className="eyebrow">Institution upload</p>
            <h1>Extract a structured subject record from messy outline text.</h1>
            <p className="muted">
              Paste an outline and CreditBridge calls GPT to produce a structured subject record. Invalid uploads
              return a controlled state with a reason instead of crashing the flow.
            </p>
          </div>
        </aside>

        <section className="stack-lg">
          <div className="panel stack">
            <div>
              <p className="eyebrow">Upload or paste</p>
              <h2>Subject outline ingestion</h2>
            </div>
            <div className="field-row">
              <button className="button button-secondary" type="button" disabled>
                <FileUp aria-hidden="true" size={17} />
                Choose outline file
              </button>
              <span className="muted">PDF, DOCX, TXT, or CSV fallback</span>
            </div>
            <div className="field">
              <label htmlFor="outlineText">Paste outline text</label>
              <textarea
                id="outlineText"
                value={outlineText}
                onChange={(e) => setOutlineText(e.target.value)}
                disabled={isWorking}
              />
            </div>
            <button
              className="button button-primary"
              type="button"
              onClick={handleSubmit}
              disabled={isWorking}
            >
              {isWorking ? (
                <Loader2 aria-hidden="true" size={17} className="spin" />
              ) : (
                <FileText aria-hidden="true" size={17} />
              )}
              {buttonLabel}
            </button>
            {error && <p className="pill pill-red">{error}</p>}
          </div>

          {phase === "extracting" && (
            <div className="panel stack">
              <p className="eyebrow">Extracting</p>
              <div className="subject-row">
                <div>
                  <h3>Calling GPT to extract structured fields…</h3>
                  <p className="subject-meta">
                    Upload stored in Convex (id: {uploadId}). Awaiting model response.
                  </p>
                </div>
                <Loader2 aria-hidden="true" className="spin" />
              </div>
            </div>
          )}

          {result?.status === "valid" && subject && (
            <div className="panel stack">
              <p className="eyebrow">Valid outline result</p>
              <div className="subject-row">
                <div>
                  <h3>{subject.title}</h3>
                  <p className="subject-meta">
                    {subject.university} · {subject.code} · {subject.level ?? "level not stated"} ·{" "}
                    {subject.credit_points ?? "credit points missing"} credit points
                  </p>
                  <div className="tag-row">
                    <span className="pill pill-green">valid outline</span>
                    <span className="soft-tag">{subject.learning_outcomes.length} learning outcomes</span>
                    <span className="soft-tag">{subject.topics.length} topics</span>
                    <span className="soft-tag">{subject.assessments.length} assessments</span>
                    {subject.missing_fields.length > 0 && (
                      <span className="pill pill-amber">{subject.missing_fields.length} missing fields</span>
                    )}
                  </div>
                  {subject.missing_fields.length > 0 && (
                    <p className="muted">Missing: {subject.missing_fields.join(", ")}</p>
                  )}
                  {subject.extraction_warnings.length > 0 && (
                    <p className="muted">Warnings: {subject.extraction_warnings.join("; ")}</p>
                  )}
                </div>
                <CheckCircle2 aria-hidden="true" color="var(--green-700)" />
              </div>
              <div className="button-row">
                <Link className="button button-secondary" href="/institution">
                  Back to subject database
                </Link>
              </div>
            </div>
          )}

          {result?.status === "invalid" && (
            <div className="panel stack">
              <p className="eyebrow">Controlled bad-upload state</p>
              <div className="subject-row">
                <div>
                  <h3>{upload?.filename ?? "Uploaded outline"}</h3>
                  <p className="subject-meta">
                    valid_outline: false · reason: {result.reason}
                  </p>
                  <div className="tag-row">
                    <span className="pill pill-red">invalid outline</span>
                    <span className="pill pill-amber">not saved as subject</span>
                  </div>
                </div>
                <AlertTriangle aria-hidden="true" color="var(--amber)" />
              </div>
            </div>
          )}

          {result?.status === "failed" && (
            <div className="panel stack">
              <p className="eyebrow">Extraction failed</p>
              <div className="subject-row">
                <div>
                  <h3>Could not call extraction model</h3>
                  <p className="subject-meta">{result.reason}</p>
                  <div className="tag-row">
                    <span className="pill pill-red">failed</span>
                    <span className="soft-tag">retry from the form above</span>
                  </div>
                </div>
                <AlertTriangle aria-hidden="true" color="var(--amber)" />
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
