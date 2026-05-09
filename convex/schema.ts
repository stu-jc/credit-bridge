import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

const assessment = v.object({
  name: v.union(v.string(), v.null()),
  weight: v.union(v.number(), v.null()),
  type: v.union(v.string(), v.null())
});

export default defineSchema({
  subjects: defineTable({
    university: v.string(),
    code: v.string(),
    title: v.string(),
    faculty: v.union(v.string(), v.null()),
    level: v.union(v.string(), v.null()),
    credit_points: v.union(v.number(), v.null()),
    description: v.union(v.string(), v.null()),
    learning_outcomes: v.array(v.string()),
    topics: v.array(v.string()),
    prerequisites: v.array(v.string()),
    assessments: v.array(assessment),
    source_file: v.union(v.string(), v.null()),
    embedding_text: v.string(),
    embedding: v.optional(v.array(v.float64())),
    valid_outline: v.boolean(),
    missing_fields: v.array(v.string()),
    extraction_warnings: v.array(v.string()),
    created_at: v.number(),
    updated_at: v.number()
  })
    .index("by_university", ["university"])
    .index("by_code", ["code"])
    .vectorIndex("by_embedding", {
      vectorField: "embedding",
      dimensions: 1536,
      filterFields: ["university"]
    }),

  matches: defineTable({
    home_subject_id: v.id("subjects"),
    host_subject_id: v.id("subjects"),
    score: v.number(),
    status: v.union(v.literal("suggested"), v.literal("approved"), v.literal("rejected"), v.literal("needs_review")),
    strengths: v.array(v.string()),
    risks: v.array(v.string()),
    missing_fields: v.array(v.string()),
    explanation: v.string(),
    reviewer_notes: v.string(),
    evidence: v.optional(v.array(v.string())),
    approved_at: v.optional(v.number()),
    approved_by: v.optional(v.string()),
    prior_approval_count: v.optional(v.number()),
    recommendation: v.union(
      v.literal("strong match"),
      v.literal("possible match"),
      v.literal("weak match"),
      v.literal("not recommended")
    ),
    learning_outcome_similarity: v.number(),
    topic_similarity: v.number(),
    assessment_similarity: v.number(),
    level_prerequisite_fit: v.number(),
    credit_workload_compatibility: v.number(),
    created_at: v.number(),
    updated_at: v.number()
  })
    .index("by_home_subject", ["home_subject_id"])
    .index("by_host_subject", ["host_subject_id"])
    .index("by_status", ["status"]),

  studentProfiles: defineTable({
    home_university: v.string(),
    host_university: v.string(),
    degree: v.string(),
    completed_subjects: v.array(v.string()),
    required_subjects: v.array(v.string()),
    interests: v.array(v.string()),
    created_at: v.number(),
    updated_at: v.number()
  }).index("by_home_host", ["home_university", "host_university"]),

  uploadedFiles: defineTable({
    filename: v.string(),
    content_type: v.string(),
    storage_id: v.optional(v.id("_storage")),
    raw_text: v.optional(v.string()),
    status: v.union(v.literal("uploaded"), v.literal("parsed"), v.literal("invalid"), v.literal("failed")),
    subject_id: v.optional(v.id("subjects")),
    reason: v.optional(v.string()),
    created_at: v.number(),
    updated_at: v.number()
  }).index("by_status", ["status"]),

  institutionReviews: defineTable({
    match_id: v.id("matches"),
    reviewer_name: v.string(),
    decision: v.union(v.literal("approved"), v.literal("rejected"), v.literal("needs_review")),
    notes: v.string(),
    created_at: v.number()
  }).index("by_match", ["match_id"]),

  approvalPacks: defineTable({
    match_id: v.id("matches"),
    comparison_table: v.array(
      v.object({
        area: v.string(),
        home: v.string(),
        host: v.string(),
        note: v.string()
      })
    ),
    learning_outcome_alignment: v.array(v.string()),
    assessment_comparison: v.string(),
    credit_workload_comparison: v.string(),
    prerequisite_notes: v.string(),
    risk_flags: v.array(v.string()),
    missing_information: v.array(v.string()),
    justification_paragraph: v.string(),
    created_at: v.number()
  }).index("by_match", ["match_id"])
});
