import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

const matchFields = {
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
  credit_workload_compatibility: v.number()
};

export const list = query({
  args: {},
  handler: async (ctx) => ctx.db.query("matches").collect()
});

export const listForHomeSubject = query({
  args: {
    home_subject_id: v.id("subjects")
  },
  handler: async (ctx, args) =>
    ctx.db
      .query("matches")
      .withIndex("by_home_subject", (q) => q.eq("home_subject_id", args.home_subject_id))
      .collect()
});

export const get = query({
  args: {
    id: v.id("matches")
  },
  handler: async (ctx, args) => ctx.db.get(args.id)
});

export const create = mutation({
  args: matchFields,
  handler: async (ctx, args) => {
    const now = Date.now();
    const { evidence, approved_at, approved_by, prior_approval_count, ...match } = args;
    const approvalMetadata = {
      ...(approved_at !== undefined ? { approved_at } : match.status === "approved" ? { approved_at: now } : {}),
      ...(approved_by !== undefined
        ? { approved_by }
        : match.status === "approved"
          ? { approved_by: "Academic reviewer" }
          : {})
    };

    return ctx.db.insert("matches", {
      ...match,
      evidence: evidence ?? [],
      ...approvalMetadata,
      prior_approval_count: prior_approval_count ?? (match.status === "approved" ? 1 : 0),
      created_at: now,
      updated_at: now
    });
  }
});

export const updateReviewStatus = mutation({
  args: {
    id: v.id("matches"),
    status: v.union(v.literal("suggested"), v.literal("approved"), v.literal("rejected"), v.literal("needs_review")),
    reviewer_notes: v.string(),
    approved_by: v.optional(v.string())
  },
  handler: async (ctx, args) => {
    const now = Date.now();
    const existing = await ctx.db.get(args.id);
    const previousApprovalCount = existing?.prior_approval_count ?? 0;
    const approvalMetadata =
      args.status === "approved"
        ? {
            approved_at: now,
            approved_by: args.approved_by ?? existing?.approved_by ?? "Academic reviewer",
            prior_approval_count:
              existing?.status === "approved" ? Math.max(previousApprovalCount, 1) : previousApprovalCount + 1
          }
        : {};

    await ctx.db.patch(args.id, {
      status: args.status,
      reviewer_notes: args.reviewer_notes,
      ...approvalMetadata,
      updated_at: now
    });

    if (args.status !== "suggested") {
      await ctx.db.insert("institutionReviews", {
        match_id: args.id,
        reviewer_name: args.approved_by ?? existing?.approved_by ?? "Academic reviewer",
        decision: args.status,
        notes: args.reviewer_notes,
        created_at: now
      });
    }

    return args.id;
  }
});
