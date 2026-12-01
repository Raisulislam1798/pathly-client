"use client";

import { cn } from "@/lib/utils";

export function Badge({ className, children, ...props }) {
  return (
    <span
      className={cn(
        "badge gap-1",
        "text-xs font-medium",
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

export function StatusBadge({ status }) {
  const statusConfig = {
    approved: { label: "Approved", className: "badge-success" },
    pending: { label: "Pending", className: "badge-warning" },
    rejected: { label: "Rejected", className: "badge-error" },
    closed: { label: "Closed", className: "badge-ghost" },
    applied: { label: "Applied", className: "badge-info" },
    reviewing: { label: "Under Review", className: "badge-warning" },
    interviewing: { label: "Interviewing", className: "badge-primary" },
    offered: { label: "Offered", className: "badge-success" },
  };

  const config = statusConfig[status] || { label: status, className: "badge-ghost" };

  return <Badge className={config.className}>{config.label}</Badge>;
}