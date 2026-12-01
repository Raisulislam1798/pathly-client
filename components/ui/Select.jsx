"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";

export const Select = forwardRef(function Select({ className, options, ...props }, ref) {
  return (
    <select
      ref={ref}
      className={cn(
        "select select-bordered w-full",
        "bg-base-200 border-base-300 text-base-content",
        "focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        className
      )}
      {...props}
    >
      {options.map((opt, idx) => (
        <option key={idx} value={opt.value}>{opt.label}</option>
      ))}
    </select>
  );
});

Select.displayName = "Select";