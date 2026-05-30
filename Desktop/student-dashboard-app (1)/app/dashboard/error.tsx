"use client";

import { AlertTriangle, RefreshCw } from "lucide-react";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6 text-center px-4">
      <div className="p-4 rounded-full bg-red-500/20">
        <AlertTriangle className="text-red-400" size={32} />
      </div>
      
      <div className="space-y-2">
        <h2 className="text-xl font-semibold text-foreground">
          Failed to load dashboard
        </h2>
        <p className="text-muted-foreground max-w-md">
          {error.message || "Something went wrong while loading your dashboard data."}
        </p>
      </div>

      <button
        onClick={reset}
        className="flex items-center gap-2 px-6 py-3 bg-violet-600 hover:bg-violet-500 text-white font-medium rounded-lg transition-colors"
      >
        <RefreshCw size={18} />
        Try again
      </button>
    </div>
  );
}
