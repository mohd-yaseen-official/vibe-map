import { Activity } from "lucide-react";

export function HealthScore({ score }: { score: any }) {
  if (!score) return null;

  const getColor = (s: number) => {
    if (s >= 80) return "text-green-500";
    if (s >= 50) return "text-yellow-500";
    return "text-red-500";
  };

  const getStroke = (s: number) => {
    if (s >= 80) return "stroke-green-500";
    if (s >= 50) return "stroke-yellow-500";
    return "stroke-red-500";
  };

  return (
    <div className="bg-slate-800 p-5 rounded-xl border border-slate-700 flex flex-col justify-between h-full">
      <div className="flex items-center gap-2 mb-4">
        <Activity className="w-5 h-5 text-purple-400" />
        <h3 className="font-semibold">Health Score</h3>
      </div>
      
      <div className="flex items-center justify-between mb-4">
        <div className="relative w-24 h-24 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
            <path
              className="stroke-slate-700"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              strokeWidth="3"
            />
            <path
              className={`${getStroke(score.overall)}`}
              strokeDasharray={`${score.overall}, 100`}
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              strokeWidth="3"
            />
          </svg>
          <span className={`absolute text-2xl font-bold ${getColor(score.overall)}`}>{score.overall}</span>
        </div>

        <div className="flex-1 ml-6 space-y-2">
          <ScoreRow label="Security" value={score.security} />
          <ScoreRow label="Maintainability" value={score.maintainability} />
          <ScoreRow label="Complexity" value={score.complexity} />
        </div>
      </div>
      <p className="text-xs text-slate-400 mt-2">{score.explanation}</p>
    </div>
  );
}

function ScoreRow({ label, value }: { label: string, value: number }) {
  const getColor = (s: number) => {
    if (s >= 80) return "bg-green-500";
    if (s >= 50) return "bg-yellow-500";
    return "bg-red-500";
  };
  return (
    <div className="flex items-center text-xs">
      <span className="w-24 text-slate-400">{label}</span>
      <div className="flex-1 bg-slate-700 h-2 rounded-full overflow-hidden">
        <div className={`h-full ${getColor(value)}`} style={{ width: `${value}%` }} />
      </div>
      <span className="w-8 text-right font-medium">{value}</span>
    </div>
  );
}
