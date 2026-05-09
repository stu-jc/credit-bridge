import type { MatchStatus, RecommendationCategory } from "@/lib/types";

type Tone = "green" | "amber" | "red" | "blue" | "neutral";

const statusTone: Record<MatchStatus, Tone> = {
  approved: "green",
  suggested: "blue",
  needs_review: "amber",
  rejected: "red"
};

const recommendationTone: Record<RecommendationCategory, Tone> = {
  "strong match": "green",
  "possible match": "amber",
  "weak match": "red",
  "not recommended": "neutral"
};

export function StatusPill({
  status,
  recommendation
}: {
  status?: MatchStatus;
  recommendation?: RecommendationCategory;
}) {
  const label = status ?? recommendation ?? "unknown";
  const tone = status ? statusTone[status] : recommendation ? recommendationTone[recommendation] : "neutral";

  return <span className={`pill pill-${tone}`}>{label.replace("_", " ")}</span>;
}
