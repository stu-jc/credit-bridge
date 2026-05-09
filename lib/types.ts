export type University = {
  id: string;
  name: string;
  country: string;
  role: "home" | "host";
};

export type Assessment = {
  name: string | null;
  weight: number | null;
  type: string | null;
};

export type Subject = {
  id: string;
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
  assessments: Assessment[];
  source_file: string | null;
  embedding_text: string;
  embedding?: number[];
  valid_outline: boolean;
  missing_fields: string[];
  extraction_warnings: string[];
};

export type RecommendationCategory =
  | "strong match"
  | "possible match"
  | "weak match"
  | "not recommended";

export type MatchStatus = "suggested" | "approved" | "rejected" | "needs_review";

export type Match = {
  id: string;
  home_subject_id: string;
  host_subject_id: string;
  score: number;
  status: MatchStatus;
  strengths: string[];
  risks: string[];
  missing_fields: string[];
  explanation: string;
  reviewer_notes: string;
  evidence: string[];
  approved_at: number | null;
  approved_by: string | null;
  prior_approval_count: number;
  recommendation: RecommendationCategory;
  learning_outcome_similarity: number;
  topic_similarity: number;
  assessment_similarity: number;
  level_prerequisite_fit: number;
  credit_workload_compatibility: number;
};

export type StudentProfile = {
  id: string;
  home_university: string;
  host_university: string;
  degree: string;
  completed_subjects: string[];
  required_subjects: string[];
  interests: string[];
};

export type ApprovalPack = {
  id: string;
  match_id: string;
  comparison_table: {
    area: string;
    home: string;
    host: string;
    note: string;
  }[];
  learning_outcome_alignment: string[];
  assessment_comparison: string;
  credit_workload_comparison: string;
  prerequisite_notes: string;
  risk_flags: string[];
  missing_information: string[];
  justification_paragraph: string;
  created_at: number;
};
