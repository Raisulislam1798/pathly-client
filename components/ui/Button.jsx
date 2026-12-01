"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";

export const Button = forwardRef(function Button({
  className,
  variant = "primary",
  size = "md",
  color,
  loading,
  disabled,
  children,
  ...props
}, ref) {
  const baseStyles = "btn font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-base-100";

  const variantStyles = {
    primary: "btn-primary",
    secondary: "btn-secondary",
    accent: "btn-accent",
    ghost: "btn-ghost",
    outline: "btn-outline",
    error: "btn-error",
    success: "btn-success",
    warning: "btn-warning",
    info: "btn-info",
  };

  const sizeStyles = {
    xs: "btn-xs",
    sm: "btn-sm",
    md: "btn-md",
    lg: "btn-lg",
    xl: "btn-xl",
  };

  const colorStyles = {
    primary: "btn-primary",
    secondary: "btn-secondary",
    accent: "btn-accent",
    error: "btn-error",
    success: "btn-success",
    warning: "btn-warning",
    info: "btn-info",
    ghost: "btn-ghost",
  };

  const isDisabled = disabled || loading;

  return (
    <button
      ref={ref}
      className={cn(
        baseStyles,
        variantStyles[variant] || variantStyles.primary,
        sizeStyles[size] || sizeStyles.md,
        color ? colorStyles[color] : "",
        isDisabled && "opacity-50 cursor-not-allowed",
        className
      )}
      disabled={isDisabled}
      {...props}
    >
      {loading && (
        <svg className="animate-spin -ml-1 mr-2 h-4 w-4" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      )}
      {children}
    </button>
  );
});

Button.displayName = "Button";