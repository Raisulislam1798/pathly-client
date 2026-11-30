"use client";

import { getStatusBadgeClass, getStatusLabel } from "@/lib/constants";

export function StatusBadge({ status, size = "md" }) {
  const badgeClass = getStatusBadgeClass(status);
  const label = getStatusLabel(status);
  const sizeClasses = {
    sm: "badge-xs",
    md: "badge-md",
    lg: "badge-lg",
  };
  
  return (
    <span className={`badge ${badgeClass} ${sizeClasses[size]}`}>
      {label}
    </span>
  );
}