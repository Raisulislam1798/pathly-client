"use client";

import { SALARY_FORMAT } from "@/lib/constants";

export function SalaryText({ min, max, currency = "USD", className }) {
  return (
    <span className={className}>
      {SALARY_FORMAT(min, max, currency)} / yr
    </span>
  );
}