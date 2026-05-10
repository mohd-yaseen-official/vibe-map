"use client";

import { useState } from "react";
import { Search, Loader2, FileCode2, AlertCircle } from "lucide-react";

export function FeatureNavigator({ repoFullName }: { repoFullName: string }) {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/navigate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ repoFullName, query }),
      });

      if (!res.ok) throw new Error("Failed to get navigation instructions");
      const data = await res.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden flex flex-col h-full">
      <div className="p-6 border-b border-slate-700 bg-slate-800/80">
        <h2 className="text-xl font-bold mb-2">Feature Navigator</h2>
        <p className="text-slate-400 text-sm mb-4">Tell VibeMap what you want to add, and it will tell you exactly where to make the change.</p>
        
        <form onSubmit={handleSearch} className="relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder='e.g., "I want to add a dark mode toggle"'
            className="w-full bg-slate-900 border border-slate-600 rounded-lg py-3 pl-10 pr-4 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
          />
          <Search className="w-5 h-5 text-slate-500 absolute left-3 top-3.5" />
          <button
            type="submit"
            disabled={loading || !query.trim()}
            className="absolute right-2 top-2 bg-purple-600 hover:bg-purple-700 disabled:bg-slate-700 disabled:text-slate-500 text-white px-3 py-1.5 rounded font-medium text-sm transition-colors"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Navigate"}
          </button>
        </form>
      </div>

      <div className="p-6 flex-1 bg-slate-900/30 overflow-auto">
        {error && (
          <div className="text-red-400 bg-red-900/20 p-4 rounded-lg text-sm border border-red-500/30">
            {error}
          </div>
        )}

        {!result && !loading && !error && (
          <div className="text-center text-slate-500 py-10">
            <Search className="w-10 h-10 mx-auto mb-3 opacity-20" />
            <p>Ask a question to get started.</p>
          </div>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center py-12 text-slate-400">
            <Loader2 className="w-8 h-8 animate-spin text-purple-500 mb-4" />
            <p>Analyzing codebase...</p>
          </div>
        )}

        {result && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-slate-200 mb-2">Summary</h3>
              <p className="text-slate-300 text-sm leading-relaxed">{result.summary}</p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-slate-200 mb-3">Step-by-Step Instructions</h3>
              <div className="space-y-4">
                {result.files?.sort((a: any, b: any) => a.order - b.order).map((file: any, i: number) => (
                  <div key={i} className="bg-slate-800 border border-slate-700 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="bg-purple-900/50 text-purple-300 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0">
                        {file.order}
                      </div>
                      <code className="text-sm text-purple-300 bg-purple-900/20 px-2 py-0.5 rounded flex items-center gap-1.5 break-all">
                        <FileCode2 className="w-3.5 h-3.5" />
                        {file.path}
                      </code>
                    </div>
                    <p className="text-slate-300 text-sm pl-8">{file.action}</p>
                  </div>
                ))}
              </div>
            </div>

            {result.warnings && result.warnings.length > 0 && (
              <div className="bg-yellow-900/20 border border-yellow-700/50 rounded-lg p-4">
                <h4 className="text-yellow-400 text-sm font-semibold mb-2 flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4" /> Gotchas & Warnings
                </h4>
                <ul className="list-disc list-inside text-sm text-slate-300 space-y-1">
                  {result.warnings.map((warn: string, i: number) => (
                    <li key={i}>{warn}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
