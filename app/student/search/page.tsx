"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ClipboardCheck, Loader2, RefreshCw } from "lucide-react";
import { useAction, useQuery } from "convex/react";
import { useEffect, useMemo, useState } from "react";
import { SubjectCard } from "@/components/subject-card";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";

export default function StudentSearchPage() {
  const searchParams = useSearchParams();
  const homeSubjectParam = searchParams.get("homeSubject");
  const hostUniversityParam = searchParams.get("hostUniversity");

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

  const findMatches = useAction(api.findMatches.find);
  const [matching, setMatching] = useState(false);
  const [matchError, setMatchError] = useState<string | null>(null);
  const [autoTriggeredFor, setAutoTriggeredFor] = useState<Id<"subjects"> | null>(null);
  const targetHostUniversity = hostUniversityParam ?? "NTU Singapore";

  const subjectIndex = useMemo(() => new Map((subjects ?? []).map((subject) => [subject._id, subject])), [subjects]);
  const filteredMatches = useMemo(
    () =>
      (matches ?? []).filter((match) => {
        const host = subjectIndex.get(match.host_subject_id);
        return host?.university === targetHostUniversity;
      }),
    [matches, subjectIndex, targetHostUniversity]
  );

  useEffect(() => {
    if (!resolvedHomeId) return;
    if (matches === undefined) return;
    if (filteredMatches.length > 0) return;
    if (autoTriggeredFor === resolvedHomeId) return;
    if (matching) return;

    setAutoTriggeredFor(resolvedHomeId);
    setMatching(true);
    setMatchError(null);
    findMatches({ homeSubjectId: resolvedHomeId, hostUniversity: targetHostUniversity })
      .catch((err: unknown) => {
        setMatchError(err instanceof Error ? err.message : "Matching failed.");
      })
      .finally(() => setMatching(false));
  }, [resolvedHomeId, filteredMatches, autoTriggeredFor, matching, findMatches, targetHostUniversity]);

  const handleRematch = async () => {
    if (!resolvedHomeId || matching) return;
    setMatching(true);
    setMatchError(null);
    try {
      await findMatches({ homeSubjectId: resolvedHomeId, hostUniversity: targetHostUniversity });
    } catch (err) {
      setMatchError(err instanceof Error ? err.message : "Matching failed.");
    } finally {
      setMatching(false);
    }
  };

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

  const ranked = [...filteredMatches].sort((a, b) => b.score - a.score);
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
          <button
            type="button"
            className="button button-secondary"
            onClick={handleRematch}
            disabled={matching || !resolvedHomeId}
          >
            {matching ? (
              <Loader2 aria-hidden="true" size={16} className="spin" />
            ) : (
              <RefreshCw aria-hidden="true" size={16} />
            )}
            {matching ? "Matching…" : "Re-match"}
          </button>
        </div>

        <section className="panel">
          <p className="eyebrow">Ranked recommendations</p>
          <h1>{home.title} equivalency search</h1>
          <p className="lead">
            Candidate retrieval returned host subjects from {targetHostUniversity}. The ranking combines semantic
            similarity, structured scoring, and AI-assisted academic reasoning.
          </p>
        </section>

        {matchError && (
          <p className="muted" role="alert">
            Matching error: {matchError}
          </p>
        )}

        <section className="stack" aria-label="Ranked subject matches">
          {ranked.length === 0 && (
            <p className="muted">
              {matching
                ? "Searching candidate host subjects and scoring matches…"
                : "No matches recorded for this subject yet."}
            </p>
          )}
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
