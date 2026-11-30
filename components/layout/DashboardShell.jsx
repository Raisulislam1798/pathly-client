"use client";

import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";

export function DashboardShell({ children }) {
  return (
    <div className="min-h-screen flex bg-base-100">
      <Sidebar />
      <div className="flex-1 lg:ml-0 min-w-0 flex flex-col">
        <Topbar />
        <main className="flex-1 p-4 lg:p-8 overflow-auto">
          <div className="max-w-7xl mx-auto w-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}