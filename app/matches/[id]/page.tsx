"use client";

import { use, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, BadgeCheck, ClipboardCheck, Landmark, Loader2, MessageSquareText, ShieldAlert } from "lucide-react";
import { useAction, useMutation, useQuery } from "convex/react";
import { MatchScore } from "@/components/match-score";
import { StatusPill } from "@/components/status-pill";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";

type MatchPageProps = {
  params: Promise<{ id: string }>;
};

export default function MatchDetailPage({ params }: MatchPageProps) {
  const { id } = use(params);
  const matchId = id as Id<"matches">;

  const match = useQuery(api.matches.get, { id: matchId });
  const homeId = match?.home_subject_id;
  const hostId = match?.host_subject_id;
  const home = useQuery(api.subjects.get, homeId ? { id: homeId } : "skip");
  const host = useQuery(api.subjects.get, hostId ? { id: hostId } : "skip");
  const pack = useQuery(api.approvalPacks.getByMatch, { match_id: matchId });

  const updateReviewStatus = useMutation(api.matches.updateReviewStatus);
  const generatePack = useAction(api.generatePack.generate);
  const router = useRouter();
  const [pendingStatus, setPendingStatus] = useState<string | null>(null);
  const [generatingPack, setGeneratingPack] = useState(false);
  const [packError, setPackError] = useState<string | null>(null);

  if (
    match === undefined ||
    home === undefined ||
    host === undefined ||
    pack === undefined
  ) {
    return (
      <main className="page">
        <div className="page-narrow stack-lg">
          <p className="muted">Loading…</p>
        </div>
      </main>
    );
  }

  if (match === null || home === null || host === null) {
    return (
      <main className="page">
        <div className="page-narrow stack-lg">
          <p className="muted">Match not found.</p>
        </div>
      </main>
    );
  }

  const handleGeneratePack = async () => {
    if (generatingPack) return;
    setGeneratingPack(true);
    setPackError(null);
    try {
      const { packId } = await generatePack({ matchId });
      router.push(`/approval-pack/${packId}`);
    } catch (err) {
      setPackError(err instanceof Error ? err.message : "Pack generation failed.");
      setGeneratingPack(false);
    }
  };

  const handleReview = async (status: "approved" | "rejected" | "needs_review") => {
    setPendingStatus(status);
    try {
      await updateReviewStatus({
        id: matchId,
        status,
        reviewer_notes: match.reviewer_notes ?? "",
        approved_by: status === "approved" ? "Academic reviewer" : undefined
      });
    } finally {
      setPendingStatus(null);
    }
  };

  const factors = [
    ["Learning outcomes", match.learning_outcome_similarity],
    ["Topics", match.topic_similarity],
    ["Assessment", match.assessment_similarity],
    ["Level fit", match.level_prerequisite_fit],
    ["Credit fit", match.credit_workload_compatibility]
  ] as const;

  const priorApprovalCount = match.prior_approval_count ?? 0;
  const previouslyApproved = match.status === "approved" || priorApprovalCount > 0;
  const evidence = match.evidence ?? [];
  const approvedAt = match.approved_at ? new Date(match.approved_at).toISOString().slice(0, 10) : null;

  return (
    <main className="page">
      <div className="page-narrow stack-lg">
        <div className="button-row">
          <Link className="button button-secondary" href="/student/search">
            <ArrowLeft aria-hidden="true" size={16} />
            Back to results
          </Link>
          {pack ? (
            <Link className="button button-primary" href={`/approval-pack/${pack._id}`}>
              <ClipboardCheck aria-hidden="true" size={16} />
              View approval pack
            </Link>
          ) : (
            <button
              className="button button-primary"
              type="button"
              onClick={handleGeneratePack}
              disabled={generatingPack}
            >
              {generatingPack ? (
                <Loader2 aria-hidden="true" size={16} className="spin" />
              ) : (
                <ClipboardCheck aria-hidden="true" size={16} />
              )}
              {generatingPack ? "Generating approval pack…" : "Generate approval pack"}
            </button>
          )}
        </div>
        {packError && (
          <p className="muted" role="alert">
            Pack generation error: {packError}
          </p>
        )}

        <section className="detail-grid">
          <aside className="panel stack">
            <p className="eyebrow">Match detail</p>
            <h1>
              {home.code} to {host.code}
            </h1>
            <MatchScore score={match.score} />
            <div className="tag-row">
              <StatusPill recommendation={match.recommendation} />
              <StatusPill status={match.status} />
            </div>
            <p className="muted">{match.explanation}</p>
          </aside>

          <section className="stack">
            <div className="panel">
              <p className="eyebrow">Side-by-side comparison</p>
              <div className="comparison-row header">
                <div>Field</div>
                <div>Home subject</div>
                <div>Host subject</div>
                <div>Review note</div>
              </div>
              {[
                ["Subject", `${home.code} · ${home.title}`, `${host.code} · ${host.title}`, "Core technical area aligned"],
                [
                  "Credit / workload",
                  `${home.credit_points ?? "Unknown"} credit points`,
                  `${host.credit_points ?? "Unknown"} credit points`,
                  "Compatible for preliminary approval"
                ],
                [
                  "Prerequisites",
                  home.prerequisites.join("; ") || "None stated",
                  host.prerequisites.join("; ") || "None stated",
                  "Background requirements appear comparable"
                ],
                [
                  "Assessment",
                  home.assessments.map((a) => `${a.type} ${a.weight ?? ""}%`).join("; "),
                  host.assessments.map((a) => `${a.type} ${a.weight ?? ""}%`).join("; "),
                  "Both include applied project work and examination"
                ]
              ].map(([field, homeValue, hostValue, note]) => (
                <div className="comparison-row" key={field}>
                  <div>
                    <strong>{field}</strong>
                  </div>
                  <div>{homeValue}</div>
                  <div>{hostValue}</div>
                  <div>{note}</div>
                </div>
              ))}
            </div>

            <div className="panel stack">
              <p className="eyebrow">Weighted scoring model</p>
              <div className="factor-grid">
                {factors.map(([label, value]) => (
                  <div className="factor" key={label}>
                    <strong>{Math.round(value)}</strong>
                    <span className="muted">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </section>

        <section className="dashboard-grid">
          <div className="panel stack">
            <p className="eyebrow">Strengths</p>
            <ul className="check-list">
              {match.strengths.map((strength) => (
                <li key={strength}>{strength}</li>
              ))}
            </ul>
          </div>
          <div className="panel stack">
            <p className="eyebrow">Risks and missing evidence</p>
            <ul className="risk-list">
              {match.risks.map((risk) => (
                <li key={risk}>
                  <ShieldAlert aria-hidden="true" size={16} /> {risk}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="panel stack">
          <div>
            <p className="eyebrow">Institutional knowledge</p>
            <h2>{previouslyApproved ? "Reviewed evidence is already available." : "No prior approval recorded yet."}</h2>
          </div>
          <div className="tag-row">
            <span className={`pill ${previouslyApproved ? "pill-green" : "pill-neutral"}`}>
              {previouslyApproved && <BadgeCheck aria-hidden="true" size={14} />}
              {previouslyApproved ? "Previously approved" : "No prior approval"}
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
          <div className="stack">
            <h3>Evidence used for this match</h3>
            <ul className="check-list">
              {evidence.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <p className="muted">
            {previouslyApproved
              ? "This match has been reviewed before. Future students can use this prior decision as evidence when preparing their approval request."
              : "Once this match is reviewed, the decision and evidence become reusable institutional knowledge for future students."}
          </p>
        </section>

        <section className="panel stack">
          <p className="eyebrow">Institution review</p>
          <h2>Human approval stays in the workflow.</h2>
          <p className="muted">
            Reviewer notes are stored with the match, making a prior approval searchable and reusable for future
            students.
          </p>
          <div className="review-actions">
            <button
              className="button button-primary"
              type="button"
              onClick={() => handleReview("approved")}
              disabled={pendingStatus !== null}
            >
              <Landmark aria-hidden="true" size={16} />
              {pendingStatus === "approved" ? "Approving…" : "Approve"}
            </button>
            <button
              className="button button-secondary"
              type="button"
              onClick={() => handleReview("needs_review")}
              disabled={pendingStatus !== null}
            >
              <MessageSquareText aria-hidden="true" size={16} />
              {pendingStatus === "needs_review" ? "Saving…" : "Needs annotation"}
            </button>
            <button
              className="button button-warning"
              type="button"
              onClick={() => handleReview("rejected")}
              disabled={pendingStatus !== null}
            >
              {pendingStatus === "rejected" ? "Rejecting…" : "Reject"}
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
