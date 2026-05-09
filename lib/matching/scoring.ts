import type { Match } from "../types";

const TOKEN_MIN_LENGTH = 3;

export type ScoreableSubject = {
  learning_outcomes: string[];
  topics: string[];
  prerequisites: string[];
  assessments: { type: string | null }[];
  level: string | null;
  credit_points: number | null;
};

export function tokenize(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((token) => token.length >= TOKEN_MIN_LENGTH);
}

export function termVector(text: string) {
  const vector = new Map<string, number>();

  for (const token of tokenize(text)) {
    vector.set(token, (vector.get(token) ?? 0) + 1);
  }

  return vector;
}

export function cosineSimilarity(left: number[] | Map<string, number>, right: number[] | Map<string, number>) {
  if (Array.isArray(left) && Array.isArray(right)) {
    const length = Math.min(left.length, right.length);
    let dot = 0;
    let leftNorm = 0;
    let rightNorm = 0;

    for (let index = 0; index < length; index += 1) {
      dot += left[index] * right[index];
      leftNorm += left[index] * left[index];
      rightNorm += right[index] * right[index];
    }

    return dot === 0 ? 0 : dot / (Math.sqrt(leftNorm) * Math.sqrt(rightNorm));
  }

  if (!(left instanceof Map) || !(right instanceof Map)) {
    return 0;
  }

  let dot = 0;
  let leftNorm = 0;
  let rightNorm = 0;

  for (const value of left.values()) {
    leftNorm += value * value;
  }

  for (const [token, value] of right.entries()) {
    rightNorm += value * value;
    dot += (left.get(token) ?? 0) * value;
  }

  return dot === 0 ? 0 : dot / (Math.sqrt(leftNorm) * Math.sqrt(rightNorm));
}

function overlapScore(left: string[], right: string[]) {
  const leftTokens = new Set(tokenize(left.join(" ")));
  const rightTokens = new Set(tokenize(right.join(" ")));

  if (leftTokens.size === 0 || rightTokens.size === 0) {
    return 0;
  }

  let overlap = 0;
  for (const token of leftTokens) {
    if (rightTokens.has(token)) {
      overlap += 1;
    }
  }

  return (overlap / Math.max(leftTokens.size, rightTokens.size)) * 100;
}

function assessmentScore(home: ScoreableSubject, host: ScoreableSubject) {
  const homeTypes = new Set(home.assessments.map((a) => a.type).filter(Boolean));
  const hostTypes = new Set(host.assessments.map((a) => a.type).filter(Boolean));

  if (homeTypes.size === 0 || hostTypes.size === 0) {
    return 50;
  }

  let shared = 0;
  for (const type of homeTypes) {
    if (hostTypes.has(type)) {
      shared += 1;
    }
  }

  return Math.min(100, 45 + (shared / homeTypes.size) * 55);
}

function levelPrerequisiteScore(home: ScoreableSubject, host: ScoreableSubject) {
  const levelFit = home.level && host.level && /3|4|senior|year/i.test(`${home.level} ${host.level}`) ? 80 : 62;
  const prerequisiteFit = overlapScore(home.prerequisites, host.prerequisites);
  return Math.min(100, levelFit * 0.65 + Math.max(prerequisiteFit, 55) * 0.35);
}

function creditScore(home: ScoreableSubject, host: ScoreableSubject) {
  if (!home.credit_points || !host.credit_points) {
    return 55;
  }

  const ratio = Math.min(home.credit_points, host.credit_points) / Math.max(home.credit_points, host.credit_points);
  return Math.max(60, ratio * 100);
}

export function structuredScore(home: ScoreableSubject, host: ScoreableSubject) {
  const learningOutcomeSimilarity = Math.max(
    overlapScore(home.learning_outcomes, host.learning_outcomes),
    cosineSimilarity(termVector(home.learning_outcomes.join(" ")), termVector(host.learning_outcomes.join(" "))) * 100
  );
  const topicSimilarity = Math.max(
    overlapScore(home.topics, host.topics),
    cosineSimilarity(termVector(home.topics.join(" ")), termVector(host.topics.join(" "))) * 100
  );
  const assessmentSimilarity = assessmentScore(home, host);
  const levelPrerequisiteFit = levelPrerequisiteScore(home, host);
  const creditWorkloadCompatibility = creditScore(home, host);

  const score =
    learningOutcomeSimilarity * 0.4 +
    topicSimilarity * 0.2 +
    assessmentSimilarity * 0.15 +
    levelPrerequisiteFit * 0.15 +
    creditWorkloadCompatibility * 0.1;

  return {
    score,
    learningOutcomeSimilarity,
    topicSimilarity,
    assessmentSimilarity,
    levelPrerequisiteFit,
    creditWorkloadCompatibility
  };
}

export function rankSubjects<T extends ScoreableSubject & { id?: string }>(home: T, candidates: T[]) {
  return candidates
    .filter((candidate) => candidate.id !== home.id)
    .map((candidate) => ({
      subject: candidate,
      ...structuredScore(home, candidate)
    }))
    .sort((a, b) => b.score - a.score);
}

export function recommendationForScore(score: number): Match["recommendation"] {
  if (score >= 80) {
    return "strong match";
  }
  if (score >= 62) {
    return "possible match";
  }
  if (score >= 45) {
    return "weak match";
  }
  return "not recommended";
}
