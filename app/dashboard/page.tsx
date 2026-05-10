import { RepoSelector } from "@/components/RepoSelector";

export default function DashboardPage() {
  return (
    <div className="container mx-auto p-6 pt-12">
      <h1 className="text-3xl font-bold mb-2">Select a Repository</h1>
      <p className="text-slate-400 mb-8">Choose a codebase to map. VibeMap will scan the repository and build an interactive map.</p>
      <RepoSelector />
    </div>
  );
}
