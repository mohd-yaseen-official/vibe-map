import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const upsert = mutation({
  args: {
    repoId: v.id("repos"),
    mapData: v.any(),
    fileCount: v.optional(v.number()),
    generatedAt: v.number(),
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query("maps")
      .withIndex("by_repo", (q) => q.eq("repoId", args.repoId))
      .first();

    if (existing) {
      return await ctx.db.patch(existing._id, args);
    }
    return await ctx.db.insert("maps", args);
  },
});

export const getByRepoId = query({
  args: { repoId: v.id("repos") },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("maps")
      .withIndex("by_repo", (q) => q.eq("repoId", args.repoId))
      .first();
  },
});
