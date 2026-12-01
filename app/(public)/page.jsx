"use client";

import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--color-background)]">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Background Visual - Curved Planetary Horizon with Grid */}
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          {/* Purple Wireframe Grid Globe */}
          <svg className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[1200px] h-[500px] opacity-30" viewBox="0 0 1200 500" preserveAspectRatio="none">
            <defs>
              <linearGradient id="gridGradient" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#6366F1" stopOpacity="0.4" />
                <stop offset="50%" stopColor="#6366F1" stopOpacity="0.15" />
                <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
              </linearGradient>
              <radialGradient id="glowGradient" cx="50%" cy="100%" r="70%">
                <stop offset="0%" stopColor="#6366F1" stopOpacity="0.15" />
                <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
              </radialGradient>
            </defs>
            {/* Curved planetary horizon */}
            <path d="M0,400 Q300,250 600,280 T1200,320 V500 H0 Z" fill="url(#glowGradient)" />
            {/* Wireframe grid lines */}
            <g stroke="url(#gridGradient)" strokeWidth="0.5" opacity="0.6">
              {/* Horizontal curved lines */}
              <path d="M0,320 Q300,200 600,220 T1200,260" fill="none" />
              <path d="M0,360 Q300,240 600,260 T1200,300" fill="none" />
              <path d="M0,400 Q300,280 600,300 T1200,340" fill="none" />
              <path d="M0,440 Q300,320 600,340 T1200,380" fill="none" />
              {/* Vertical lines */}
              <line x1="100" y1="300" x2="100" y2="500" />
              <line x1="250" y1="280" x2="250" y2="500" />
              <line x1="400" y1="260" x2="400" y2="500" />
              <line x1="550" y1="250" x2="550" y2="500" />
              <line x1="700" y1="260" x2="700" y2="500" />
              <line x1="850" y1="280" x2="850" y2="500" />
              <line x1="1000" y1="300" x2="1000" y2="500" />
              <line x1="1100" y1="320" x2="1100" y2="500" />
            </g>
            {/* Atmospheric glow at bottom */}
            <ellipse cx="600" cy="500" rx="800" ry="150" fill="url(#glowGradient)" opacity="0.5" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 lg:px-8 relative z-10">
          {/* Top Badge */}
          <div className="flex items-center justify-center gap-2 mb-8">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/20 text-[var(--color-primary)] text-sm font-medium">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
              50,000+ NEW JOBS THIS MONTH
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl lg:text-6xl xl:text-7xl font-heading font-bold text-[var(--color-text-primary)] text-center mb-6 text-balance leading-tight">
            Find Your Dream Job Today
          </h1>

          {/* Subheadline */}
          <p className="text-lg lg:text-xl text-[var(--color-text-secondary)] text-center max-w-3xl mx-auto mb-12 leading-relaxed">
            Pathly connects top talent with world-class companies. Browse thousands of curated opportunities and land your next role &ndash; faster
          </p>

          {/* Dual Search Bar */}
          <div className="max-w-4xl mx-auto mb-8">
            <div className="bg-[var(--color-card)] border border-[var(--color-border)] rounded-2xl p-1.5 lg:p-2 shadow-2xl">
              <div className="flex flex-col lg:flex-row gap-1.5 lg:gap-2">
                <div className="flex-1 relative">
                  <label htmlFor="job-search" className="sr-only">Job title, skill or company</label>
                  <input
                    type="text"
                    id="job-search"
                    placeholder="Job title, skill or company"
                    className="w-full bg-transparent border-0 focus:ring-0 text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] text-base lg:text-lg px-6 py-4.5 lg:py-5 outline-none"
                  />
                </div>
                <div className="hidden lg:block w-px bg-[var(--color-border)]" aria-hidden="true" />
                <div className="flex-1 relative">
                  <label htmlFor="location-search" className="sr-only">Location or Remote</label>
                  <input
                    type="text"
                    id="location-search"
                    placeholder="Location or Remote"
                    className="w-full bg-transparent border-0 focus:ring-0 text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] text-base lg:text-lg px-6 py-4.5 lg:py-5 outline-none"
                  />
                </div>
                <button className="flex items-center justify-center w-14 lg:w-16 h-14 lg:h-16 rounded-xl bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] transition-colors shrink-0" aria-label="Search jobs">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Trending Positions */}
          <div className="text-center">
            <p className="text-[var(--color-text-muted)] text-sm font-medium mb-4">Trending Position</p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {["Product Designer", "AI Engineering", "Dev-ops Engineer"].map((tag, i) => (
                <Link
                  key={tag}
                  href="/jobs"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-card)] border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] hover:border-[var(--color-primary)]/30 transition-all text-sm font-medium"
                >
                  {tag}
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 lg:py-24 bg-[var(--color-surface)] border-y border-[var(--color-border)]">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <p className="text-center text-[var(--color-text-secondary)] text-lg mb-12 max-w-2xl mx-auto">
            Assisting over 15,000 job seekers find their dream positions.
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {[
              { value: "50K", label: "Active Jobs", icon: "briefcase" },
              { value: "12K", label: "Companies", icon: "building" },
              { value: "2M", label: "Job Seekers", icon: "users" },
              { value: "97%", label: "Satisfaction Rate", icon: "star" },
            ].map((stat, i) => (
              <div key={stat.label} className="text-center p-6 lg:p-8 bg-[var(--color-card)] border border-[var(--color-border)] rounded-2xl relative overflow-hidden group">
                {/* Top-left outline icon */}
                <div className="absolute top-4 left-4 w-10 h-10 rounded-xl border border-[var(--color-primary)]/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  {stat.icon === "briefcase" && (
                    <svg className="w-5 h-5 text-[var(--color-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  )}
                  {stat.icon === "building" && (
                    <svg className="w-5 h-5 text-[var(--color-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                  )}
                  {stat.icon === "users" && (
                    <svg className="w-5 h-5 text-[var(--color-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                  )}
                  {stat.icon === "star" && (
                    <svg className="w-5 h-5 text-[var(--color-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg>
                  )}
                </div>
                <div className="relative z-10">
                  <div className="text-4xl lg:text-5xl font-heading font-bold text-[var(--color-text-primary)] mb-2">{stat.value}</div>
                  <div className="text-[var(--color-text-secondary)] font-medium">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Smart Job Discovery / Featured Jobs Section */}
      <section className="py-16 lg:py-24 bg-[var(--color-background)]">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/20 text-[var(--color-primary)] text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-sm bg-[var(--color-primary)]" />
              SMART JOB DISCOVERY
              <span className="w-2 h-2 rounded-sm bg-[var(--color-primary)]" />
            </div>
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-[var(--color-text-primary)]">
              The roles you'd never find by searching
            </h2>
          </div>

          {/* Job Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {[
              {
                title: "Frontend Developer",
                company: "TechCorp Inc.",
                location: "New York, USA",
                type: "Hybrid",
                salary: "$120K - $180K",
                description: "Build beautiful, performant user interfaces using React, TypeScript, and modern CSS. Work with a talented team of designers and engineers."
              },
              {
                title: "AI/ML Engineer",
                company: "DeepMind Labs",
                location: "San Francisco, USA",
                type: "Remote",
                salary: "$150K - $250K",
                description: "Develop cutting-edge machine learning models for natural language processing and computer vision applications."
              },
              {
                title: "DevOps Engineer",
                company: "CloudScale",
                location: "Austin, USA",
                type: "On-site",
                salary: "$110K - $160K",
                description: "Manage cloud infrastructure, CI/CD pipelines, and automation for high-scale distributed systems."
              },
              {
                title: "Product Designer",
                company: "DesignStudio",
                location: "London, UK",
                type: "Hybrid",
                salary: "$90K - $140K",
                description: "Create intuitive user experiences for enterprise SaaS products. Lead design systems and user research initiatives."
              },
              {
                title: "Backend Engineer",
                company: "FinTech Solutions",
                location: "Berlin, Germany",
                type: "Remote",
                salary: "$100K - $150K",
                description: "Design and implement scalable microservices using Go, PostgreSQL, and Kubernetes."
              },
              {
                title: "Full Stack Developer",
                company: "StartupXYZ",
                location: "Toronto, Canada",
                type: "Hybrid",
                salary: "$100K - $140K",
                description: "Own features end-to-end from database to UI. Work with React, Node.js, and modern cloud technologies."
              },
            ].map((job, i) => (
              <article key={i} className="bg-[var(--color-card)] border border-[var(--color-border)] rounded-2xl p-6 lg:p-7 hover:border-[var(--color-primary)]/30 transition-all group">
                <div className="mb-4">
                  <h3 className="text-xl font-heading font-bold text-[var(--color-text-primary)] mb-1 group-hover:text-[var(--color-primary)] transition-colors">{job.title}</h3>
                  <p className="text-[var(--color-text-secondary)] text-sm">{job.company}</p>
                </div>
                <p className="text-[var(--color-text-muted)] text-sm mb-5 line-clamp-2">{job.description}</p>
                <div className="flex flex-wrap items-center gap-3 mb-5">
                  <span className="inline-flex items-center gap-1.5 text-[var(--color-text-muted)] text-sm">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                    {job.location}
                  </span>
                  <span className="badge-neutral px-3 py-1 text-xs">{job.type}</span>
                  <span className="ml-auto text-[var(--color-primary)] font-semibold text-sm">{job.salary}</span>
                </div>
                <Link
                  href="/jobs"
                  className="inline-flex items-center gap-1.5 text-[var(--color-primary)] font-medium text-sm hover:text-[var(--color-primary-light)] transition-colors group"
                >
                  Apply Now
                  <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </article>
            ))}
          </div>

          {/* View All Jobs CTA */}
          <div className="text-center">
            <Link href="/jobs" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-[var(--color-background)] font-semibold text-base hover:bg-[var(--color-text-primary)]/90 transition-colors">
              View all job open
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 lg:py-24 bg-[var(--color-surface)] border-y border-[var(--color-border)]">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/20 text-[var(--color-primary)] text-sm font-medium mb-6">
              FEATURES JOB
            </div>
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-[var(--color-text-primary)]">
              Everything you need to succeed
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: "search", title: "Smart Search", desc: "AI-powered search that understands your intent, not just keywords." },
              { icon: "dollar", title: "Salary Insights", desc: "Real-time salary data and compensation benchmarks for every role." },
              { icon: "building", title: "Top Companies", desc: "Curated listings from verified, high-quality employers worldwide." },
              { icon: "bookmark", title: "Saved Jobs", desc: "Bookmark and organize your favorite opportunities in one place." },
              { icon: "zap", title: "One-Click Apply", desc: "Apply to multiple positions with a single click using your profile." },
              { icon: "file", title: "Resume Builder", desc: "Professional resume templates with AI-powered optimization suggestions." },
              { icon: "target", title: "Skill-Based Matching", desc: "Get matched to roles based on your actual skills and experience." },
              { icon: "trending", title: "Career Growth Resources", desc: "Courses, mentorship, and guides to accelerate your career path." },
            ].map((feature, i) => (
              <div key={i} className="bg-[var(--color-card)] border border-[var(--color-border)] rounded-2xl p-6 hover:border-[var(--color-primary)]/30 transition-all">
                <div className="w-12 h-12 rounded-xl bg-[var(--color-primary)]/10 flex items-center justify-center mb-4">
                  {feature.icon === "search" && <svg className="w-6 h-6 text-[var(--color-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>}
                  {feature.icon === "dollar" && <svg className="w-6 h-6 text-[var(--color-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
                  {feature.icon === "building" && <svg className="w-6 h-6 text-[var(--color-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>}
                  {feature.icon === "bookmark" && <svg className="w-6 h-6 text-[var(--color-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" /></svg>}
                  {feature.icon === "zap" && <svg className="w-6 h-6 text-[var(--color-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>}
                  {feature.icon === "file" && <svg className="w-6 h-6 text-[var(--color-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>}
                  {feature.icon === "target" && <svg className="w-6 h-6 text-[var(--color-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>}
                  {feature.icon === "trending" && <svg className="w-6 h-6 text-[var(--color-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" /></svg>}
                </div>
                <h3 className="text-lg font-heading font-semibold text-[var(--color-text-primary)] mb-2">{feature.title}</h3>
                <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 lg:py-24 bg-[var(--color-background)]">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/20 text-[var(--color-primary)] text-sm font-medium mb-6">
              PRICING
            </div>
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-[var(--color-text-primary)]">
              Pay for the leverage, not the listings
            </h2>
          </div>

          {/* Toggle */}
          <div className="flex items-center justify-center gap-4 mb-12">
            <span className="text-[var(--color-text-secondary)] font-medium">Monthly</span>
            <div className="relative">
              <input type="checkbox" id="billing-toggle" className="peer sr-only" defaultChecked />
              <label htmlFor="billing-toggle" className="w-14 h-8 bg-[var(--color-border)] rounded-full peer-focus:ring-2 peer-focus:ring-[var(--color-primary)]/20 peer-checked:bg-[var(--color-primary)] peer-checked:border-[var(--color-primary)] border border-[var(--color-border)] transition-colors cursor-pointer flex items-center px-1" />
            </div>
            <span className="text-[var(--color-primary)] font-semibold">Yearly</span>
            <span className="badge-primary px-3 py-1 text-xs ml-2">25% off</span>
          </div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Starter */}
            <article className="bg-[var(--color-card)] border border-[var(--color-border)] rounded-2xl p-6 lg:p-8 flex flex-col">
              <div className="mb-6">
                <h3 className="text-xl font-heading font-bold text-[var(--color-text-primary)] mb-2">Starter</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-heading font-bold text-[var(--color-text-primary)]">$0</span>
                  <span className="text-[var(--color-text-muted)]">/month</span>
                </div>
              </div>
              <ul className="flex-1 space-y-4 mb-8">
                {[
                  "Access to 100+ job listings",
                  "Basic search & filters",
                  "Email job alerts (weekly)",
                  "Save up to 10 jobs",
                  "Standard profile visibility",
                ].map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-[var(--color-text-secondary)] text-sm">
                    <svg className="w-5 h-5 text-[var(--color-primary)] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <Link href="/pricing" className="btn-secondary w-full justify-center py-3 rounded-xl font-medium">Choose This Plan &rarr;</Link>
            </article>

            {/* Growth - Highlighted */}
            <article className="bg-[var(--color-card)] border-2 border-[var(--color-primary)]/50 rounded-2xl p-6 lg:p-8 flex flex-col relative shadow-[0_0_0_1px_var(--color-primary)]/20">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[var(--color-primary)] text-white text-xs font-semibold px-3 py-1 rounded-full">Most Popular</div>
              <div className="mb-6">
                <h3 className="text-xl font-heading font-bold text-[var(--color-text-primary)] mb-2">Growth</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-heading font-bold text-[var(--color-text-primary)]">$17</span>
                  <span className="text-[var(--color-text-muted)]">/month</span>
                </div>
                <p className="text-[var(--color-text-muted)] text-sm mt-1">Billed $204 yearly (save 25%)</p>
              </div>
              <ul className="flex-1 space-y-4 mb-8">
                {[
                  "Unlimited job listings access",
                  "Advanced AI-powered search",
                  "Real-time salary insights",
                  "Unlimited saved jobs & alerts",
                  "Priority profile visibility",
                  "One-click applications",
                  "Resume builder & review",
                ].map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-[var(--color-text-secondary)] text-sm">
                    <svg className="w-5 h-5 text-[var(--color-primary)] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <Link href="/pricing" className="btn-primary w-full justify-center py-3 rounded-xl font-medium">Choose This Plan &rarr;</Link>
            </article>

            {/* Premium */}
            <article className="bg-[var(--color-card)] border border-[var(--color-border)] rounded-2xl p-6 lg:p-8 flex flex-col">
              <div className="mb-6">
                <h3 className="text-xl font-heading font-bold text-[var(--color-text-primary)] mb-2">Premium</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-heading font-bold text-[var(--color-text-primary)]">$99</span>
                  <span className="text-[var(--color-text-muted)]">/month</span>
                </div>
                <p className="text-[var(--color-text-muted)] text-sm mt-1">Billed $1,188 yearly (save 25%)</p>
              </div>
              <ul className="flex-1 space-y-4 mb-8">
                {[
                  "Everything in Growth, plus:",
                  "Dedicated career coach",
                  "Custom skill assessments",
                  "Exclusive company insights",
                  "Interview preparation AI",
                  "Salary negotiation support",
                  "Lifetime access to resources",
                ].map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-[var(--color-text-secondary)] text-sm">
                    <svg className="w-5 h-5 text-[var(--color-primary)] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <Link href="/pricing" className="btn-secondary w-full justify-center py-3 rounded-xl font-medium">Choose This Plan &rarr;</Link>
            </article>
          </div>
        </div>
      </section>

{/* Bottom CTA Section */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        {/* Background Grid Globe */}
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <svg className="w-full h-full opacity-40" viewBox="0 0 1200 600" preserveAspectRatio="none">
            <defs>
              <linearGradient id="ctaGridGradient" x1="0%" y1="50%" x2="100%" y2="50%">
                <stop offset="0%" stopColor="#6366F1" stopOpacity="0.3" />
                <stop offset="50%" stopColor="#6366F1" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#6366F1" stopOpacity="0.3" />
              </linearGradient>
              <radialGradient id="ctaGlowGradient" cx="50%" cy="50%" r="60%">
                <stop offset="0%" stopColor="#6366F1" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
              </radialGradient>
            </defs>
            {/* Curved wireframe sphere/grid */}
            <circle cx="600" cy="300" r="280" stroke="url(#ctaGridGradient)" strokeWidth="1" fill="none" opacity="0.5" />
            <circle cx="600" cy="300" r="220" stroke="url(#ctaGridGradient)" strokeWidth="1" fill="none" opacity="0.4" />
            <circle cx="600" cy="300" r="160" stroke="url(#ctaGridGradient)" strokeWidth="1" fill="none" opacity="0.3" />
            <circle cx="600" cy="300" r="100" stroke="url(#ctaGridGradient)" strokeWidth="1" fill="none" opacity="0.2" />
            {/* Vertical lines */}
            <g stroke="url(#ctaGridGradient)" strokeWidth="0.5" opacity="0.4">
              <line x1="600" y1="20" x2="600" y2="580" />
              <line x1="400" y1="80" x2="400" y2="520" />
              <line x1="800" y1="80" x2="800" y2="520" />
              <line x1="300" y1="140" x2="300" y2="460" />
              <line x1="900" y1="140" x2="900" y2="460" />
            </g>
            {/* Horizontal curves */}
            <g stroke="url(#ctaGridGradient)" strokeWidth="0.5" opacity="0.4" fill="none">
              <path d="M200,300 Q400,180 600,200 T1000,300" />
              <path d="M200,300 Q400,420 600,400 T1000,300" />
            </g>
            {/* Central glow */}
            <circle cx="600" cy="300" r="120" fill="url(#ctaGlowGradient)" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 lg:px-8 relative z-10 text-center">
          <h2 className="text-3xl lg:text-5xl font-heading font-bold text-[var(--color-text-primary)] mb-6 max-w-3xl mx-auto">
            Your next role is already looking for you
          </h2>
          <p className="text-lg lg:text-xl text-[var(--color-text-secondary)] mb-10 max-w-2xl mx-auto leading-relaxed">
            Build a profile in three minutes. The matches start arriving tomorrow morning.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/register" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white text-[var(--color-background)] font-semibold text-base hover:bg-[var(--color-text-primary)]/90 transition-colors">
              Create a free account
            </Link>
            <Link href="/pricing" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[var(--color-card)] border border-[var(--color-border)] text-[var(--color-text-primary)] font-semibold text-base hover:bg-[var(--color-surface)] hover:border-[var(--color-border-strong)] transition-all">
              View pricing
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}