"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";

export const Input = forwardRef(function Input({ className, type = "text", error, ...props }, ref) {
  return (
    <input
      ref={ref}
      type={type}
      className={cn(
        "input input-bordered w-full",
        "bg-base-200 border-base-300 text-base-content placeholder-base-content/40",
        "focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        error && "input-error border-error focus:ring-error",
        className
      )}
      {...props}
    />
  );
});

Input.displayName = "Input";