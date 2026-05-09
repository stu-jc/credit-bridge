import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const get = query({
  args: { id: v.id("uploadedFiles") },
  handler: async (ctx, args) => ctx.db.get(args.id)
});

export const createMetadata = mutation({
  args: {
    filename: v.string(),
    content_type: v.string(),
    storage_id: v.optional(v.id("_storage")),
    raw_text: v.optional(v.string())
  },
  handler: async (ctx, args) => {
    const now = Date.now();

    return ctx.db.insert("uploadedFiles", {
      ...args,
      status: "uploaded",
      created_at: now,
      updated_at: now
    });
  }
});

export const markParsed = mutation({
  args: {
    id: v.id("uploadedFiles"),
    subject_id: v.id("subjects")
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, {
      status: "parsed",
      subject_id: args.subject_id,
      updated_at: Date.now()
    });

    return args.id;
  }
});

export const markInvalid = mutation({
  args: {
    id: v.id("uploadedFiles"),
    reason: v.string()
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, {
      status: "invalid",
      reason: args.reason,
      updated_at: Date.now()
    });

    return args.id;
  }
});

export const markFailed = mutation({
  args: {
    id: v.id("uploadedFiles"),
    reason: v.string()
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, {
      status: "failed",
      reason: args.reason,
      updated_at: Date.now()
    });

    return args.id;
  }
});

export const listByStatus = query({
  args: {
    status: v.optional(v.union(v.literal("uploaded"), v.literal("parsed"), v.literal("invalid"), v.literal("failed")))
  },
  handler: async (ctx, args) => {
    if (!args.status) {
      return ctx.db.query("uploadedFiles").collect();
    }

    return ctx.db
      .query("uploadedFiles")
      .withIndex("by_status", (q) => q.eq("status", args.status!))
      .collect();
  }
});
