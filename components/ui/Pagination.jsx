"use client";

import { cn } from "@/lib/utils";

export function Pagination({ currentPage, totalPages, onPageChange, showPages = 3 }) {
  if (totalPages <= 1) return null;

  const pages = [];
  const start = Math.max(1, currentPage - Math.floor(showPages / 2));
  const end = Math.min(totalPages, start + showPages - 1);

  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  return (
    <div className="flex items-center justify-center gap-2 mt-6">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="btn btn-ghost btn-sm"
        aria-label="Previous page"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/></svg>
      </button>

      {start > 1 && (
        <>
          <button onClick={() => onPageChange(1)} className={cn("btn btn-ghost btn-sm", currentPage === 1 && "btn-primary")}>1</button>
          {start > 2 && <span className="px-2 text-base-content/40">...</span>}
        </>
      )}

      {pages.map(page => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={cn("btn btn-ghost btn-sm min-w-[40px]", currentPage === page && "btn-primary")}
        >
          {page}
        </button>
      ))}

      {end < totalPages && (
        <>
          {end < totalPages - 1 && <span className="px-2 text-base-content/40">...</span>}
          <button onClick={() => onPageChange(totalPages)} className={cn("btn btn-ghost btn-sm", currentPage === totalPages && "btn-primary")}>{totalPages}</button>
        </>
      )}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="btn btn-ghost btn-sm"
        aria-label="Next page"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>
      </button>
    </div>
  );
}