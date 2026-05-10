"use client";

import { Share2 } from "lucide-react";
import html2canvas from "html2canvas";
import { useState } from "react";

export function ShareCard({ repoFullName }: { repoFullName: string }) {
  const [sharing, setSharing] = useState(false);

  const handleShare = async () => {
    setSharing(true);
    try {
      await document.fonts.ready; // Wait for Inter to load completely as requested
      const element = document.getElementById("vibe-map-snapshot");
      if (element) {
        const canvas = await html2canvas(element, {
          backgroundColor: "#0F172A",
          scale: 2,
        });
        
        const dataUrl = canvas.toDataURL("image/png");
        const link = document.createElement("a");
        link.download = `${repoFullName.replace("/", "-")}-vibemap.png`;
        link.href = dataUrl;
        link.click();
      }
    } catch (err) {
      console.error("Failed to generate snapshot", err);
    } finally {
      setSharing(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-purple-900/40 to-slate-800 p-5 rounded-xl border border-purple-500/30 flex flex-col items-center justify-center text-center h-full">
      <h3 className="font-semibold mb-2">Share your map</h3>
      <p className="text-sm text-slate-400 mb-4">
        Generate a beautiful snapshot of your codebase architecture to share with your team or on social media.
      </p>
      <button 
        onClick={handleShare}
        disabled={sharing}
        className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-medium transition-colors disabled:opacity-50"
      >
        <Share2 className="w-4 h-4" />
        {sharing ? "Generating..." : "Generate Snapshot"}
      </button>
    </div>
  );
}
