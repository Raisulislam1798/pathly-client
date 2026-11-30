"use client";

import { cn } from "@/lib/utils";

export function SkillTags({ skills, maxVisible = 4, className }) {
  if (!skills || skills.length === 0) return null;

  const visible = skills.slice(0, maxVisible);
  const remaining = skills.length - maxVisible;

  return (
    <div className={cn("flex flex-wrap gap-1.5", className)}>
      {visible.map((skill, i) => (
        <span key={i} className="badge badge-xs badge-neutral">{skill}</span>
      ))}
      {remaining > 0 && (
        <span className="badge badge-xs badge-neutral">+{remaining}</span>
      )}
    </div>
  );
}