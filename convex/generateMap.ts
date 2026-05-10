

import { action } from "./_generated/server";
import { v } from "convex/values";
import { api } from "./_generated/api";
import { GoogleGenAI } from "@google/genai";
import { Octokit } from "@octokit/rest";
import { fetchRepoContents } from "./github";
import { buildMapPrompt } from "./genai";

export const generateMap = action({
  args: {
    repoId: v.id("repos"),
    repoFullName: v.string(),
    githubToken: v.string(),
  },
  handler: async (ctx, { repoId, repoFullName, githubToken }) => {
    // 1. Fetch repo contents
    const octokit = new Octokit({ auth: githubToken });
    const { contents, fileCount } = await fetchRepoContents(octokit, repoFullName);

    // 2. Generate map via Google GenAI
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: buildMapPrompt(repoFullName, contents),
    });

    // 3. Parse and store result
    const rawText = response.text || "{}";
    // Basic cleanup of markdown JSON blocks if present
    const cleaned = rawText.replace(/```json|```/g, "").trim();
    const mapData = JSON.parse(cleaned);

    await ctx.runMutation(api.maps.upsert, {
      repoId,
      mapData,
      fileCount,
      generatedAt: Date.now(),
    });

    return { success: true };
  },
});
