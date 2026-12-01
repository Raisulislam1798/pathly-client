"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useSession } from "@/lib/auth-client";
import { api } from "@/lib/api";
import { EmptyState } from "@/components/ui/EmptyState";
import { cn } from "@/lib/utils";
import { ApplyModal } from "@/components/jobs/ApplyModal";
import { useModal } from "@/components/ui/Modal";

const benefitIcons = {
  health: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>,
  "401k": <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10a4 4 0 01-4-4 4 4 0 014-4 4 4 0 014 4 4 4 0 01-4 4z"/></svg>,
  hardware: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z"/></svg>,
  pto: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>,
};

const mockJob = {
  id: "6b6eed8a4714330ec75ab96c",
  title: "Senior Product Designer",
  company: {
    name: "CloudScale AI",
    logo: null,
    about: "CloudScale AI is a leading provider of AI-powered cloud infrastructure solutions. We help companies scale their machine learning workloads with confidence.",
    industry: "SaaS / Artificial Intelligence",
    size: "250 - 500 Employees",
    website: "cloudscale.ai",
    verified: true,
  },
  location: "Remote (US)",
  type: "Full-time",
  experience: "5+ Years",
  salaryMin: 140000,
  salaryMax: 180000,
  currency: "USD",
  isRemote: true,
  status: "approved",
  description: "We're looking for a Senior Product Designer to join our growing design team. You'll be responsible for designing intuitive, beautiful interfaces for our AI-powered cloud platform. This role requires someone who can balance user needs with technical constraints, and who thrives in a fast-paced, collaborative environment.\n\nYou'll work closely with product managers, engineers, and researchers to define and design features that help our customers deploy and manage ML models at scale. From onboarding flows to complex dashboard visualizations, you'll own the end-to-end design process.\n\nThe ideal candidate has a strong portfolio demonstrating expertise in B2B SaaS products, design systems, and complex data visualization. Experience with developer tools or technical products is a major plus.",
  responsibilities: [
    "Lead design for core product features from concept to launch",
    "Collaborate with PMs and engineers to define product requirements",
    "Maintain and evolve our design system across all products",
    "Conduct user research and usability testing to validate designs",
    "Create high-fidelity prototypes for complex workflows",
    "Present design decisions to stakeholders and leadership",
    "Mentor junior designers and contribute to design culture",
  ],
  skills: ["Figma Expert", "Design Systems", "UI/UX Design", "Rapid Prototyping", "User Research", "Data Visualization"],
  benefits: [
    { icon: "health", label: "Full Health & Dental" },
    { icon: "401k", label: "Competitive 401k" },
    { icon: "hardware", label: "Latest Hardware Stipend" },
    { icon: "pto", label: "Unlimited PTO" },
  ],
  similarJobs: [
    { id: "2", title: "Product Designer", company: { name: "TechCorp Inc." } },
    { id: "3", title: "UX Designer", company: { name: "DesignStudio" } },
    { id: "4", title: "Senior UX Researcher", company: { name: "DeepMind Labs" } },
  ],
};

function formatSalary(min, max, currency) {
  const format = (val) => {
    if (val >= 1000000) return `$${(val / 1000000).toFixed(1)}M`;
    if (val >= 1000) return `$${(val / 1000).toFixed(0)}k`;
    return `$${val}`;
  };
  return `${format(min)} - ${format(max)}`;
}

