"use client";

import { isValidElement, cloneElement } from "react";

export function StatCard({ title, value, icon, trend, trendLabel, color = "primary" }) {
  const renderIcon = () => {
    if (isValidElement(icon)) {
      // icon is already a React element (e.g., <svg />) - clone with className
      return cloneElement(icon, { className: "w-6 h-6" });
    }
    // icon is a component function - render it with className
    return icon ? <icon className="w-6 h-6" /> : null;
  };

  return (
    <div className="card card-primary w-full">
      <div className="card-body">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-base-content/60">{title}</p>
            <p className="text-3xl font-bold text-base-content mt-1">{value}</p>
            {trend && (
              <div className="flex items-center gap-1 mt-2 text-sm">
                <span className={trend.startsWith("+") ? "text-success" : trend.startsWith("-") ? "text-error" : "text-base-content/60"}>
                  {trend}
                </span>
                <span className="text-base-content/50">{trendLabel}</span>
              </div>
            )}
          </div>
          <div className={`bg-${color}/10 text-${color} p-3 rounded-xl`}>
            {renderIcon()}
          </div>
        </div>
      </div>
    </div>
  );
}