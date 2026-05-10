import { auth, clerkClient } from "@clerk/nextjs/server";
import { Octokit } from "@octokit/rest";

export async function GET() {
  const { userId } = auth();
  if (!userId) return new Response("Unauthorized", { status: 401 });

  try {
    // Get the GitHub OAuth access token from Clerk
    const client = await clerkClient();
    const clerkUser = await client.users.getUserOauthAccessToken(
      userId,
      "oauth_github"
    );

    const githubAccessToken = clerkUser.data[0]?.token;
    if (!githubAccessToken) {
      return new Response("No GitHub token found", { status: 400 });
    }

    // Now use it with Octokit
    const octokit = new Octokit({ auth: githubAccessToken });
    
    const { data: repos } = await octokit.rest.repos.listForAuthenticatedUser({
      sort: 'updated',
      per_page: 100,
    });
    
    const mappedRepos = repos.map((repo) => ({
      id: repo.id.toString(),
      name: repo.name,
      fullName: repo.full_name,
      isPrivate: repo.private,
      updatedAt: repo.updated_at,
    }));
    
    return Response.json({ repos: mappedRepos });
  } catch (error) {
    console.error('Error fetching repos:', error);
    return new Response("Failed to fetch repos", { status: 500 });
  }
}
