"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { api } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { EmptyState } from "@/components/ui/EmptyState";
import { SkeletonJobCard } from "@/components/ui/Skeletons";
import { JobCard as SharedJobCard } from "@/components/jobs/JobCard";
import { useToast } from "@/components/ui/ToastProvider";
import { useModal } from "@/components/ui/Modal";

const JOB_TYPES = ["Full-time", "Contract", "Freelance"];

const ITEMS_PER_PAGE = 6;

export default function JobsPageClient({ initialSearchParams }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { data: session } = useSession();
  const { toast } = useToast();

  const [filters, setFilters] = useState({
    search: initialSearchParams?.search || "",
    types: (() => {
      const typesParam = initialSearchParams?.type;
      if (typesParam) {
        return Array.isArray(typesParam) ? typesParam : [typesParam];
      }
      return ["Full-time"];
    })(),
    sort: initialSearchParams?.sort || "recent",
    page: parseInt(initialSearchParams?.page) || 1,
  });
  const [loading, setLoading] = useState(false);
  const [jobsData, setJobsData] = useState({ items: [], total: 0, page: 1, pages: 1 });
  const [savedJobs, setSavedJobs] = useState(new Set());
  const [savedJobsLoading, setSavedJobsLoading] = useState(true);

  const hasFilters = filters.search || filters.types.length > 1 || filters.types[0] !== "Full-time";

  const fetchJobs = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.search) params.set("search", filters.search);
      if (filters.types.length > 0 && !(filters.types.length === 1 && filters.types[0] === "Full-time")) {
        filters.types.forEach(t => params.append("type", t));
      }
      params.set("sort", filters.sort);
      params.set("page", filters.page.toString());
      params.set("limit", ITEMS_PER_PAGE.toString());
      
      const data = await api.get(`/jobs?${params.toString()}`);
      setJobsData({
        items: data.items || [],
        total: data.total || 0,
        page: data.page || 1,
        pages: data.pages || 1,
      });
    } catch (err) {
      console.error("Failed to fetch jobs:", err);
      toast({ message: "Failed to load jobs", type: "error" });
    } finally {
      setLoading(false);
    }
  }, [filters.search, filters.types, filters.sort, filters.page]);

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  const fetchSavedJobs = useCallback(async () => {
    if (!session) return;
    setSavedJobsLoading(true);
    try {
      const data = await api.get(`/seeker/saved-jobs`);
      const items = data.items || data.savedJobs || data;
      const jobIds = new Set();
      (items || []).forEach(item => {
        const jobId = item.jobId || (item.job && item.job.id);
        if (jobId) jobIds.add(jobId);
      });
      setSavedJobs(jobIds);
    } catch (err) {
      console.error("Failed to fetch saved jobs:", err);
    } finally {
      setSavedJobsLoading(false);
    }
  }, [session]);

  useEffect(() => {
    fetchSavedJobs();
  }, [fetchSavedJobs]);

  const handleSaveJob = useCallback(async (jobId, isSaving) => {
    if (!session) {
      router.push(`/login?next=/jobs/${jobId}`);
      return;
    }
    const isSeeker = session.user.role === "seeker";
    if (!isSeeker) {
      toast({ message: "Only job seekers can save jobs", type: "warning" });
      return;
    }
    try {
      if (isSaving) {
        try {
          await api.post(`/seeker/saved-jobs/${jobId}`);
        } catch (err) {
          // Handle 409 - job already saved
          if (err.status === 409 || err.code === 'ALREADY_SAVED') {
            // Already saved, treat as success but don't show toast
          } else {
            throw err;
          }
        }
      } else {
        await api.delete(`/seeker/saved-jobs/${jobId}`);
      }
      setSavedJobs(prev => {
        const next = new Set(prev);
        if (isSaving) next.add(jobId);
        else next.delete(jobId);
        return next;
      });
      if (isSaving) {
        toast({ message: "Job saved successfully", type: "success" });
      } else {
        toast({ message: "Job removed from saved", type: "success" });
      }
    } catch (err) {
      console.error("Failed to save/unsave job:", err);
      toast({ message: err.message || "Failed to save job", type: "error" });
    }
  }, [session, router, toast]);

  const handleSearch = (value) => {
    setFilters(prev => ({ ...prev, search: value, page: 1 }));
    const params = new URLSearchParams(searchParams);
    if (value) params.set("search", value);
    else params.delete("search");
    params.delete("page");
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const handleTypeChange = (type, checked) => {
    setFilters(prev => {
      const newTypes = checked 
        ? [...prev.types, type] 
        : prev.types.filter(t => t !== type);
      return { ...prev, types: newTypes.length ? newTypes : ["Full-time"], page: 1 };
    });
    const params = new URLSearchParams(searchParams);
    params.delete("type");
    const newTypes = checked 
      ? [...filters.types, type] 
      : filters.types.filter(t => t !== type);
    const finalTypes = newTypes.length ? newTypes : ["Full-time"];
    finalTypes.forEach(t => params.append("type", t));
    params.delete("page");
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const handleSort = (value) => {
    setFilters(prev => ({ ...prev, sort: value }));
    const params = new URLSearchParams(searchParams);
    params.set("sort", value);
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const handlePageChange = (page) => {
    if (page < 1 || page > jobsData.pages) return;
    setFilters(prev => ({ ...prev, page }));
    const params = new URLSearchParams(searchParams);
    params.set("page", page.toString());
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const handleReset = () => {
    setFilters({
      search: "",
      types: ["Full-time"],
      sort: "recent",
      page: 1,
    });
    router.push(pathname, { scroll: false });
  };

  if (loading && jobsData.items.length === 0) {
    return (
      <div className="min-h-screen pt-20 py-12 bg-[#0E0E10]">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="skeleton h-12 w-full rounded-2xl mb-8"></div>
          <div className="grid gap-8 lg:grid-cols-4">
            <aside className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {[1, 2, 3].map(i => (
                  <div key={i} className="skeleton h-40 rounded-xl"></div>
                ))}
              </div>
            </aside>
            <main className="lg:col-span-3 space-y-6">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="skeleton h-56 rounded-xl"></div>
              ))}
              <div className="skeleton h-12 w-64 rounded mt-8 mx-auto"></div>
            </main>
          </div>
        </div>
      </div>
    );
  }

  const { items: paginatedJobs, total: totalCount, pages: totalPages } = jobsData;

  return (
    <div className="min-h-screen pt-20 pb-12 bg-[#0E0E10]">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        {/* Top Search Bar */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <label htmlFor="job-search" className="sr-only">Search by job title, keyword...</label>
              <div className="relative">
                <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#71717A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  id="job-search"
                  value={filters.search}
                  onChange={(e) => handleSearch(e.target.value)}
                  placeholder="Search by job title, keyword..."
                  className="w-full bg-[#16161A] border border-white/10 rounded-xl pl-12 pr-4 py-4 text-white placeholder-[#71717A] text-base focus:border-[#6366F1] focus:ring-2 focus:ring-[#6366F1]/20 outline-none transition-all"
                />
              </div>
            </div>
            <button className="w-full lg:w-auto bg-white text-black font-medium px-6 py-3 rounded-lg hover:bg-[#E5E5E5] transition-colors whitespace-nowrap">
              Search Jobs
            </button>
          </div>
        </div>

        {/* Two-Column Layout */}
        <div className="grid gap-8 lg:grid-cols-4">
          {/* Left Sidebar - Filters */}
          <aside className="lg:col-span-1">
            <JobFiltersSidebar
              selectedTypes={filters.types}
              onTypeChange={handleTypeChange}
              onReset={handleReset}
              hasFilters={hasFilters}
            />
          </aside>

          {/* Right Main Content */}
          <main className="lg:col-span-3">
            {/* Header Row */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
              <p className="text-[#A1A1AA]">
                Found <strong className="text-white">{totalCount.toLocaleString()}</strong> Professional Jobs
              </p>
              <div className="relative">
                <select
                  value={filters.sort}
                  onChange={(e) => handleSort(e.target.value)}
                  className="bg-[#16161A] border border-white/10 rounded-xl px-4 py-2.5 pr-10 text-white text-sm font-medium appearance-none focus:border-[#6366F1] focus:ring-2 focus:ring-[#6366F1]/20 outline-none cursor-pointer"
                >
                  <option value="recent">Most Recent</option>
                  <option value="salary">Highest Salary</option>
                  <option value="relevance">Most Relevant</option>
                </select>
                <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#71717A] pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>

            {/* Job Cards List */}
            <div className="space-y-4 mb-8">
              {paginatedJobs.length > 0 ? (
                paginatedJobs.map((job) => (
                  <JobCardWrapper
                    key={job.id}
                    job={job}
                    savedJobs={savedJobs}
                    onSaveJob={handleSaveJob}
                    session={session}
                    router={router}
                  />
                ))
              ) : (
                <EmptyState
                  icon={<svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>}
                  title="No jobs found"
                  description="Try adjusting your search or filters to find more opportunities."
                  action={{ label: "Clear filters", onClick: handleReset }}
                />
              )}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2">
                <button
                  onClick={() => handlePageChange(filters.page - 1)}
                  disabled={filters.page === 1}
                  className="bg-[#16161A] border border-white/10 rounded-lg px-3 py-2 text-sm text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/5 transition-colors"
                  aria-label="Previous page"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/></svg>
                </button>
                {filters.page > 3 && (
                  <>
                    <button onClick={() => handlePageChange(1)} className="bg-[#16161A] border border-white/10 rounded-lg px-3 py-2 text-sm text-white hover:bg-white/5 transition-colors">1</button>
                    {filters.page > 4 && <span className="px-2 text-[#71717A]">...</span>}
                  </>
                )}
                {[Math.max(2, filters.page - 1), filters.page, Math.min(totalPages - 1, filters.page + 1)]
                  .filter((p, i, arr) => arr.indexOf(p) === i)
                  .filter(p => p > 1 && p < totalPages)
                  .map(page => (
                    <button
                      key={page}
                      onClick={() => handlePageChange(page)}
                      className={`rounded-lg px-3 py-2 text-sm min-w-[40px] ${filters.page === page ? "bg-white text-[#0E0E10]" : "bg-[#16161A] border border-white/10 text-white hover:bg-white/5 transition-colors"}`}
                    >
                      {page}
                    </button>
                  ))}
                {filters.page < totalPages - 2 && (
                  <>
                    {filters.page < totalPages - 3 && <span className="px-2 text-[#71717A]">...</span>}
                    <button onClick={() => handlePageChange(totalPages)} className="bg-[#16161A] border border-white/10 rounded-lg px-3 py-2 text-sm text-white hover:bg-white/5 transition-colors">{totalPages}</button>
                  </>
                )}
                <button
                  onClick={() => handlePageChange(filters.page + 1)}
                  disabled={filters.page === totalPages}
                  className="bg-[#16161A] border border-white/10 rounded-lg px-3 py-2 text-sm text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/5 transition-colors"
                  aria-label="Next page"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>
                </button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

function JobCardWrapper({ job, savedJobs, onSaveJob, session, router }) {
  const { toast } = useToast();
  const { openModal } = useModal();
  const isSeeker = session?.user?.role === "seeker";
  const saved = savedJobs.has(job.id);

  const handleSave = async (e) => {
    e.stopPropagation();
    if (!session) {
      router.push(`/login?next=/jobs/${job.id}`);
      return;
    }
    if (!isSeeker) {
      toast({ message: "Only job seekers can save jobs", type: "warning" });
      return;
    }
    try {
      onSaveJob(job.id, !saved);
    } catch (err) {
      console.error("Failed to save/unsave job:", err);
      toast({ message: err.message || "Failed to save job", type: "error" });
    }
  };

  const handleApply = () => {
    if (!session) {
      router.push(`/login?next=/jobs/${job.id}`);
      return;
    }
    if (!isSeeker) {
      openModal({
        title: "Only Job Seekers Can Apply",
        children: (
          <div className="space-y-4 text-center">
            <div className="w-16 h-16 mx-auto mb-2 bg-[#6366F1]/20 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-[#6366F1]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h4 className="text-xl font-semibold text-white">Recruiter accounts cannot apply to jobs</h4>
            <p className="text-[#A1A1AA]">
              To apply for positions, please sign in with a <strong>Seeker account</strong> or create a new one.
            </p>
          </div>
        ),
        onClose: () => {},
        size: "md",
      });
      return;
    }
    router.push(`/jobs/${job.id}`);
  };

  return (
    <SharedJobCard
      job={job}
      saved={saved}
      loading={false}
      onSave={handleSave}
      onApply={handleApply}
    />
  );
}

function JobFiltersSidebar({ selectedTypes, onTypeChange, onReset, hasFilters }) {
  return (
    <aside className="bg-[#16161A] border border-white/10 rounded-xl p-5 sticky top-24">
      <h3 className="font-heading font-semibold text-white mb-5">Filters</h3>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-[#A1A1AA] mb-3">Job Type</label>
          <div className="space-y-3">
            {JOB_TYPES.map((type) => (
              <label key={type} className="flex items-center justify-between cursor-pointer group">
                <span className="text-white">{type}</span>
                <div className="relative">
                  <input
                    type="checkbox"
                    checked={selectedTypes.includes(type)}
                    onChange={(e) => onTypeChange(type, e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-5 h-5 rounded border-2 flex items-center justify-center transition-all
                    peer-checked:bg-white peer-checked:border-white peer-checked:text-[#0E0E10]
                    border-white/20 hover:border-[#6366F1]/50
                    peer-focus:ring-2 peer-focus:ring-[#6366F1]/20">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </div>
              </label>
            ))}
          </div>
        </div>
      </div>

      {hasFilters && (
        <button
          onClick={onReset}
          className="w-full mt-6 btn btn-ghost justify-start gap-2 text-[#EF4444] hover:bg-white/5 rounded-xl"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>
          Reset all filters
        </button>
      )}
    </aside>
  );
}

