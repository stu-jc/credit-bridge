"use client";

import { use, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Download, FileCheck2, Loader2, Printer, RefreshCw, ShieldCheck } from "lucide-react";
import { useAction, useQuery } from "convex/react";
import { MatchScore } from "@/components/match-score";
import { StatusPill } from "@/components/status-pill";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";

type ApprovalPackPageProps = {
  params: Promise<{ id: string }>;
};

export default function ApprovalPackPage({ params }: ApprovalPackPageProps) {
  const { id } = use(params);
  const packId = id as Id<"approvalPacks">;

  const pack = useQuery(api.approvalPacks.get, { id: packId });
  const match = useQuery(api.matches.get, pack ? { id: pack.match_id } : "skip");
  const home = useQuery(api.subjects.get, match ? { id: match.home_subject_id } : "skip");
  const host = useQuery(api.subjects.get, match ? { id: match.host_subject_id } : "skip");

  const generatePack = useAction(api.generatePack.generate);
  const router = useRouter();
  const [regenerating, setRegenerating] = useState(false);
  const [regenError, setRegenError] = useState<string | null>(null);
  const formatDate = (timestamp: number) => new Date(timestamp).toISOString().slice(0, 10);

  const handlePrint = () => {
    if (typeof window !== "undefined") window.print();
  };

  const handleExport = () => {
    if (!pack || !home || !host || !match) return;
    const escape = (value: string) =>
      value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
    const list = (items: string[]) =>
      items.length > 0 ? `<ul>${items.map((i) => `<li>${escape(i)}</li>`).join("")}</ul>` : "<p><em>None</em></p>";
    const tableRows = pack.comparison_table
      .map(
        (row) =>
          `<tr><td><strong>${escape(row.area)}</strong></td><td>${escape(row.home)}</td><td>${escape(row.host)}</td><td>${escape(row.note)}</td></tr>`
      )
      .join("");
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>Approval pack — ${escape(home.code)} to ${escape(host.code)}</title>
<style>
  body { font-family: ui-sans-serif, system-ui, sans-serif; max-width: 820px; margin: 40px auto; padding: 0 24px; color: #1a1a1a; }
  h1 { margin-bottom: 4px; } h2 { margin-top: 28px; }
  table { width: 100%; border-collapse: collapse; margin-top: 12px; }
  td, th { border: 1px solid #d4d4d4; padding: 8px 10px; vertical-align: top; text-align: left; }
  ul { padding-left: 20px; }
  .meta { color: #555; font-size: 0.9rem; }
</style>
</head>
<body>
<h1>${escape(home.title)} → ${escape(host.title)}</h1>
<p class="meta">${escape(home.university)} ${escape(home.code)} → ${escape(host.university)} ${escape(host.code)} · score ${Math.round(match.score)} · ${escape(match.recommendation)}</p>
<h2>Comparison</h2>
<table><thead><tr><th>Area</th><th>${escape(home.university)}</th><th>${escape(host.university)}</th><th>Note</th></tr></thead><tbody>${tableRows}</tbody></table>
<h2>Learning outcome alignment</h2>${list(pack.learning_outcome_alignment)}
<h2>Assessment comparison</h2><p>${escape(pack.assessment_comparison)}</p>
<h2>Credit and workload</h2><p>${escape(pack.credit_workload_comparison)}</p>
<h2>Prerequisite notes</h2><p>${escape(pack.prerequisite_notes)}</p>
<h2>Risk flags</h2>${list(pack.risk_flags)}
<h2>Missing information</h2>${list(pack.missing_information)}
<h2>Justification</h2><p>${escape(pack.justification_paragraph)}</p>
<p class="meta">Generated ${escape(formatDate(pack.created_at))}</p>
</body>
</html>`;
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `approval-pack-${home.code}-to-${host.code}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleRegenerate = async () => {
    if (!pack || regenerating) return;
    setRegenerating(true);
    setRegenError(null);
    try {
      const { packId: newPackId } = await generatePack({ matchId: pack.match_id });
      router.push(`/approval-pack/${newPackId}`);
    } catch (err) {
      setRegenError(err instanceof Error ? err.message : "Pack regeneration failed.");
      setRegenerating(false);
    }
  };

  if (
    pack === undefined ||
    match === undefined ||
    home === undefined ||
    host === undefined
  ) {
    return (
      <main className="page">
        <div className="page-narrow stack-lg">
          <p className="muted">Loading…</p>
        </div>
      </main>
    );
  }

  if (pack === null || match === null || home === null || host === null) {
    return (
      <main className="page">
        <div className="page-narrow stack-lg">
          <p className="muted">Approval pack not found.</p>
        </div>
      </main>
    );
  }

  const priorApprovalCount = match.prior_approval_count ?? 0;
  const previouslyApproved = match.status === "approved" || priorApprovalCount > 0;
  const evidence = match.evidence ?? [];
  const approvedAt = match.approved_at ? new Date(match.approved_at).toISOString().slice(0, 10) : null;

  return (
    <main className="page">
      <div className="page-narrow stack-lg">
        <div className="button-row">
          <Link className="button button-secondary" href={`/matches/${match._id}`}>
            <ArrowLeft aria-hidden="true" size={16} />
            Back to match detail
          </Link>
          <button className="button button-secondary" type="button" onClick={handlePrint}>
            <Printer aria-hidden="true" size={16} />
            Print
          </button>
          <button
            className="button button-secondary"
            type="button"
            onClick={handleRegenerate}
            disabled={regenerating}
          >
            {regenerating ? (
              <Loader2 aria-hidden="true" size={16} className="spin" />
            ) : (
              <RefreshCw aria-hidden="true" size={16} />
            )}
            {regenerating ? "Regenerating…" : "Regenerate"}
          </button>
          <button className="button button-primary" type="button" onClick={handleExport}>
            <Download aria-hidden="true" size={16} />
            Export pack
          </button>
        </div>
        {regenError && (
          <p className="muted" role="alert">
            Regenerate error: {regenError}
          </p>
        )}

        <section className="pack-grid">
          <aside className="panel stack">
            <p className="eyebrow">Approval-ready summary</p>
            <h1>{home.title} credit approval pack</h1>
            <MatchScore score={match.score} />
            <div className="tag-row">
              <StatusPill recommendation={match.recommendation} />
              <StatusPill status={match.status} />
            </div>
            <p className="muted">
              Generated from structured subject fields and match reasoning. Final approval remains with the academic
              reviewer.
            </p>
          </aside>

          <section className="panel stack">
            <div>
              <p className="eyebrow">Selected subjects</p>
              <h2>
                {home.university} {home.code} to {host.university} {host.code}
              </h2>
            </div>
            <div className="comparison-row header">
              <div>Area</div>
              <div>{home.university}</div>
              <div>{host.university}</div>
              <div>Academic note</div>
            </div>
            {pack.comparison_table.map((row) => (
              <div className="comparison-row" key={row.area}>
                <div>
                  <strong>{row.area}</strong>
                </div>
                <div>{row.home}</div>
                <div>{row.host}</div>
                <div>{row.note}</div>
              </div>
            ))}
          </section>
        </section>

        {previouslyApproved && (
          <section className="panel stack">
            <div>
              <p className="eyebrow">Prior approval evidence</p>
              <h2>Supported by prior institutional review</h2>
            </div>
            <p className="muted">
              This recommendation is supported by prior institutional review. The previous decision, reviewer notes,
              and subject comparison evidence are included to support faster academic assessment.
            </p>
            <div className="tag-row">
              <span className="pill pill-green">
                <ShieldCheck aria-hidden="true" size={14} />
                Previously approved
              </span>
              {priorApprovalCount > 0 && (
                <span className="soft-tag">{priorApprovalCount} prior approvals</span>
              )}
              {match.approved_by && <span className="soft-tag">Approved by {match.approved_by}</span>}
              {approvedAt && <span className="soft-tag">Approved {approvedAt}</span>}
            </div>
            {match.reviewer_notes && (
              <p className="muted">
                <strong>Reviewer notes:</strong> {match.reviewer_notes}
              </p>
            )}
            <ul className="check-list">
              {evidence.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        )}

        <section className="dashboard-grid">
          <div className="panel stack">
            <p className="eyebrow">Learning outcome alignment</p>
            <ul className="check-list">
              {pack.learning_outcome_alignment.map((alignment) => (
                <li key={alignment}>
                  <FileCheck2 aria-hidden="true" size={16} /> {alignment}
                </li>
              ))}
            </ul>
          </div>
          <div className="panel stack">
            <p className="eyebrow">Risk flags</p>
            <ul className="risk-list">
              {pack.risk_flags.map((risk) => (
                <li key={risk}>{risk}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="dashboard-grid">
          <div className="panel stack">
            <p className="eyebrow">Assessment and workload</p>
            <h2>Comparable applied evaluation</h2>
            <p className="muted">{pack.assessment_comparison}</p>
            <p className="muted">{pack.credit_workload_comparison}</p>
            <p className="muted">{pack.prerequisite_notes}</p>
          </div>
          <div className="panel stack">
            <p className="eyebrow">Missing information checklist</p>
            <ul className="check-list">
              {pack.missing_information.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="panel stack">
          <p className="eyebrow">Suggested justification paragraph</p>
          <div className="justification">{pack.justification_paragraph}</div>
          <div className="tag-row">
            <span className="pill pill-green">
              <ShieldCheck aria-hidden="true" size={14} /> Source-grounded
            </span>
            <span className="soft-tag">Created {formatDate(pack.created_at)}</span>
          </div>
        </section>
      </div>
    </main>
  );
}
