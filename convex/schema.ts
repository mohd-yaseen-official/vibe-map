import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    clerkId: v.string(),
    githubUsername: v.string(),
    githubAvatar: v.optional(v.string()),
    email: v.optional(v.string()),
  }).index("by_clerk_id", ["clerkId"]),

  repos: defineTable({
    userId: v.id("users"),
    githubRepoId: v.string(),
    name: v.string(),
    fullName: v.string(),
    isPrivate: v.boolean(),
    lastScannedAt: v.optional(v.number()),
    webhookId: v.optional(v.number()),
  })
    .index("by_user", ["userId"])
    .index("by_github_id", ["githubRepoId"]),

  maps: defineTable({
    repoId: v.id("repos"),
    mapData: v.any(),
    fileCount: v.optional(v.number()),
    generatedAt: v.number(),
  }).index("by_repo", ["repoId"]),

  navigatorQueries: defineTable({
    repoId: v.id("repos"),
    query: v.string(),
    response: v.any(),
    createdAt: v.number(),
  }).index("by_repo", ["repoId"]),
});
