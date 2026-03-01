"use client";

import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { UploadArea } from "@/components/features/UploadArea";
import { Dashboard } from "@/components/features/Dashboard";
import { Loader2 } from "lucide-react";

export default function Home() {
  const [targetState, setTargetState] = useState<'upload' | 'loading' | 'dashboard'>('upload');

  const handleUpload = () => {
    setTargetState('loading');
    setTimeout(() => {
      setTargetState('dashboard');
    }, 2500); // Simulate API latency
  };

  return (
    <>
      <Header />
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto space-y-12">

          {targetState === 'upload' && (
            <div className="animate-in fade-in duration-500">
              <div className="text-center space-y-3 pt-6 pb-6">
                <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-zinc-100">
                  Carbon Impact Engine
                </h1>
                <p className="text-sm text-zinc-400 max-w-lg mx-auto">
                  Upload your receipt to extract items and accurately calculate total carbon footprint based on emission factors.
                </p>
              </div>
              <div onClick={handleUpload}>
                <UploadArea />
              </div>
            </div>
          )}

          {targetState === 'loading' && (
            <div className="min-h-[400px] flex flex-col items-center justify-center space-y-4 animate-in fade-in duration-500">
              <Loader2 className="w-8 h-8 animate-spin text-zinc-500" />
              <div className="space-y-1 text-center">
                <h2 className="text-sm font-medium text-zinc-300">
                  Processing Receipt Data
                </h2>
                <p className="text-xs text-zinc-600 font-mono">Running extraction via LLM & calculating metrics...</p>
              </div>
            </div>
          )}

          {targetState === 'dashboard' && (
            <Dashboard />
          )}

        </div>
      </main>
    </>
  );
}
