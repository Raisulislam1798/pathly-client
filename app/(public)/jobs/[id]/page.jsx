"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useSession } from "@/lib/auth-client";
import { api } from "@/lib/api";
import { formatRelativeTime, formatDate, SALARY_FORMAT, getStatusBadgeClass } from "@/lib/constants";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { SkillTags } from "@/components/jobs/SkillTags";
import { SalaryText } from "@/components/jobs/SalaryText";
import { ApplyModal } from "@/components/jobs/ApplyModal";
import { EmptyState } from "@/components/ui/EmptyState";
import { cn } from "@/lib/utils";

export const dynamic = 'force-dynamic';

const benefitIcons = {
  health: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>,
  flexible: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>,
  equity: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10a4 4 0 01-4-4 4 4 0 014-4 4 4 0 014 4 4 4 0 01-4 4z"/></svg>,
  learning: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253v-13Z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>,
  remote: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/></svg>,
  pto: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>,
};

export default function JobDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { data: session } = useSession();
  const [job, setJob] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [applyOpen, setApplyOpen] = useState(false);
  const [saved, setSaved] = useState(false);

  const jobId = params.id;

  useEffect(() => {
    const fetchJob = async () => {
      setLoading(true);
      try {
        const [jobData, similarData] = await Promise.all([
          api.get(`/jobs/${jobId}`),
          api.get(`/jobs/${jobId}`).then(r => r.similar || []).catch(() => []),
        ]);
        setJob(jobData);
        setSimilar(similarData);
      } catch (err) {
        setError(err.message || "Job not found");
      } finally {
        setLoading(false);
      }
    };
    fetchJob();
  }, [jobId]);

  const handleApply = () => {
    if (!session) {
      router.push(`/login?next=/jobs/${jobId}`);
      return;
    }
    if (session.user.role !== "seeker") {
      return;
    }
    setApplyOpen(true);
  };

  const handleSave = () => {
    if (!session) {
      router.push(`/login?next=/jobs/${jobId}`);
      return;
    }
    setSaved(!saved);
  };

  if (loading) {
    return (
      <div className="min-h-screen py-12">
        <div className="max-w-4xl mx-auto px-4 space-y-8">
          <div className="skeleton h-8 w-1/2 rounded"></div>
          <div className="skeleton h-4 w-1/3 rounded"></div>
          <div className="grid gap-4 md:grid-cols-4">
            {[1,2,3,4].map(i => <div key={i} className="skeleton h-20 rounded-xl"></div>)}
          </div>
          <div className="skeleton h-32 w-full rounded-xl"></div>
          <div className="space-y-4">
            {[1,2,3].map(i => <div key={i} className="skeleton h-4 w-full rounded"></div>)}
          </div>
        </div>
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="min-h-screen py-12 flex items-center justify-center">
        <EmptyState
          icon={<svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>}
          title="Job not found"
          description={error || "This job posting doesn't exist or has been removed."}
          action={{ label: "Browse Jobs", onClick: () => router.push("/jobs") }}
        />
      </div>
    );
  }

  const isSeeker = session?.user?.role === "seeker";
  const isRecruiter = session?.user?.role === "recruiter";
  const isOwner = session?.user?.id === job.recruiterId;
  const canApply = isSeeker && job.status === "approved";

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4">
        <Link href="/jobs" className="inline-flex items-center gap-2 text-base-content/60 hover:text-primary mb-6">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/></svg>
          Back to Jobs
        </Link>

        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center">
                <span className="text-primary font-bold text-2xl">{job.company?.name?.[0]?.toUpperCase() || "C"}</span>
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-3xl font-heading font-bold text-base-content">{job.title}</h1>
                  {job.isRemote && <StatusBadge status="approved" size="sm" />}
                  <StatusBadge status={job.status} size="sm" />
                </div>
                <p className="text-base-content/60 text-lg">{job.company?.name}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 ml-auto flex-shrink-0">
              {isSeeker && (
                <>
                  <button
                    onClick={handleSave}
                    className={cn("btn btn-ghost btn-circle", saved && "btn-primary text-primary-content")}
                    aria-label={saved ? "Remove from saved" : "Save job"}
                  >
                    <svg className={cn("w-5 h-5", saved && "fill-current")} fill={saved ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"/></svg>
                  </button>
                  <button onClick={handleApply} disabled={!canApply || job.status === "closed"} className="btn btn-primary">
                    {job.status === "closed" ? "Job Closed" : "Apply Now"}
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="card card-primary p-4">
              <p className="text-xs text-base-content/50">Salary Range</p>
              <p className="font-semibold text-base-content">{SALARY_FORMAT(job.salaryMin, job.salaryMax, job.currency)} / yr</p>
            </div>
            <div className="card card-primary p-4">
              <p className="text-xs text-base-content/50">Job Type</p>
              <p className="font-semibold text-base-content">{job.type}</p>
            </div>
            <div className="card card-primary p-4">
              <p className="text-xs text-base-content/50">Location</p>
              <p className="font-semibold text-base-content flex items-center gap-1">
                {job.isRemote && <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/></svg>}
                {job.location}
              </p>
            </div>
            <div className="card card-primary p-4">
              <p className="text-xs text-base-content/50">Experience</p>
              <p className="font-semibold text-base-content">{job.experience}</p>
            </div>
          </div>

          <div className="prose prose-invert max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-heading font-semibold mb-4">Job Description</h2>
              <div className="whitespace-pre-wrap text-base-content/80">{job.description}</div>
            </section>

            {job.responsibilities?.length > 0 && (
              <section className="mb-8">
                <h2 className="text-2xl font-heading font-semibold mb-4">Key Responsibilities</h2>
                <ul className="list-disc list-inside space-y-2 text-base-content/80">
                  {job.responsibilities.map((r, i) => <li key={i}>{r}</li>)}
                </ul>
              </section>
            )}

            {job.skills?.length > 0 && (
              <section className="mb-8">
                <h2 className="text-2xl font-heading font-semibold mb-4">Required Skills</h2>
                <SkillTags skills={job.skills} maxVisible={10} />
              </section>
            )}

            {job.benefits?.length > 0 && (
              <section className="mb-8">
                <h2 className="text-2xl font-heading font-semibold mb-4">Benefits</h2>
                <div className="flex flex-wrap gap-3">
                  {job.benefits.map((b, i) => (
                    <div key={i} className="badge badge-lg badge-neutral gap-2">
                      {benefitIcons[b.icon] || <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>}
                      <span>{b.label}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          <aside className="lg:sticky lg:top-24 space-y-6">
            <div className="card card-primary p-6">
              <h3 className="font-heading font-semibold text-lg mb-4">Company Overview</h3>
              <p className="text-base-content/70 mb-4">{job.company?.about || "Leading company in the industry."}</p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-base-content/50">Industry</span><span className="font-medium">{job.company?.industry}</span></div>
                <div className="flex justify-between"><span className="text-base-content/50">Size</span><span className="font-medium">{job.company?.size}</span></div>
                <div className="flex justify-between"><span className="text-base-content/50">Website</span><a href={job.company?.website} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{job.company?.website}</a></div>
              </div>
            </div>

            <div className="card card-primary p-6">
              <h3 className="font-heading font-semibold text-lg mb-4">Similar Jobs</h3>
              {similar.length === 0 ? (
                <p className="text-base-content/50 text-sm">No similar jobs found.</p>
              ) : (
                <ul className="space-y-3">
                  {similar.map(s => (
                    <li key={s.id}>
                      <Link href={`/jobs/${s.id}`} className="flex items-start gap-3 hover:text-primary transition-colors group">
                        <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                          <span className="text-primary font-bold text-sm">{s.company?.name?.[0]?.toUpperCase() || "C"}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm group-hover:underline">{s.title}</p>
                          <p className="text-xs text-base-content/50">{s.company?.name}</p>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}