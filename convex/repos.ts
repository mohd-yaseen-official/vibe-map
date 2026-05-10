import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const getOrCreate = mutation({
  args: {
    githubRepoId: v.string(),
    name: v.string(),
    fullName: v.string(),
    isPrivate: v.boolean(),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Unauthorized");

    let user = await ctx.db
      .query("users")
      .withIndex("by_clerk_id", (q) => q.eq("clerkId", identity.subject))
      .first();

    if (!user) {
      const userId = await ctx.db.insert("users", {
        clerkId: identity.subject,
        githubUsername: identity.nickname || identity.name || "Unknown",
        githubAvatar: identity.pictureUrl,
        email: identity.email,
      });
      user = (await ctx.db.get(userId))!;
    }

    const existing = await ctx.db
      .query("repos")
      .withIndex("by_github_id", (q) => q.eq("githubRepoId", args.githubRepoId))
      .first();

    if (existing) {
      return existing._id;
    }

    return await ctx.db.insert("repos", {
      userId: user._id,
      ...args,
    });
  },
});

export const getByFullName = query({
  args: { fullName: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("repos")
      .filter((q) => q.eq(q.field("fullName"), args.fullName))
      .first();
  },
});
