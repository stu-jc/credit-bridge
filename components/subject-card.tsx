import Link from "next/link";
import { ArrowRight, BadgeCheck, FileText } from "lucide-react";
import type { Doc } from "@/convex/_generated/dataModel";
import { MatchScore } from "@/components/match-score";
import { StatusPill } from "@/components/status-pill";

export function SubjectCard({
  home,
  host,
  match
}: {
  home: Doc<"subjects">;
  host: Doc<"subjects">;
  match: Doc<"matches">;
}) {
  const priorApprovalCount = match.prior_approval_count ?? 0;
  const previouslyApproved = match.status === "approved" || priorApprovalCount > 0;

  return (
    <article className="result-card">
      <div className="result-main">
        <div className="subject-pair">
          <div>
            <p className="eyebrow">Home subject</p>
            <h3>{home.title}</h3>
            <p>
              {home.university} · {home.code}
            </p>
          </div>
          <ArrowRight className="pair-arrow" aria-hidden="true" size={20} />
          <div>
            <p className="eyebrow">Host subject</p>
            <h3>{host.title}</h3>
            <p>
              {host.university} · {host.code}
            </p>
          </div>
        </div>
        <p className="muted">{match.explanation}</p>
        <div className="tag-row">
          <StatusPill recommendation={match.recommendation} />
          <StatusPill status={match.status} />
          {previouslyApproved && (
            <span className="pill pill-green">
              <BadgeCheck aria-hidden="true" size={14} />
              Previously approved
            </span>
          )}
          {match.risks.slice(0, 2).map((risk) => (
            <span className="soft-tag" key={risk}>
              {risk}
            </span>
          ))}
        </div>
      </div>
      <div className="result-side">
        <MatchScore score={match.score} />
        <Link className="button button-secondary" href={`/matches/${match._id}`}>
          <FileText aria-hidden="true" size={16} />
          Review
        </Link>
      </div>
    </article>
  );
}
