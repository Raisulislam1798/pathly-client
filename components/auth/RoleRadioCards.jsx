"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export function RoleRadioCards({ value, onChange, error }) {
  const roles = [
    { value: "seeker", label: "I'm looking for a job", description: "Find and apply to jobs" },
    { value: "recruiter", label: "I want to hire", description: "Post jobs and manage applicants" },
  ];

  return (
    <div className="space-y-3">
      {roles.map(role => (
        <label key={role.value} className={cn(
          "relative cursor-pointer",
          "p-4 rounded-xl border-2 transition-all",
          value === role.value
            ? "border-primary bg-primary/5"
            : "border-border hover:border-primary/50 hover:bg-base-200/50"
        )}>
          <input
            type="radio"
            name="role"
            value={role.value}
            checked={value === role.value}
            onChange={(e) => onChange(e.target.value)}
            className="sr-only"
          />
          <div className="flex items-start gap-3">
            <div className={cn(
              "w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0",
              value === role.value ? "bg-primary text-primary-content" : "bg-base-300 text-base-content/60"
            )}>
              {role.value === "seeker" ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
              )}
            </div>
            <div className="flex-1">
              <h4 className="font-medium text-base-content">{role.label}</h4>
              <p className="text-sm text-base-content/60">{role.description}</p>
            </div>
            {value === role.value && (
              <div className="absolute top-2 right-2 w-5 h-5 bg-primary text-primary-content rounded-full flex items-center justify-center text-xs">
                ✓
              </div>
            )}
          </div>
        </label>
      ))}
      {error && <p className="text-error text-sm mt-2">{error}</p>}
    </div>
  );
}