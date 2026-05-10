"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Book, Lock, Unlock, Loader2 } from "lucide-react";

type Repo = {
  id: string;
  name: string;
  fullName: string;
  isPrivate: boolean;
  updatedAt: string;
};

export function RepoSelector() {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    fetch("/api/repos")
      .then(async (res) => {
        if (!res.ok) {
          if (res.status === 400) {
            setError("No GitHub token found. Please reconnect your GitHub account.");
          } else {
            setError("Failed to fetch repositories.");
          }
          return null;
        }
        return res.json();
      })
      .then((data) => {
        if (data?.repos) setRepos(data.repos);
      })
      .catch((err) => {
        console.error(err);
        setError("Network error while fetching repositories.");
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-slate-400">
        <Loader2 className="w-8 h-8 animate-spin mb-4" />
        <p>Loading your repositories...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-900/20 border border-red-500/50 rounded-lg p-6 text-center max-w-lg mx-auto">
        <p className="text-red-400 mb-4">{error}</p>
        <button 
          onClick={() => router.push('/sign-in')} 
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded font-medium transition-colors"
        >
          Reconnect GitHub
        </button>
      </div>
    );
  }

  if (repos.length === 0) {
    return (
      <div className="text-center py-20 text-slate-400">
        <Book className="w-12 h-12 mx-auto mb-4 opacity-50" />
        <p>No repositories found.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {repos.map((repo) => (
        <button
          key={repo.id}
          onClick={() => router.push(`/map/${encodeURIComponent(repo.fullName)}`)}
          className="bg-slate-800 border border-slate-700 hover:border-purple-500 hover:bg-slate-800/80 p-5 rounded-xl text-left transition-all duration-200 group flex flex-col h-full"
        >
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-semibold text-lg text-slate-100 truncate group-hover:text-purple-400 transition-colors">
              {repo.name}
            </h3>
            {repo.isPrivate ? (
              <Lock className="w-4 h-4 text-slate-500 flex-shrink-0" />
            ) : (
              <Unlock className="w-4 h-4 text-slate-500 flex-shrink-0" />
            )}
          </div>
          <p className="text-slate-400 text-sm mb-4 truncate">{repo.fullName}</p>
          <div className="mt-auto text-xs text-slate-500">
            Updated {new Date(repo.updatedAt).toLocaleDateString()}
          </div>
        </button>
      ))}
    </div>
  );
}
