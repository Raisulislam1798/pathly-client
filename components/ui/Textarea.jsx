"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";

export const Textarea = forwardRef(function Textarea({ className, error, ...props }, ref) {
  return (
    <textarea
      ref={ref}
      className={cn(
        "textarea textarea-bordered w-full",
        "bg-base-200 border-base-300 text-base-content placeholder-base-content/40",
        "focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        error && "textarea-error border-error focus:ring-error",
        className
      )}
      {...props}
    />
  );
});

Textarea.displayName = "Textarea";