import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const create = mutation({
  args: {
    match_id: v.id("matches"),
    reviewer_name: v.string(),
    decision: v.union(v.literal("approved"), v.literal("rejected"), v.literal("needs_review")),
    notes: v.string()
  },
  handler: async (ctx, args) => {
    const match = await ctx.db.get(args.match_id);
    const previousApprovalCount = match?.prior_approval_count ?? 0;
    const reviewId = await ctx.db.insert("institutionReviews", {
      ...args,
      created_at: Date.now()
    });

    const approvalMetadata =
      args.decision === "approved"
        ? {
            approved_at: Date.now(),
            approved_by: args.reviewer_name,
            prior_approval_count:
              match?.status === "approved" ? Math.max(previousApprovalCount, 1) : previousApprovalCount + 1
          }
        : {};

    await ctx.db.patch(args.match_id, {
      status: args.decision,
      reviewer_notes: args.notes,
      ...approvalMetadata,
      updated_at: Date.now()
    });

    return reviewId;
  }
});

export const listForMatch = query({
  args: {
    match_id: v.id("matches")
  },
  handler: async (ctx, args) =>
    ctx.db
      .query("institutionReviews")
      .withIndex("by_match", (q) => q.eq("match_id", args.match_id))
      .collect()
});
