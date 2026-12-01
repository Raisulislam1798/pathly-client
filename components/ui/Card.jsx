"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";

export const Card = forwardRef(function Card({ className, children, ...props }, ref) {
  return (
    <div
      ref={ref}
      className={cn(
        "card card-primary",
        "bg-base-100 border border-base-300 rounded-xl shadow-sm",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
});

Card.displayName = "Card";

export const CardBody = forwardRef(function CardBody({ className, children, ...props }, ref) {
  return (
    <div
      ref={ref}
      className={cn("card-body p-6", className)}
      {...props}
    >
      {children}
    </div>
  );
});

CardBody.displayName = "CardBody";

export const CardHeader = forwardRef(function CardHeader({ className, children, ...props }, ref) {
  return (
    <div
      ref={ref}
      className={cn("card-header p-6 border-b border-base-300", className)}
      {...props}
    >
      {children}
    </div>
  );
});

CardHeader.displayName = "CardHeader";

export const CardFooter = forwardRef(function CardFooter({ className, children, ...props }, ref) {
  return (
    <div
      ref={ref}
      className={cn("card-footer p-6 border-t border-base-300", className)}
      {...props}
    >
      {children}
    </div>
  );
});

CardFooter.displayName = "CardFooter";