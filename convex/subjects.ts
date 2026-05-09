import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

const assessment = v.object({
  name: v.union(v.string(), v.null()),
  weight: v.union(v.number(), v.null()),
  type: v.union(v.string(), v.null())
});

const subjectFields = {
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
  extraction_warnings: v.array(v.string())
};

export const list = query({
  args: {
    university: v.optional(v.string())
  },
  handler: async (ctx, args) => {
    if (args.university) {
      return ctx.db
        .query("subjects")
        .withIndex("by_university", (q) => q.eq("university", args.university!))
        .collect();
    }

    return ctx.db.query("subjects").collect();
  }
});

export const get = query({
  args: {
    id: v.id("subjects")
  },
  handler: async (ctx, args) => ctx.db.get(args.id)
});

export const create = mutation({
  args: subjectFields,
  handler: async (ctx, args) => {
    const now = Date.now();

    return ctx.db.insert("subjects", {
      ...args,
      created_at: now,
      updated_at: now
    });
  }
});

export const setEmbedding = mutation({
  args: {
    id: v.id("subjects"),
    embedding: v.array(v.float64())
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, {
      embedding: args.embedding,
      updated_at: Date.now()
    });
    return args.id;
  }
});

export const listMissingEmbedding = query({
  args: {},
  handler: async (ctx) => {
    const all = await ctx.db.query("subjects").collect();
    return all.filter((s) => !s.embedding || s.embedding.length === 0);
  }
});

export const update = mutation({
  args: {
    id: v.id("subjects"),
    patch: v.object({
      ...subjectFields,
      embedding: v.optional(v.array(v.float64()))
    })
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, {
      ...args.patch,
      updated_at: Date.now()
    });

    return args.id;
  }
});
