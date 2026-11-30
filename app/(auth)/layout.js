"use client";

import { Suspense } from "react";

export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen">
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="skeleton h-8 w-32 rounded"></div></div>}>
        {children}
      </Suspense>
    </div>
  );
}