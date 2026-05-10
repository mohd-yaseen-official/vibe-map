import { MapView } from "@/components/MapView";
import { FeatureNavigator } from "@/components/FeatureNavigator";

export default function MapPage({ params }: { params: { repoId: string } }) {
  const repoFullName = decodeURIComponent(params.repoId);

  return (
    <div className="container mx-auto p-6 pt-8">
      <div className="mb-6 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold mb-2">Codebase Map</h1>
          <p className="text-slate-400">{repoFullName}</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          <FeatureNavigator repoFullName={repoFullName} />
        </div>
        <div>
          <MapView repoFullName={repoFullName} />
        </div>
      </div>
    </div>
  );
}
