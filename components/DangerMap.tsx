import { AlertTriangle, GitPullRequest } from "lucide-react";

export function DangerMap({ moduleName, connections, riskFlags }: { moduleName: string, connections: string[], riskFlags: any[] }) {
  const flags = riskFlags?.filter(r => r.location.includes(moduleName)) || [];

  return (
    <div className="bg-slate-900/50 rounded-lg p-4 mt-3">
      {flags.length > 0 && (
        <div className="mb-4">
          <h4 className="text-xs font-semibold text-red-400 uppercase tracking-wider mb-2 flex items-center gap-1">
            <AlertTriangle className="w-3 h-3" /> Risk Flags
          </h4>
          <ul className="space-y-2">
            {flags.map((flag, i) => (
              <li key={i} className="text-xs text-slate-300">
                <span className="font-medium text-slate-100">{flag.description}</span> — {flag.suggestion}
              </li>
            ))}
          </ul>
        </div>
      )}

      {connections && connections.length > 0 && (
        <div>
          <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
            <GitPullRequest className="w-3 h-3" /> Connects To
          </h4>
          <div className="flex flex-wrap gap-2">
            {connections.map((conn, i) => (
              <span key={i} className="text-xs bg-slate-800 text-slate-300 px-2 py-1 rounded border border-slate-700">
                {conn}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
