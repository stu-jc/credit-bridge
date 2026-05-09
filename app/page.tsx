"use client";

import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Database,
  FileSearch,
  FileText,
  Landmark,
  SearchCheck,
  ShieldCheck,
  Sparkles
} from "lucide-react";
import { useQuery } from "convex/react";
import { MetricCard } from "@/components/metric-card";
import { MatchScore } from "@/components/match-score";
import { api } from "@/convex/_generated/api";

export default function HomePage() {
  const subjects = useQuery(api.subjects.list, {});
  const matches = useQuery(api.matches.list, {});
  const packs = useQuery(api.approvalPacks.list, {});

  if (subjects === undefined || matches === undefined || packs === undefined) {
    return (
      <main className="page">
        <div className="page-narrow stack-lg">
          <p className="muted">Loading…</p>
        </div>
      </main>
    );
  }

  const approved = matches.filter((match) => match.status === "approved").length;
  const heroPack = packs[0];

  const subjectIndex = new Map(subjects.map((s) => [s._id, s]));
  const heroMatch = [...matches].sort((a, b) => b.score - a.score)[0];
  const heroHome = heroMatch ? subjectIndex.get(heroMatch.home_subject_id) : undefined;
  const heroHost = heroMatch ? subjectIndex.get(heroMatch.host_subject_id) : undefined;
  const heroScore = heroMatch ? Math.round(heroMatch.score) : 91;
  const heroHomeLabel =
    heroHome && heroHost ? `${heroHome.university} ${heroHome.title}` : "UTS Machine Learning";
  const heroHostLabel = heroHost?.university ?? "NTU";

  const universityCount = new Set(subjects.map((s) => s.university)).size;

  return (
    <main className="page">
      <div className="page-narrow stack-lg">
        <section className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Exchange credit transfer</p>
            <h1>CreditBridge turns subject outlines into approval-ready evidence.</h1>
            <p className="lead">
              Every time a university approves a match, CreditBridge learns. The next student searching for the same
              subject gets an instant, evidence-backed recommendation.
            </p>
            <div className="button-row">
              <Link className="button button-primary" href="/student">
                <SearchCheck aria-hidden="true" size={17} />
                Start student search
              </Link>
              <Link className="button button-secondary" href="/institution">
                <Landmark aria-hidden="true" size={17} />
                Open institution dashboard
              </Link>
            </div>
          </div>

          <div className="panel hero-board" aria-label="Approval pack preview">
            <div className="board-top">
              <div>
                <p className="eyebrow">Uploaded outline</p>
                <strong>{heroHomeLabel}</strong>
              </div>
              <FileSearch aria-hidden="true" />
            </div>
            <div className="board-stack">
              <div className="doc-strip">
                <div className="doc-line" />
                <div className="doc-line med" />
                <div className="doc-line short" />
              </div>
              <div className="board-score">
                <MatchScore score={heroScore} label={`${heroHostLabel} match`} />
                <div>
                  <p className="eyebrow">Reasoning layer</p>
                  <strong>Learning outcomes, topics, workload, prerequisites, and assessment are aligned.</strong>
                </div>
              </div>
              <div className="approval-preview">
                <strong>Approval pack</strong>
                <div className="mini-table">
                  <span>Outcome alignment</span>
                  <span>Credit workload</span>
                  <span>Risk flags</span>
                  <span>High</span>
                  <span>Compatible</span>
                  <span>1 checklist item</span>
                </div>
              </div>
            </div>
            <div className="board-bottom">
              <span>Human review retained</span>
              <BadgeCheck aria-hidden="true" />
            </div>
          </div>
        </section>

        <section className="metrics" aria-label="Demo dataset">
          <MetricCard
            icon={Database}
            label="Demo dataset"
            value={`${subjects.length} subjects`}
            detail={`${universityCount} ${universityCount === 1 ? "university" : "universities"}`}
          />
          <MetricCard icon={Sparkles} label="AI outputs" value="Structured" detail="extraction, matching, approval" />
          <MetricCard icon={ShieldCheck} label="Governance" value={`${approved} approved`} detail="reviewable prior decisions" />
        </section>

        <section className="panel">
          <div className="stack">
            <div>
              <p className="eyebrow">Two-sided workflow</p>
              <h2>Built around the academic decision, not a generic search list.</h2>
            </div>
            <div className="workflow">
              <article className="workflow-step">
                <FileText aria-hidden="true" size={22} />
                <h3>Institution ingests outlines</h3>
                <p className="muted">
                  Subject codes, outcomes, topics, prerequisites, credit points, and assessment details are extracted
                  into a structured record with missing fields called out.
                </p>
              </article>
              <article className="workflow-step">
                <SearchCheck aria-hidden="true" size={22} />
                <h3>Student compares host options</h3>
                <p className="muted">
                  Vector retrieval narrows candidates, structured scoring ranks them, and GPT-5.5 explains why each
                  match is strong, partial, or risky.
                </p>
              </article>
              <article className="workflow-step">
                <BadgeCheck aria-hidden="true" size={22} />
                <h3>Approval pack becomes the proof</h3>
                <p className="muted">
                  Prior review decisions become a reusable equivalency database, not one-off subject search results.
                </p>
              </article>
            </div>
            {heroPack && (
              <Link className="button button-primary" href={`/approval-pack/${heroPack._id}`}>
                View hero approval pack
                <ArrowRight aria-hidden="true" size={17} />
              </Link>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
