import { auth, clerkClient } from "@clerk/nextjs/server";
import { ConvexHttpClient } from "convex/browser";
import { api } from "@/convex/_generated/api";

const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

export async function POST(req: Request) {
  try {
    const { userId } = auth();
    if (!userId) return new Response("Unauthorized", { status: 401 });

    const { repoFullName, githubRepoId, name, isPrivate } = await req.json();

    // Get GitHub Token
    const client = await clerkClient();
    const clerkUser = await client.users.getUserOauthAccessToken(
      userId,
      "oauth_github"
    );
    const githubToken = clerkUser.data[0]?.token;
    if (!githubToken) {
      return new Response("No GitHub token found", { status: 400 });
    }

    // 1. Get or create the repo in Convex using the Convex HTTP Client
    // We pass the JWT token to authenticate the convex call
    const token = await auth().getToken({ template: "convex" });
    if (token) {
      convex.setAuth(token);
    }

    const repoId = await convex.mutation(api.repos.getOrCreate, {
      githubRepoId,
      name,
      fullName: repoFullName,
      isPrivate,
    });

    // 2. Trigger the generateMap action and wait for it
    await convex.action(api.generateMap.generateMap, {
      repoId,
      repoFullName,
      githubToken,
    });

    return Response.json({ success: true, repoId });
  } catch (error) {
    console.error("Error in generate API:", error);
    return new Response("Internal Server Error", { status: 500 });
  }
}
