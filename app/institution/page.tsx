"use client";

import Link from "next/link";
import { BadgeCheck, FileUp, Layers, PencilLine, ShieldAlert, Sparkles } from "lucide-react";
import { useQuery } from "convex/react";
import { MetricCard } from "@/components/metric-card";
import { StatusPill } from "@/components/status-pill";
import { api } from "@/convex/_generated/api";

export default function InstitutionDashboardPage() {
  const subjects = useQuery(api.subjects.list, {});
  const matches = useQuery(api.matches.list, {});

  if (subjects === undefined || matches === undefined) {
    return (
      <main className="page">
        <div className="page-narrow stack-lg">
          <p className="muted">Loading…</p>
        </div>
      </main>
    );
  }

  const subjectIndex = new Map(subjects.map((s) => [s._id, s]));
  const validSubjects = subjects.filter((s) => s.valid_outline);
  const needsReview = matches.filter((m) => m.status === "needs_review" || m.status === "suggested");
  const priorApprovals = matches.filter((m) => m.status === "approved").length;
  const topMatch = matches.find((m) => m.status === "approved") ?? matches[0];

  return (
    <main className="page">
      <div className="page-narrow stack-lg">
        <section className="dashboard-grid">
          <aside className="panel stack">
            <p className="eyebrow">Institution dashboard</p>
            <h1>Review, approve, and reuse subject equivalency evidence.</h1>
            <p className="muted">
              CreditBridge keeps structured subject data, suggested equivalencies, review decisions, and historical
              approvals in one workflow.
            </p>
            <div className="button-row">
              <Link className="button button-primary" href="/institution/upload">
                <FileUp aria-hidden="true" size={17} />
                Upload outline
              </Link>
              {topMatch && (
                <Link className="button button-secondary" href={`/matches/${topMatch._id}`}>
                  <Sparkles aria-hidden="true" size={17} />
                  Inspect top match
                </Link>
              )}
            </div>
          </aside>

          <div className="stack">
            <div className="metrics">
              <MetricCard icon={Layers} label="Structured subjects" value={`${validSubjects.length}`} detail="parsed outlines" />
              <MetricCard icon={ShieldAlert} label="Review queue" value={`${needsReview.length}`} detail="suggested or flagged" />
              <MetricCard icon={BadgeCheck} label="Prior approvals" value={`${priorApprovals}`} detail="reusable decisions" />
            </div>

            <section className="panel">
              <p className="eyebrow">Suggested equivalencies</p>
              <h2>Reviewer queue</h2>
              {matches.length === 0 && (
                <p className="muted">
                  No matches yet. Open a subject in the student workspace to generate ranked equivalencies.
                </p>
              )}
              <div className="subject-list">
                {matches.slice(0, 5).map((match) => {
                  const home = subjectIndex.get(match.home_subject_id);
                  const host = subjectIndex.get(match.host_subject_id);

                  if (!home || !host) {
                    return null;
                  }

                  return (
                    <div className="subject-row" key={match._id}>
                      <div>
                        <h3>
                          {home.code} to {host.code}
                        </h3>
                        <p className="subject-meta">
                          {home.title} · {host.university} {host.title} · score {Math.round(match.score)}
                        </p>
                        <div className="tag-row">
                          <StatusPill status={match.status} />
                          <StatusPill recommendation={match.recommendation} />
                        </div>
                      </div>
                      <Link className="button button-secondary" href={`/matches/${match._id}`}>
                        <PencilLine aria-hidden="true" size={16} />
                        Review
                      </Link>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        </section>

        <section className="panel">
          <p className="eyebrow">Parsed subject database</p>
          <h2>Extracted fields stay visible for academic review.</h2>
          {subjects.length === 0 && (
            <p className="muted">
              No subjects ingested yet. Upload an outline to populate the database.
            </p>
          )}
          <div className="subject-list">
            {subjects.slice(0, 6).map((subject) => (
              <div className="subject-row" key={subject._id}>
                <div>
                  <h3>{subject.title}</h3>
                  <p className="subject-meta">
                    {subject.university} · {subject.code} · {subject.level} ·{" "}
                    {subject.credit_points ?? "credit points missing"} credit points
                  </p>
                  <div className="tag-row">
                    <span className="soft-tag">{subject.learning_outcomes.length} outcomes</span>
                    <span className="soft-tag">{subject.topics.length} topics</span>
                    {subject.missing_fields.length > 0 && (
                      <span className="pill pill-amber">{subject.missing_fields.length} missing fields</span>
                    )}
                  </div>
                </div>
                <span className={subject.valid_outline ? "pill pill-green" : "pill pill-red"}>
                  {subject.valid_outline ? "valid outline" : "invalid"}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
