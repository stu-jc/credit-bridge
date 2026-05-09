import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

const comparisonRow = v.object({
  area: v.string(),
  home: v.string(),
  host: v.string(),
  note: v.string()
});

const packFields = {
  match_id: v.id("matches"),
  comparison_table: v.array(comparisonRow),
  learning_outcome_alignment: v.array(v.string()),
  assessment_comparison: v.string(),
  credit_workload_comparison: v.string(),
  prerequisite_notes: v.string(),
  risk_flags: v.array(v.string()),
  missing_information: v.array(v.string()),
  justification_paragraph: v.string(),
  created_at: v.number()
};

export const list = query({
  args: {},
  handler: async (ctx) => {
    const packs = await ctx.db.query("approvalPacks").collect();
    return packs.sort((a, b) => b._creationTime - a._creationTime);
  }
});

export const get = query({
  args: {
    id: v.id("approvalPacks")
  },
  handler: async (ctx, args) => ctx.db.get(args.id)
});

export const getByMatch = query({
  args: {
    match_id: v.id("matches")
  },
  handler: async (ctx, args) => {
    const packs = await ctx.db
      .query("approvalPacks")
      .withIndex("by_match", (q) => q.eq("match_id", args.match_id))
      .collect();
    if (packs.length === 0) return null;
    return packs.sort((a, b) => b._creationTime - a._creationTime)[0];
  }
});

export const save = mutation({
  args: packFields,
  handler: async (ctx, args) => ctx.db.insert("approvalPacks", args)
});
