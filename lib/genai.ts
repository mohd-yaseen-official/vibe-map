import { GoogleGenAI } from "@google/genai";

export const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

export function buildMapPrompt(repoName: string, fileContents: string): string {
  return `You are VibeMap. You read AI-generated codebases and explain them in plain English to non-technical builders.

Repository: ${repoName}

RULES:
- Plain English only. No jargon without explanation.
- Assume the reader used AI to build this and doesn't understand it deeply.
- Name specific files and line numbers where relevant.
- Be honest about what is fragile or risky.
- Output ONLY valid JSON. No markdown. No prose outside the JSON.

Output exactly this structure:
{
  "summary": "One paragraph: what this app does and who it is for",
  "modules": [
    {
      "name": "Module name",
      "path": "/path/to/folder",
      "purpose": "What this does in plain English",
      "keyFiles": ["file1.ts", "file2.ts"],
      "connectsTo": ["other module names"]
    }
  ],
  "riskFlags": [
    {
      "severity": "high | medium | low",
      "location": "file path or module name",
      "description": "What the risk is in plain English",
      "suggestion": "What to do about it"
    }
  ],
  "healthScore": {
    "overall": 0,
    "security": 0,
    "maintainability": 0,
    "complexity": 0,
    "testCoverage": 0,
    "explanation": "One sentence explaining the score"
  }
}

File contents:
${fileContents}`;
}

export function buildNavigatorPrompt(userQuery: string, storedMap: any): string {
  return `You are VibeMap's Feature Navigator. You know this codebase completely.

Codebase map:
${JSON.stringify(storedMap, null, 2)}

The user wants to: ${userQuery}

Respond in plain English. Tell them:
1. Exactly which files to open (full paths)
2. What to change in each file
3. What order to do it in
4. Any gotchas or things that might break

Be specific. Under 200 words. Write like a senior dev pair-programming with them.

Output ONLY valid JSON:
{
  "files": [
    {
      "path": "/path/to/file",
      "action": "What to do here in plain English",
      "order": 1
    }
  ],
  "summary": "Plain English summary of the full change",
  "warnings": ["Risk 1", "Risk 2"],
  "complexity": "simple | moderate | complex"
}`;
}
