import Link from "next/link";
import { BookOpen, Map as MapIcon, ShieldAlert } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center">
      <div className="max-w-3xl">
        <div className="flex justify-center mb-6">
          <div className="bg-purple-600/20 p-4 rounded-2xl border border-purple-500/30">
            <MapIcon className="w-16 h-16 text-purple-400" />
          </div>
        </div>
        
        <h1 className="text-5xl font-bold mb-6 tracking-tight">
          The Owner's Manual for Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">AI-Generated Code</span>
        </h1>
        
        <p className="text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl mx-auto">
          VibeMap scans your entire codebase and produces a living, plain-English map of what it does, how it connects, and exactly where to add new features.
        </p>
        
        <Link 
          href="/dashboard"
          className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-500 text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-lg shadow-purple-900/20 hover:shadow-purple-900/40"
        >
          <BookOpen className="w-5 h-5" />
          Map My Codebase
        </Link>
        
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          <Feature 
            title="Plain-English Architecture"
            description="Understand what your app does and how data flows through it in simple terms."
          />
          <Feature 
            title="Feature Navigator"
            description="Tell VibeMap what you want to add. It tells you exactly which files to open and what to write."
          />
          <Feature 
            title="Time Bomb Detector"
            description="Identify fragile code, duplicate logic, and unindexed queries before they break."
          />
        </div>
      </div>
    </div>
  );
}

function Feature({ title, description }: { title: string, description: string }) {
  return (
    <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700/50">
      <h3 className="font-bold text-lg text-slate-100 mb-2">{title}</h3>
      <p className="text-slate-400 leading-relaxed">{description}</p>
    </div>
  );
}
