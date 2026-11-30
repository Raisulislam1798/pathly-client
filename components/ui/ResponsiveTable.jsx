"use client";

import { cn } from "@/lib/utils";

export function ResponsiveTable({ columns, data, keyField = "id", renderRow, emptyMessage = "No data available", className }) {
  return (
    <div className={cn("overflow-x-auto", className)}>
      <table className="table table-zebra w-full">
        <thead>
          <tr className="text-left text-base-content/60 text-sm uppercase tracking-wider">
            {columns.map(col => (
              <th key={col.key} className={cn("px-4 py-3", col.className)}>
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="px-4 py-8 text-center text-base-content/50">
                {emptyMessage}
              </td>
            </tr>
          ) : (
            data.map((item, i) => (
              <tr key={item[keyField] || i} className={cn("hover:bg-base-200/50", renderRow && "cursor-pointer")} onClick={() => renderRow?.(item)}>
                {columns.map(col => (
                  <td key={col.key} className={cn("px-4 py-3", col.className)}>
                    {col.render ? col.render(item[col.key], item) : item[col.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export function ResponsiveCardList({ data, renderCard, emptyMessage = "No items", className }) {
  return (
    <div className={cn("space-y-4", className)}>
      {data.length === 0 ? (
        <div className="text-center py-12 text-base-content/50">{emptyMessage}</div>
      ) : (
        data.map((item, i) => (
          <div key={i} className="card card-primary">
            <div className="card-body">{renderCard(item)}</div>
          </div>
        ))
      )}
    </div>
  );
}