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
        className="lg:hidden btn btn-primary w-full gap-2 justify-start"
        onClick={() => setMobileOpen(true)}
      >
        <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"/></svg>
        <span>Filters</span>
        {hasFilters && <span className="badge badge-sm badge-primary ml-auto">{[search, remote, type, category, company].filter(Boolean).length}</span>}
      </button>

      <aside
        className={cn(
          "fixed lg:static inset-y-0 right-0 z-50 w-full lg:w-72 bg-base-200 border-l border-border transform transition-transform duration-300 overflow-y-auto",
          mobileOpen ? "translate-x-0" : "translate-x-full lg:translate-x-0"
        )}
      >
        <div className="p-4 lg:p-6 space-y-6">
          <div className="flex items-center justify-between lg:hidden">
            <h3 className="font-semibold text-lg text-base-content">Filters</h3>
            <button onClick={() => setMobileOpen(false)} className="btn btn-ghost btn-circle btn-sm" aria-label="Close filters">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
          </div>

          <div className="space-y-2">
            <label className="label text-base-content">
              <span className="label-text">Search</span>
            </label>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Job title, keywords..."
              className="input input-bordered w-full"
              aria-label="Search jobs"
            />
          </div>

          <div className="space-y-2">
            <label className="label text-base-content">
              <span className="label-text">Remote</span>
            </label>
            <label className="cursor-pointer flex items-center gap-2">
              <input
                type="checkbox"
                checked={remote}
                onChange={(e) => setRemote(e.target.checked)}
                className="checkbox checkbox-primary"
              />
              <span className="text-base-content">Remote only</span>
            </label>
          </div>

          <div className="space-y-2">
            <label className="label text-base-content">
              <span className="label-text">Job Type</span>
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value || "")}
              className="select select-bordered w-full"
              aria-label="Filter by job type"
            >
              <option value="">All Types</option>
              {JOB_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>

          <div className="space-y-2">
            <label className="label text-base-content">
              <span className="label-text">Category</span>
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value || "")}
              className="select select-bordered w-full"
              aria-label="Filter by category"
            >
              <option value="">All Categories</option>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div className="space-y-2">
            <label className="label text-base-content">
              <span className="label-text">Company</span>
            </label>
            <select
              value={company}
              onChange={(e) => setCompany(e.target.value || "")}
              className="select select-bordered w-full"
              aria-label="Filter by company"
            >
              <option value="">All Companies</option>
              {companies.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div className="space-y-2">
            <label className="label text-base-content">
              <span className="label-text">Sort By</span>
            </label>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="select select-bordered w-full"
              aria-label="Sort results"
            >
              <option value="recent">Most Recent</option>
              <option value="salary">Highest Salary</option>
            </select>
          </div>

          {hasFilters && (
            <button
              onClick={onReset}
              className="btn btn-ghost btn-sm w-full text-error justify-start"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>
              Reset all filters
            </button>
          )}

          <div className="pt-4 border-t border-border">
            <p className="text-sm text-base-content/60">
              Found <strong className="text-base-content">{totalCount}</strong> professional jobs
            </p>
          </div>
        </div>
      </aside>

      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
}