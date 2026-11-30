"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { JOB_TYPES, CATEGORIES } from "@/lib/constants";

export function JobFilters({ 
  search, 
  setSearch, 
  remote, 
  setRemote, 
  type, 
  setType, 
  category, 
  setCategory, 
  company, 
  setCompany,
  sort,
  setSort,
  onReset,
  totalCount,
  companies = []
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const hasFilters = search || remote || type || category || company;

  return (
    <>
      <button
        className="lg:hidden btn btn-primary w-full gap-2"
        onClick={() => setMobileOpen(true)}
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"/></svg>
        Filters {hasFilters && <span className="badge badge-sm badge-primary">{[search, remote, type, category, company].filter(Boolean).length}</span>}
      </button>

      <aside
        className={cn(
          "fixed lg:static inset-y-0 right-0 z-50 w-full lg:w-72 bg-base-200 border-l border-border transform transition-transform duration-300 overflow-y-auto",
          mobileOpen ? "translate-x-0" : "translate-x-full lg:translate-x-0"
        )}
      >
        <div className="p-4 lg:p-6 space-y-6">
          <div className="flex items-center justify-between lg:hidden">
            <h3 className="font-semibold text-lg">Filters</h3>
            <button onClick={() => setMobileOpen(false)} className="btn btn-ghost btn-circle btn-sm">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
          </div>

          <div>
            <label className="label">Search</label>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Job title, keywords..."
              className="input input-bordered w-full"
            />
          </div>

          <div>
            <label className="label">Remote</label>
            <label className="cursor-pointer">
              <input
                type="checkbox"
                checked={remote}
                onChange={(e) => setRemote(e.target.checked)}
                className="checkbox checkbox-primary"
              />
              <span className="ml-2">Remote only</span>
            </label>
          </div>

          <div>
            <label className="label">Job Type</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value || "")}
              className="select select-bordered w-full"
            >
              <option value="">All Types</option>
              {JOB_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>

          <div>
            <label className="label">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value || "")}
              className="select select-bordered w-full"
            >
              <option value="">All Categories</option>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div>
            <label className="label">Company</label>
            <select
              value={company}
              onChange={(e) => setCompany(e.target.value || "")}
              className="select select-bordered w-full"
            >
              <option value="">All Companies</option>
              {companies.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div>
            <label className="label">Sort By</label>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="select select-bordered w-full"
            >
              <option value="recent">Most Recent</option>
              <option value="salary">Highest Salary</option>
            </select>
          </div>

          {hasFilters && (
            <button
              onClick={onReset}
              className="btn btn-ghost btn-sm w-full text-error"
            >
              Reset all filters
            </button>
          )}

          <div className="pt-4 border-t border-border">
            <p className="text-sm text-base-content/60">
              Found <strong>{totalCount}</strong> professional jobs
            </p>
          </div>
        </div>
      </aside>

      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}
    </>
  );
}