import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

const profileFields = {
  home_university: v.string(),
  host_university: v.string(),
  degree: v.string(),
  completed_subjects: v.array(v.string()),
  required_subjects: v.array(v.string()),
  interests: v.array(v.string())
};

export const create = mutation({
  args: profileFields,
  handler: async (ctx, args) => {
    const now = Date.now();

    return ctx.db.insert("studentProfiles", {
      ...args,
      created_at: now,
      updated_at: now
    });
  }
});

export const listByHomeHost = query({
  args: {
    home_university: v.string(),
    host_university: v.string()
  },
  handler: async (ctx, args) =>
    ctx.db
      .query("studentProfiles")
      .withIndex("by_home_host", (q) =>
        q.eq("home_university", args.home_university).eq("host_university", args.host_university)
      )
      .collect()
});
