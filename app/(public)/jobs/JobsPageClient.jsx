"use client";

import { useState, useEffect, useCallback } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { api } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { JobCard } from "@/components/jobs/JobCard";
import { JobFilters } from "@/components/jobs/JobFilters";
import { Pagination } from "@/components/ui/Pagination";
import { EmptyState } from "@/components/ui/EmptyState";
import { SkeletonJobCard } from "@/components/ui/Skeletons";

export default function JobsPageClient({ initialSearchParams }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { data: session } = useSession();

  const [jobs, setJobs] = useState([]);
  const [filters, setFilters] = useState({
    search: initialSearchParams?.get("search") || "",
    remote: initialSearchParams?.get("remote") === "true",
    type: initialSearchParams?.get("type") || "",
    category: initialSearchParams?.get("category") || "",
    company: initialSearchParams?.get("company") || "",
    sort: initialSearchParams?.get("sort") || "recent",
    page: parseInt(initialSearchParams?.get("page")) || 1,
    limit: 10,
  });
  const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [filterOptions, setFilterOptions] = useState({ categories: [], companies: [], types: [] });
  const [error, setError] = useState(null);

  useEffect(() => {
    const sp = searchParams;
    const newFilters = {
      search: sp.get("search") || "",
      remote: sp.get("remote") === "true",
      type: sp.get("type") || "",
      category: sp.get("category") || "",
      company: sp.get("company") || "",
      sort: sp.get("sort") || "recent",
      page: parseInt(sp.get("page")) || 1,
      limit: 10,
    };
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFilters(newFilters);
  }, [searchParams]);

  const fetchJobs = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (filters.search) params.set("search", filters.search);
      if (filters.remote) params.set("remote", "true");
      if (filters.type) params.set("type", filters.type);
      if (filters.category) params.set("category", filters.category);
      if (filters.company) params.set("company", filters.company);
      params.set("sort", filters.sort);
      params.set("page", filters.page.toString());
      params.set("limit", filters.limit.toString());

      const data = await api.get(`/jobs?${params.toString()}`);
      setJobs(data.items);
      setTotalCount(data.total);
      setTotalPages(data.pages);
    } catch (err) {
      setError(err.message || "Failed to load jobs");
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const fetchFilters = useCallback(async () => {
    try {
      const data = await api.get("/jobs/filters");
      setFilterOptions(data);
    } catch (err) {
      console.error("Failed to load filters:", err);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchJobs();
  }, [fetchJobs]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchFilters();
  }, [fetchFilters]);

  const updateFilters = (key, value) => {
    const newFilters = { ...filters, [key]: value, page: 1 };
    setFilters(newFilters);
    const params = new URLSearchParams(searchParams);
    if (value) params.set(key, value);
    else params.delete(key);
    params.delete("page");
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const handleSearch = (value) => {
    updateFilters("search", value);
  };

  const handleRemote = (checked) => {
    updateFilters("remote", checked);
  };

  const handleType = (value) => {
    updateFilters("type", value);
  };

  const handleCategory = (value) => {
    updateFilters("category", value);
  };

  const handleCompany = (value) => {
    updateFilters("company", value);
  };

  const handleSort = (value) => {
    updateFilters("sort", value);
  };

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;
    const newFilters = { ...filters, page };
    setFilters(newFilters);
    const params = new URLSearchParams(searchParams);
    params.set("page", page.toString());
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const handleReset = () => {
    const newFilters = {
      search: "",
      remote: false,
      type: "",
      category: "",
      company: "",
      sort: "recent",
      page: 1,
      limit: 10,
    };
    setFilters(newFilters);
    router.push(pathname, { scroll: false });
  };

  const handleSave = async (jobId) => {
    if (!session) {
      router.push(`/login?next=/jobs/${jobId}`);
      return;
    }
    try {
      await api.post(`/seeker/saved-jobs/${jobId}`);
    } catch (err) {
      console.error("Failed to save job:", err);
    }
  };

  const handleApply = (job) => {
    if (!session) {
      router.push(`/login?next=/jobs/${job.id}`);
      return;
    }
    if (session.user.role !== "seeker") {
      return;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid gap-6 lg:grid-cols-4">
            <aside className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {[1, 2, 3, 4, 5].map(i => (
                  <div key={i} className="skeleton h-40 rounded-xl"></div>
                ))}
              </div>
            </aside>
            <main className="lg:col-span-3">
              <div className="skeleton h-12 w-1/2 rounded mb-6"></div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {[1, 2, 3, 4, 5, 6].map(i => (
                  <SkeletonJobCard key={i} />
                ))}
              </div>
              <div className="skeleton h-12 w-48 rounded mt-8 mx-auto"></div>
            </main>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen py-12 flex items-center justify-center">
        <EmptyState
          icon={<svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>}
          title="Failed to load jobs"
          description={error}
          action={{ label: "Retry", onClick: fetchJobs }}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-heading font-bold text-base-content mb-2">Browse Jobs</h1>
          <p className="text-base-content/60">Find your next opportunity</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-4">
          <aside className="lg:col-span-1">
            <div className="sticky top-24">
              <JobFilters
                search={filters.search}
                setSearch={handleSearch}
                remote={filters.remote}
                setRemote={handleRemote}
                type={filters.type}
                setType={handleType}
                category={filters.category}
                setCategory={handleCategory}
                company={filters.company}
                setCompany={handleCompany}
                sort={filters.sort}
                setSort={handleSort}
                onReset={handleReset}
                totalCount={totalCount}
                companies={filterOptions.companies?.map(c => c.value) || []}
              />
            </div>
          </aside>

          <main className="lg:col-span-3">
            <div className="flex items-center justify-between mb-6">
              <p className="text-base-content/60">
                Found <strong>{totalCount}</strong> professional jobs
              </p>
              <select
                value={filters.sort}
                onChange={(e) => handleSort(e.target.value)}
                className="select select-bordered w-auto"
              >
                <option value="recent">Most Recent</option>
                <option value="salary">Highest Salary</option>
              </select>
            </div>

            {jobs.length === 0 ? (
              <EmptyState
                icon={<svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>}
                title="No jobs match your filters"
                description="Try adjusting your search or filters to find more opportunities."
                action={{ label: "Reset filters", onClick: handleReset }}
              />
            ) : (
              <>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {jobs.map((job) => (
                    <JobCard
                      key={job.id}
                      job={job}
                      onSave={() => handleSave(job.id)}
                      onApply={() => handleApply(job)}
                      saved={false}
                    />
                  ))}
                </div>

                {totalPages > 1 && (
                  <Pagination
                    currentPage={filters.page}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                  />
                )}
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}