"use client";

import { Suspense } from "react";
import { Providers } from "@/components/providers/Providers";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SkeletonJobCard } from "@/components/ui/Skeletons";

export default function PublicLayout({ children }) {
  return (
    <Providers>
      <div className="min-h-screen flex flex-col bg-base-100">
        <Navbar />
        <main className="flex-1">
          <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-8"><SkeletonJobCard /><SkeletonJobCard /><SkeletonJobCard /></div>}>
            {children}
          </Suspense>
        </main>
        <Footer />
      </div>
    </Providers>
  );
}