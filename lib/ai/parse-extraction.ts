export type ExtractedAssessment = {
  name: string | null;
  weight: number | null;
  type: string | null;
};

export type ExtractedSubjectFields = {
  university: string;
  code: string;
  title: string;
  faculty: string | null;
  level: string | null;
  credit_points: number | null;
  description: string | null;
  learning_outcomes: string[];
  topics: string[];
  prerequisites: string[];
  assessments: ExtractedAssessment[];
  source_file: string | null;
  embedding_text: string;
  valid_outline: true;
  missing_fields: string[];
  extraction_warnings: string[];
};

export type ParseExtractionResult =
  | { valid: true; subject: ExtractedSubjectFields }
  | { valid: false; reason: string };

function asRecord(value: unknown): Record<string, unknown> {
  return typeof value === "object" && value !== null ? (value as Record<string, unknown>) : {};
}

function asString(value: unknown): string | null {
  return typeof value === "string" && value.trim().length > 0 ? value.trim() : null;
}

function asNumber(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim() !== "" && !Number.isNaN(Number(value))) return Number(value);
  return null;
}

function asStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => (typeof item === "string" ? item.trim() : null))
    .filter((item): item is string => item !== null && item.length > 0);
}

function asAssessments(value: unknown): ExtractedAssessment[] {
  if (!Array.isArray(value)) return [];
  return value.map((entry) => {
    const r = asRecord(entry);
    return {
      name: asString(r.name),
      weight: asNumber(r.weight),
      type: asString(r.type)
    };
  });
}

function buildEmbeddingText(fields: {
  title: string;
  description: string | null;
  learning_outcomes: string[];
  topics: string[];
  prerequisites: string[];
  assessments: ExtractedAssessment[];
}) {
  return [
    fields.title,
    fields.description ?? "",
    ...fields.learning_outcomes,
    ...fields.topics,
    ...fields.prerequisites,
    fields.assessments.map((a) => `${a.type ?? ""} ${a.name ?? ""}`).join(" ")
  ]
    .filter((part) => part && part.trim().length > 0)
    .join(" ");
}

export function parseExtraction(raw: unknown): ParseExtractionResult {
  const data = asRecord(raw);

  if (data.valid_outline === false) {
    const reason = asString(data.reason) ?? "Document is not a recognised subject outline.";
    return { valid: false, reason };
  }

  const title = asString(data.title);
  const code = asString(data.code);
  const university = asString(data.university);

  if (!title || !code || !university) {
    const missing = [
      !title ? "title" : null,
      !code ? "code" : null,
      !university ? "university" : null
    ].filter(Boolean);
    return {
      valid: false,
      reason: `Missing required field(s): ${missing.join(", ")}`
    };
  }

  const learning_outcomes = asStringArray(data.learning_outcomes);
  const topics = asStringArray(data.topics);
  const prerequisites = asStringArray(data.prerequisites);
  const assessments = asAssessments(data.assessments);
  const description = asString(data.description);

  const reportedMissing = asStringArray(data.missing_fields);
  const inferredMissing: string[] = [];
  if (learning_outcomes.length === 0) inferredMissing.push("learning_outcomes");
  if (topics.length === 0) inferredMissing.push("topics");
  if (assessments.length === 0) inferredMissing.push("assessments");

  const missing_fields = Array.from(new Set([...reportedMissing, ...inferredMissing]));
  const extraction_warnings = asStringArray(data.extraction_warnings);

  const subject: ExtractedSubjectFields = {
    university,
    code,
    title,
    faculty: asString(data.faculty),
    level: asString(data.level),
    credit_points: asNumber(data.credit_points),
    description,
    learning_outcomes,
    topics,
    prerequisites,
    assessments,
    source_file: asString(data.source_file),
    embedding_text: buildEmbeddingText({
      title,
      description,
      learning_outcomes,
      topics,
      prerequisites,
      assessments
    }),
    valid_outline: true,
    missing_fields,
    extraction_warnings
  };

  return { valid: true, subject };
}