function InfoStrip({ job }) {
  return (
    <div className="bg-[#16161A] border border-white/10 rounded-xl p-5 mb-8 grid grid-cols-4 gap-4">
      <div className="border-r border-white/10 pr-4 last:border-0 last:pr-0">
        <p className="text-xs font-medium text-[#71717A] uppercase tracking-wide mb-1">SALARY RANGE</p>
        <p className="font-semibold text-white">{formatSalary(job.salaryMin, job.salaryMax, job.currency)}</p>
      </div>
      <div className="border-r border-white/10 pr-4">
        <p className="text-xs font-medium text-[#71717A] uppercase tracking-wide mb-1">LOCATION</p>
        <p className="font-semibold text-white flex items-center gap-1">
          {job.isRemote && <svg className="w-4 h-4 text-[#6366F1]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/></svg>}
          {job.location}
        </p>
      </div>
      <div className="border-r border-white/10 pr-4">
        <p className="text-xs font-medium text-[#71717A] uppercase tracking-wide mb-1">JOB TYPE</p>
        <p className="font-semibold text-white">{job.type}</p>
      </div>
      <div>
        <p className="text-xs font-medium text-[#71717A] uppercase tracking-wide mb-1">EXPERIENCE</p>
        <p className="font-semibold text-white">{job.experience}</p>
      </div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <section className="mb-10">
      <h2 className="text-xl font-heading font-semibold text-white mb-5">{title}</h2>
      {children}
    </section>
  );
}

function CompanyOverviewSidebar({ job }) {
  return (
    <aside className="lg:sticky lg:top-24 space-y-6">
      <div className="bg-[#16161A] border border-white/10 rounded-xl p-6">
        <h3 className="font-heading font-semibold text-white mb-5">Company Overview</h3>
        
        {/* Featured image placeholder */}
        <div className="aspect-video bg-[#0E0E10] border border-white/10 rounded-xl mb-5 flex items-center justify-center">
          <svg className="w-12 h-12 text-[#71717A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-[#A1A1AA]">SIZE</span>
            <span className="font-medium text-white">{job.company.size}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#A1A1AA]">INDUSTRY</span>
            <span className="font-medium text-white">{job.company.industry}</span>
          </div>
        </div>
        
        <button className="w-full mt-6 bg-[#0E0E10] border border-white/10 text-white font-medium py-3 rounded-xl hover:bg-white/5 transition-colors flex items-center justify-center gap-2">
          View Website
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </button>
      </div>
    </aside>
  );
}

export default function JobDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { data: session } = useSession();
  const { openModal, closeModal } = useModal();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [saved, setSaved] = useState(false);
  const [applied, setApplied] = useState(false);

  const jobId = params.id;

  useEffect(() => {
    const fetchJob = async () => {
      setLoading(true);
      try {
        const data = await api.get(`/jobs/${jobId}`);
        setJob(data.job || data);
      } catch (err) {
        setError(err.message || "Failed to load job");
      } finally {
        setLoading(false);
      }
    };

    const fetchAppliedStatus = async () => {
      if (!session) return;
      try {
        const params = new URLSearchParams({ jobId });
        const data = await api.get(`/seeker/applications?${params}`);
        const items = data.items || data.applications || data;
        if (Array.isArray(items) && items.some(a => a.jobId === jobId || (a.job && a.job.id === jobId))) {
          setApplied(true);
        }
      } catch (err) {
        // Non-fatal: applied status is informational only
      }
    };

    const fetchSavedStatus = async () => {
      if (!session) return;
      try {
        const data = await api.get(`/seeker/saved-jobs`);
        const items = data.items || data.savedJobs || data;
        if (Array.isArray(items) && items.some(item => item.jobId === jobId || (item.job && item.job.id === jobId))) {
          setSaved(true);
        }
      } catch (err) {
        // Non-fatal: saved status is informational only
      }
    };

    fetchJob();
    fetchAppliedStatus();
    fetchSavedStatus();
  }, [jobId, session]);

  const handleApply = () => {
    if (!session) {
      router.push(`/login?next=/jobs/${jobId}`);
      return;
    }
    if (session.user.role !== "seeker") {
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
    const modalId = openModal({
      title: `Apply to ${job?.title}`,
      children: <ApplyModal job={job} onSuccess={() => setApplied(true)} onClose={() => closeModal(modalId)} />,
      size: "lg",
    });
  };

  const handleSave = async () => {
    if (!session) {
      router.push(`/login?next=/jobs/${jobId}`);
      return;
    }
    try {
      if (saved) {
        await api.delete(`/seeker/saved-jobs/${jobId}`);
      } else {
        try {
          await api.post(`/seeker/saved-jobs/${jobId}`);
        } catch (err) {
          // Handle 409 - job already saved
          if (err.status === 409 || err.code === 'ALREADY_SAVED') {
            // Already saved, treat as success
          } else {
            throw err;
          }
        }
      }
      setSaved(!saved);
    } catch (err) {
      console.error("Failed to save/unsave job:", err);
      alert(err.message || "Failed to save job");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-20 py-12 bg-[#0E0E10]">
        <div className="max-w-6xl mx-auto px-4 lg:px-8 space-y-8">
          <div className="skeleton h-8 w-1/2 rounded"></div>
          <div className="skeleton h-4 w-1/3 rounded"></div>
          <div className="grid gap-4 md:grid-cols-4">
            {[1,2,3,4].map(i => <div key={i} className="skeleton h-20 rounded-xl"></div>)}
          </div>
          <div className="skeleton h-32 w-full rounded-xl"></div>
          <div className="grid gap-8 lg:grid-cols-4">
            <div className="lg:col-span-3 space-y-8">
              <div className="skeleton h-12 w-full rounded-xl"></div>
              <div className="space-y-4">
                {[1,2,3].map(i => <div key={i} className="skeleton h-4 w-full rounded"></div>)}
              </div>
            </div>
            <div className="skeleton h-80 rounded-xl"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="min-h-screen pt-20 py-12 flex items-center justify-center bg-[#0E0E10]">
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
  const canApply = isSeeker && job.status === "approved";

  return (
    <div className="min-h-screen pt-20 pb-12 bg-[#0E0E10]">
      <div className="max-w-6xl mx-auto px-4 lg:px-8">
        {/* Back Link */}
        <Link href="/jobs" className="inline-flex items-center gap-2 text-[#A1A1AA] hover:text-[#6366F1] mb-8 transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/></svg>
          Back to Jobs
        </Link>

        {/* Top Header Card */}
        <div className="bg-[#16161A] border border-white/10 rounded-xl p-6 mb-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex items-start gap-5">
              <div className="w-16 h-16 rounded-xl bg-[#6366F1]/10 flex items-center justify-center flex-shrink-0 ring-1 ring-[#6366F1]/20">
                <span className="text-[#6366F1] font-bold text-2xl">{job.company.name?.[0]?.toUpperCase() || "C"}</span>
              </div>
              <div>
                <h1 className="text-3xl font-heading font-bold text-white mb-1">{job.title}</h1>
                <div className="flex items-center gap-3 text-[#A1A1AA]">
                  <p className="text-lg">{job.company.name}</p>
                  {job.company.verified && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-500/15 text-green-400 border border-green-500/30 text-sm font-medium">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/></svg>
                      Verified Employer
                    </span>
                  )}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3 lg:ml-auto flex-shrink-0">
              <button
                onClick={handleSave}
                disabled={isSeeker ? saved : false}
                className="btn btn-ghost btn-circle transition-all"
                aria-label={saved ? "Saved (remove from Saved Jobs page)" : "Save job"}
              >
                <svg className={cn("w-6 h-6", saved && "fill-current")} fill={saved ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"/></svg>
              </button>
              <button
                onClick={handleApply}
                disabled={!canApply || job.status === "closed"}
                className={cn(
                  "font-semibold px-6 py-2.5 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed",
                  applied ? "bg-[#0E0E10] border border-white/20 text-base-content/50" : "bg-white text-[#0E0E10] font-semibold hover:bg-[#E5E5E5]"
                )}
              >
                {applied ? "Applied" : job.status === "closed" ? "Job Closed" : "Apply Now"}
              </button>
            </div>
          </div>
        </div>

        {/* Two-Column Main Layout */}
        <div className="grid gap-8 lg:grid-cols-4">
          {/* Left Column - Main Content */}
          <main className="lg:col-span-3 space-y-8">
            {/* Info Strip */}
            <InfoStrip job={job} />

            {/* Job Description */}
            <Section title="Job Description">
              <div className="whitespace-pre-wrap text-[#A1A1AA] leading-relaxed">{job.description}</div>
            </Section>

            {/* Responsibilities */}
            {job.responsibilities?.length > 0 && (
              <Section title="Responsibilities">
                <ul className="space-y-3">
                  {job.responsibilities.map((r, i) => (
                    <li key={i} className="flex items-start gap-3 text-[#A1A1AA]">
                      <svg className="w-5 h-5 flex-shrink-0 mt-0.5 text-[#6366F1]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/></svg>
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </Section>
            )}

            {/* Requirements */}
            {job.skills?.length > 0 && (
              <Section title="Requirements">
                <div className="flex flex-wrap gap-2 mb-5">
                  {job.skills.map((skill, i) => (
                    <span key={i} className="inline-flex items-center px-3 py-1.5 rounded-full bg-[#0E0E10] border border-white/10 text-[#A1A1AA] text-sm font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
                <ul className="space-y-3">
                  {job.skills.slice(0, 6).map((skill, i) => (
                    <li key={i} className="flex items-start gap-3 text-[#A1A1AA]">
                      <svg className="w-5 h-5 flex-shrink-0 mt-0.5 text-[#6366F1]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/></svg>
                      <span>Proficiency in {skill} with 3+ years of experience</span>
                    </li>
                  ))}
                </ul>
              </Section>
            )}

            {/* Benefits */}
            {job.benefits?.length > 0 && (
              <Section title="Benefits">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {job.benefits.map((b, i) => (
                    <div key={i} className="flex items-start gap-4 p-4 bg-[#16161A] border border-white/10 rounded-xl">
                      <div className="w-10 h-10 rounded-lg bg-[#6366F1]/10 flex items-center justify-center flex-shrink-0 text-[#6366F1]">
                        {benefitIcons[b.icon] || benefitIcons.health}
                      </div>
                      <span className="font-medium text-white">{b.label}</span>
                    </div>
                  ))}
                </div>
              </Section>
            )}
          </main>

          {/* Right Sidebar - Company Overview */}
          <CompanyOverviewSidebar job={job} />
        </div>
      </div>
    </div>
  );
}