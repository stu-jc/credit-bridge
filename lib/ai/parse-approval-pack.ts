export type ComparisonRow = {
  area: string;
  home: string;
  host: string;
  note: string;
};

export type ParsedApprovalPack = {
  comparison_table: ComparisonRow[];
  learning_outcome_alignment: string[];
  assessment_comparison: string;
  credit_workload_comparison: string;
  prerequisite_notes: string;
  risk_flags: string[];
  missing_information: string[];
  justification_paragraph: string;
};

function asRecord(value: unknown): Record<string, unknown> {
  return typeof value === "object" && value !== null ? (value as Record<string, unknown>) : {};
}

function asString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function asStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => (typeof item === "string" ? item.trim() : null))
    .filter((item): item is string => item !== null && item.length > 0);
}

function asComparisonTable(value: unknown): ComparisonRow[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((entry) => {
      const r = asRecord(entry);
      const area = asString(r.area);
      if (!area) return null;
      return {
        area,
        home: asString(r.home),
        host: asString(r.host),
        note: asString(r.note)
      };
    })
    .filter((row): row is ComparisonRow => row !== null);
}

export function parseApprovalPack(raw: unknown): ParsedApprovalPack {
  const data = asRecord(raw);
  return {
    comparison_table: asComparisonTable(data.comparison_table),
    learning_outcome_alignment: asStringArray(data.learning_outcome_alignment),
    assessment_comparison: asString(data.assessment_comparison),
    credit_workload_comparison: asString(data.credit_workload_comparison),
    prerequisite_notes: asString(data.prerequisite_notes),
    risk_flags: asStringArray(data.risk_flags),
    missing_information: asStringArray(data.missing_information),
    justification_paragraph: asString(data.justification_paragraph)
  };
}
