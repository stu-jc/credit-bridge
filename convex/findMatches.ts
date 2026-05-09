import { action } from "./_generated/server";
import { api } from "./_generated/api";
import { v } from "convex/values";
import type { Doc, Id } from "./_generated/dataModel";
import { hasOpenAIKey, MISSING_OPENAI_KEY_MESSAGE, reasonAboutMatch } from "../lib/ai/openai-placeholders";
import { recommendationForScore, structuredScore } from "../lib/matching/scoring";

const VECTOR_LIMIT = 10;
const RESULT_LIMIT = 5;
const REASONING_LIMIT = 3;
const REASONING_MIN_SCORE = 45;

type Reasoning = {
  strengths: string[];
  risks: string[];
  missing: string[];
  explanation: string;
};

type FindResult = {
  homeSubjectId: Id<"subjects">;
  createdMatchIds: Id<"matches">[];
  skipped: number;
  candidatesEvaluated: number;
};

function asStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => (typeof item === "string" ? item.trim() : null))
    .filter((item): item is string => item !== null && item.length > 0);
}

function templateExplanation(
  home: Doc<"subjects">,
  host: Doc<"subjects">,
  breakdown: ReturnType<typeof structuredScore>
): Reasoning {
  const explanation = `${host.university} ${host.code} ${host.title} aligns with ${home.code} ${home.title} on learning outcomes (${Math.round(breakdown.learningOutcomeSimilarity)}/100), topics (${Math.round(breakdown.topicSimilarity)}/100), and assessment style (${Math.round(breakdown.assessmentSimilarity)}/100). Final approval remains with the academic reviewer.`;
  return {
    strengths: [
      `Learning outcome similarity ${Math.round(breakdown.learningOutcomeSimilarity)}/100`,
      `Topic similarity ${Math.round(breakdown.topicSimilarity)}/100`,
      `Assessment similarity ${Math.round(breakdown.assessmentSimilarity)}/100`
    ],
    risks: [
      breakdown.creditWorkloadCompatibility < 80
        ? "Credit point systems differ — confirm institutional workload conversion."
        : "Confirm semester availability for the student's exchange period."
    ],
    missing: [],
    explanation
  };
}

function parseReasoning(
  raw: unknown,
  home: Doc<"subjects">,
  host: Doc<"subjects">,
  breakdown: ReturnType<typeof structuredScore>
): Reasoning {
  if (typeof raw !== "object" || raw === null) {
    return templateExplanation(home, host, breakdown);
  }
  const r = raw as Record<string, unknown>;
  const strengths = asStringArray(r.strengths);
  const risks = asStringArray(r.risks);
  const missing = asStringArray(r.missing_information);
  const explanationFields = [r.learning_outcome_comparison, r.assessment_comparison]
    .filter((value): value is string => typeof value === "string" && value.trim().length > 0);
  const explanation =
    explanationFields.join(" ") ||
    (typeof r.recommendation === "string" ? `${r.recommendation}.` : "") ||
    templateExplanation(home, host, breakdown).explanation;

  return {
    strengths: strengths.length > 0 ? strengths : templateExplanation(home, host, breakdown).strengths,
    risks: risks.length > 0 ? risks : templateExplanation(home, host, breakdown).risks,
    missing,
    explanation
  };
}

export const find = action({
  args: {
    homeSubjectId: v.id("subjects"),
    hostUniversity: v.optional(v.string())
  },
  handler: async (ctx, { homeSubjectId, hostUniversity }): Promise<FindResult> => {
    let home = await ctx.runQuery(api.subjects.get, { id: homeSubjectId });
    if (!home) {
      throw new Error("Home subject not found.");
    }

    if (!home.embedding || home.embedding.length === 0) {
      if (!hasOpenAIKey()) {
        throw new Error(MISSING_OPENAI_KEY_MESSAGE);
      }
      await ctx.runAction(api.generateEmbedding.generateForSubject, { subjectId: homeSubjectId });
      home = await ctx.runQuery(api.subjects.get, { id: homeSubjectId });
      if (!home || !home.embedding || home.embedding.length === 0) {
        throw new Error("Home subject embedding could not be generated.");
      }
    }

    const vectorResults = await ctx.vectorSearch("subjects", "by_embedding", {
      vector: home.embedding,
      limit: VECTOR_LIMIT
    });

    const candidates: { subject: Doc<"subjects">; vectorScore: number }[] = [];
    for (const hit of vectorResults) {
      if (hit._id === home._id) continue;
      const candidate = await ctx.runQuery(api.subjects.get, { id: hit._id });
      if (!candidate) continue;
      if (candidate.university === home.university) continue;
      if (hostUniversity && candidate.university !== hostUniversity) continue;
      candidates.push({ subject: candidate, vectorScore: hit._score });
    }

    const scored = candidates
      .map(({ subject }) => ({ subject, breakdown: structuredScore(home!, subject) }))
      .sort((a, b) => b.breakdown.score - a.breakdown.score)
      .slice(0, RESULT_LIMIT);

    const existing = await ctx.runQuery(api.matches.listForHomeSubject, {
      home_subject_id: homeSubjectId
    });
    const existingHostIds = new Set(existing.map((m) => m.host_subject_id));

    const createdMatchIds: Id<"matches">[] = [];
    let skipped = 0;
    for (let index = 0; index < scored.length; index += 1) {
      const { subject: host, breakdown } = scored[index];

      if (existingHostIds.has(host._id)) {
        skipped += 1;
        continue;
      }

      const score = breakdown.score;
      const recommendation = recommendationForScore(score);

      let reasoning: Reasoning;
      if (index < REASONING_LIMIT && score >= REASONING_MIN_SCORE) {
        try {
          const raw = await reasonAboutMatch(home as never, host as never);
          reasoning = parseReasoning(raw, home, host, breakdown);
        } catch {
          reasoning = templateExplanation(home, host, breakdown);
        }
      } else {
        reasoning = templateExplanation(home, host, breakdown);
      }

      const matchId = await ctx.runMutation(api.matches.create, {
        home_subject_id: homeSubjectId,
        host_subject_id: host._id,
        score: Math.round(score),
        status: "suggested",
        strengths: reasoning.strengths,
        risks: reasoning.risks,
        missing_fields: reasoning.missing,
        explanation: reasoning.explanation,
        reviewer_notes: "",
        evidence: [],
        recommendation,
        learning_outcome_similarity: Math.round(breakdown.learningOutcomeSimilarity),
        topic_similarity: Math.round(breakdown.topicSimilarity),
        assessment_similarity: Math.round(breakdown.assessmentSimilarity),
        level_prerequisite_fit: Math.round(breakdown.levelPrerequisiteFit),
        credit_workload_compatibility: Math.round(breakdown.creditWorkloadCompatibility)
      });
      createdMatchIds.push(matchId);
    }

    return {
      homeSubjectId,
      createdMatchIds,
      skipped,
      candidatesEvaluated: candidates.length
    };
  }
});
