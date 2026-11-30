"use client";

export function SkeletonCard() {
  return (
    <div className="card card-primary h-full skeleton animate-pulse">
      <div className="card-body">
        <div className="skeleton h-6 w-3/4 mb-2 rounded"></div>
        <div className="skeleton h-4 w-1/2 mb-4 rounded"></div>
        <div className="space-y-2">
          <div className="skeleton h-4 w-full rounded"></div>
          <div className="skeleton h-4 w-5/6 rounded"></div>
          <div className="skeleton h-4 w-4/6 rounded"></div>
        </div>
        <div className="flex gap-2 mt-4">
          <div className="skeleton h-6 w-20 rounded"></div>
          <div className="skeleton h-6 w-20 rounded"></div>
        </div>
      </div>
    </div>
  );
}

export function SkeletonTableRow(cols = 5) {
  return (
    <tr className="skeleton animate-pulse">
      {Array.from({ length: cols }).map((_, i) => (
        <td key={i} className="p-4">
          <div className="skeleton h-4 w-full rounded"></div>
        </td>
      ))}
    </tr>
  );
}

export function SkeletonJobCard() {
  return (
    <div className="card card-primary skeleton animate-pulse">
      <div className="card-body">
        <div className="flex gap-4">
          <div className="skeleton h-12 w-12 rounded-full"></div>
          <div className="flex-1 space-y-2">
            <div className="skeleton h-5 w-3/4 rounded"></div>
            <div className="skeleton h-4 w-1/2 rounded"></div>
            <div className="flex gap-2">
              <div className="skeleton h-5 w-16 rounded"></div>
              <div className="skeleton h-5 w-16 rounded"></div>
            </div>
          </div>
        </div>
        <div className="mt-4 flex gap-2 flex-wrap">
          <div className="skeleton h-5 w-16 rounded"></div>
          <div className="skeleton h-5 w-16 rounded"></div>
          <div className="skeleton h-5 w-16 rounded"></div>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <div className="skeleton h-4 w-24 rounded"></div>
          <div className="skeleton h-10 w-24 rounded"></div>
        </div>
      </div>
    </div>
  );
}

export function SkeletonStatCard() {
  return (
    <div className="card card-primary skeleton animate-pulse">
      <div className="card-body">
        <div className="skeleton h-4 w-1/3 mb-2 rounded"></div>
        <div className="skeleton h-8 w-1/4 mb-2 rounded"></div>
        <div className="skeleton h-4 w-1/2 rounded"></div>
      </div>
    </div>
  );
}