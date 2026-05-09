"use client";

import { use } from "react";
import Link from "next/link";
import { ArrowLeft, Download, FileCheck2, Printer, ShieldCheck } from "lucide-react";
import { useQuery } from "convex/react";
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
          <button className="button button-secondary" type="button">
            <Printer aria-hidden="true" size={16} />
            Print
          </button>
          <button className="button button-primary" type="button">
            <Download aria-hidden="true" size={16} />
            Export pack
          </button>
        </div>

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
            <span className="soft-tag">Created {pack.created_at}</span>
          </div>
        </section>
      </div>
    </main>
  );
}
