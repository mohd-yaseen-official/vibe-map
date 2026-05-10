import { auth } from "@clerk/nextjs/server";
import { ConvexHttpClient } from "convex/browser";
import { api } from "@/convex/_generated/api";
import { GoogleGenAI } from "@google/genai";
import { buildNavigatorPrompt } from "@/lib/genai";

const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

export async function POST(req: Request) {
  try {
    const { userId } = auth();
    if (!userId) return new Response("Unauthorized", { status: 401 });

    const { repoFullName, query } = await req.json();

    // Fetch the map from Convex
    const repo = await convex.query(api.repos.getByFullName, { fullName: repoFullName });
    if (!repo) return new Response("Repo not found", { status: 404 });

    const mapData = await convex.query(api.maps.getByRepoId, { repoId: repo._id });
    if (!mapData) return new Response("Map not found", { status: 404 });

    // Call GenAI
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: buildNavigatorPrompt(query, mapData.mapData),
    });

    const rawText = response.text || "{}";
    const cleaned = rawText.replace(/```json|```/g, "").trim();
    const result = JSON.parse(cleaned);

    return Response.json(result);
  } catch (error) {
    console.error("Error in navigator API:", error);
    return new Response("Internal Server Error", { status: 500 });
  }
}
