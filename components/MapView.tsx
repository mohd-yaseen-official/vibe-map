"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { HealthScore } from "./HealthScore";
import { DangerMap } from "./DangerMap";
import { ShareCard } from "./ShareCard";

export function MapView({ repoFullName }: { repoFullName: string }) {
  const repo = useQuery(api.repos.getByFullName, { fullName: repoFullName });
  const mapData = useQuery(api.maps.getByRepoId, repo ? { repoId: repo._id } : "skip");
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Trigger generation if either the repo doesn't exist OR the map doesn't exist
    if ((repo === null || mapData === null) && !isGenerating && !error) {
      triggerGeneration();
    }
  }, [repo, mapData, isGenerating, error]);

  const triggerGeneration = async () => {
    setIsGenerating(true);
    setError(null);
    try {
      const [owner, name] = repoFullName.split('/');
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          repoFullName,
          githubRepoId: repoFullName, // simplified for MVP
          name,
          isPrivate: false, // simplified
        }),
      });
      if (!res.ok) throw new Error("Failed to start generation");
    } catch (e: any) {
      setError(e.message);
      setIsGenerating(false);
    }
  };

  if (error) {
    return (
      <div className="bg-red-900/20 p-6 rounded-lg text-center border border-red-500/50">
        <p className="text-red-400 mb-4">{error}</p>
        <button onClick={triggerGeneration} className="px-4 py-2 bg-slate-800 rounded hover:bg-slate-700">Retry</button>
      </div>
    );
  }

  if (!mapData || !mapData.mapData) {
    return (
      <div className="flex flex-col items-center justify-center p-12 bg-slate-800/50 rounded-xl border border-slate-700 h-64">
        <Loader2 className="w-10 h-10 animate-spin text-purple-500 mb-4" />
        <h3 className="text-xl font-semibold mb-2">Building your map...</h3>
        <p className="text-slate-400 text-sm">Reading files and finding the structure.</p>
      </div>
    );
  }

  const { summary, modules, riskFlags, healthScore } = mapData.mapData;

  return (
    <div className="space-y-6" id="vibe-map-snapshot">
      <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
        <h2 className="text-xl font-bold mb-3">Overview</h2>
        <p className="text-slate-300 leading-relaxed">{summary}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <HealthScore score={healthScore} />
        <ShareCard repoFullName={repoFullName} />
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold">Architecture Modules</h2>
        <div className="grid gap-4">
          {modules?.map((mod: any, i: number) => (
            <div key={i} className="bg-slate-800 p-5 rounded-xl border border-slate-700 hover:border-purple-500 transition-colors">
              <h3 className="font-semibold text-lg text-purple-400 mb-2">{mod.name}</h3>
              <p className="text-sm text-slate-300 mb-3">{mod.purpose}</p>
              <div className="text-xs text-slate-500 mb-3">
                <span className="font-medium text-slate-400">Path:</span> {mod.path}
              </div>
              <DangerMap moduleName={mod.name} connections={mod.connectsTo} riskFlags={riskFlags} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
