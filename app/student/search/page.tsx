"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ClipboardCheck } from "lucide-react";
import { useQuery } from "convex/react";
import { SubjectCard } from "@/components/subject-card";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";

export default function StudentSearchPage() {
  const searchParams = useSearchParams();
  const homeSubjectParam = searchParams.get("homeSubject");

  const subjects = useQuery(api.subjects.list, {});
  const utsSubjects = useQuery(api.subjects.list, { university: "UTS" });

  const resolvedHomeId =
    (homeSubjectParam as Id<"subjects"> | null) ??
    (utsSubjects?.find((s) => s.code === "31253")?._id ?? utsSubjects?.[0]?._id) ??
    null;

  const matches = useQuery(
    api.matches.listForHomeSubject,
    resolvedHomeId ? { home_subject_id: resolvedHomeId } : "skip"
  );
  const packs = useQuery(api.approvalPacks.list, {});

  if (subjects === undefined || utsSubjects === undefined || matches === undefined || packs === undefined) {
    return (
      <main className="page">
        <div className="page-narrow stack-lg">
          <p className="muted">Loading…</p>
        </div>
      </main>
    );
  }

  const home = subjects.find((s) => s._id === resolvedHomeId);
  if (!home) {
    return (
      <main className="page">
        <div className="page-narrow stack-lg">
          <p className="muted">Subject not found.</p>
        </div>
      </main>
    );
  }

  const subjectIndex = new Map(subjects.map((s) => [s._id, s]));
  const ranked = [...matches].sort((a, b) => b.score - a.score);
  const topMatchId = ranked[0]?._id;
  const heroPack = packs.find((p) => p.match_id === topMatchId) ?? packs[0];

  return (
    <main className="page">
      <div className="page-narrow stack-lg">
        <div className="button-row">
          <Link className="button button-secondary" href="/student">
            <ArrowLeft aria-hidden="true" size={16} />
            Back to student workspace
          </Link>
          {heroPack && (
            <Link className="button button-primary" href={`/approval-pack/${heroPack._id}`}>
              <ClipboardCheck aria-hidden="true" size={16} />
              Jump to approval pack
            </Link>
          )}
        </div>

        <section className="panel">
          <p className="eyebrow">Ranked recommendations</p>
          <h1>{home.title} equivalency search</h1>
          <p className="lead">
            Candidate retrieval returned host subjects from NTU Singapore and NUS. The ranking combines semantic
            similarity, structured scoring, and GPT-5.5-style academic reasoning.
          </p>
        </section>

        <section className="stack" aria-label="Ranked subject matches">
          {ranked.length === 0 && <p className="muted">No matches recorded for this subject yet.</p>}
          {ranked.map((match) => {
            const host = subjectIndex.get(match.host_subject_id);
            if (!host) {
              return null;
            }

            return <SubjectCard home={home} host={host} match={match} key={match._id} />;
          })}
        </section>
      </div>
    </main>
  );
}
