import type { Match, Subject } from "@/lib/types";

export const subjectExtractionSystemPrompt = `You extract university subject outlines into structured JSON for credit-transfer review.
If the input is not a subject outline, return {"valid_outline": false, "reason": "..."}.
If a field is missing, set it to null or [] as appropriate and include the field name in missing_fields.
Never invent credit points, prerequisites, assessments, weekly topics, or learning outcomes.
Return only valid JSON.`;

export function buildSubjectExtractionPrompt(rawOutlineText: string) {
  return `Extract the following subject outline into the CreditBridge Subject JSON shape.

Required fields:
- valid_outline
- reason if invalid
- code
- title
- university
- credit_points
- level
- faculty
- description
- learning_outcomes
- topics
- prerequisites
- assessments with name, weight, type
- missing_fields
- extraction_warnings

Subject outline:
${rawOutlineText}`;
}

export function buildSubjectMatchingPrompt(home: Subject, host: Subject) {
  return `Compare these two subjects for possible exchange credit equivalency.

Return JSON with:
- match_score from 0 to 100
- strengths
- risks
- missing_information
- learning_outcome_comparison
- assessment_comparison
- recommendation: strong match | possible match | weak match | not recommended

Use source-grounded reasoning only. Do not claim guaranteed approval.

Home subject:
${JSON.stringify(home, null, 2)}

Host subject:
${JSON.stringify(host, null, 2)}`;
}

export function buildStudentRecommendationPrompt({
  completedSubjects,
  interests,
  hostSubjects
}: {
  completedSubjects: string[];
  interests: string[];
  hostSubjects: Subject[];
}) {
  return `Recommend exchange host subjects using completed study and interests.

Return JSON with recommended_host_subjects, reason_for_recommendation, duplication_risk, degree_relevance, and approval_likelihood.

Completed subjects:
${completedSubjects.join(", ")}

Interests:
${interests.join(", ")}

Available host subjects:
${JSON.stringify(hostSubjects, null, 2)}`;
}

export function buildApprovalPackPrompt(home: Subject, host: Subject, match: Match) {
  return `Generate a concise academic approval pack for this proposed credit-transfer match.

Return JSON with:
- comparison_table
- learning_outcome_alignment
- assessment_comparison
- credit_workload_comparison
- prerequisite_notes
- risk_flags
- missing_information
- justification_paragraph

The tone should be institution-facing and careful. State likely equivalency only, not guaranteed approval.

Home subject:
${JSON.stringify(home, null, 2)}

Host subject:
${JSON.stringify(host, null, 2)}

Match reasoning:
${JSON.stringify(match, null, 2)}`;
}
