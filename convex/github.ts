import { Octokit } from "@octokit/rest";

const SKIP = [
  'node_modules', '.git', 'dist', 'build', '.next', '__pycache__',
  'package-lock.json', 'yarn.lock', 'pnpm-lock.yaml', '.env',
  '.min.js', '.map', '.png', '.jpg', '.svg', '.ico', '.woff'
];

const MAX_FILES = 50;
const MAX_CHARS = 320000; // ~80k tokens at ~4 chars/token

export async function fetchRepoContents(octokit: Octokit, fullName: string) {
  const [owner, repo] = fullName.split('/');

  const { data: tree } = await octokit.rest.git.getTree({
    owner, repo,
    tree_sha: 'HEAD',
    recursive: 'true',
  });

  const files = tree.tree
    .filter(f => f.type === 'blob' && f.path)
    .filter(f => !SKIP.some(s => f.path!.includes(s)))
    .slice(0, MAX_FILES);

  let totalChars = 0;
  const contents: string[] = [];

  for (const file of files) {
    if (totalChars > MAX_CHARS) break;
    try {
      const { data } = await octokit.rest.repos.getContent({
        owner, repo, path: file.path!,
      });
      if ('content' in data && typeof data.content === 'string') {
        const binaryStr = atob(data.content);
        const bytes = new Uint8Array(binaryStr.length);
        for (let i = 0; i < binaryStr.length; i++) {
          bytes[i] = binaryStr.charCodeAt(i);
        }
        const text = new TextDecoder('utf-8').decode(bytes);
        contents.push(`// FILE: ${file.path}\n${text}`);
        totalChars += text.length;
      }
    } catch {
      // Skip files that can't be read (binary, permissions, etc.)
    }
  }

  return {
    contents: contents.join('\n\n---\n\n'),
    fileCount: files.length,
    truncated: files.length === MAX_FILES,
  };
}
