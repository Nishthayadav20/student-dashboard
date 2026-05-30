import { Suspense } from "react";
import { Sidebar } from "@/components/sidebar/Sidebar";
import { SkeletonGrid } from "@/components/ui/SkeletonCard";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen noise-bg">
      <Sidebar />
      
      <main className="flex-1 p-4 lg:p-6 pb-24 lg:pb-6 relative z-10">
        <Suspense fallback={<SkeletonGrid />}>
          {children}
        </Suspense>
      </main>
    </div>
  );
}
