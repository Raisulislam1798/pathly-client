"use client";

import { cn } from "@/lib/utils";

export function EmptyState({ icon: Icon, title, description, action, className }) {
  return (
    <div className={cn("flex flex-col items-center justify-center py-16 px-4 text-center", className)}>
      {Icon && (
        <div className="text-base-content/20 mb-4 w-16 h-16">
          <Icon className="w-full h-full" />
        </div>
      )}
      <h3 className="text-lg font-semibold text-base-content mb-2">{title}</h3>
      <p className="text-base-content/60 mb-6 max-w-sm">{description}</p>
      {action && (
        <button className="btn btn-primary" onClick={action.onClick}>
          {action.label}
        </button>
      )}
    </div>
  );
}