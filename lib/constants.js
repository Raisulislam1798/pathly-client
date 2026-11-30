export const PLANS = {
  free: { name: "Free", price: 0, recruiterLimit: 2, seekerLimit: 3 },
  basic: { name: "Basic", price: 9, recruiterLimit: 5, seekerLimit: 6 },
  pro: { name: "Pro", price: 19, recruiterLimit: 10, seekerLimit: 12 },
  ultra: { name: "Ultra Pro", price: 39, recruiterLimit: 20, seekerLimit: 24 },
};

export const PLAN_ORDER = ["basic", "pro", "ultra"];

export const JOB_TYPES = ["Full-time", "Part-time", "Contract", "Internship"];
export const CATEGORIES = ["Design", "Engineering", "Product", "Data", "Marketing", "Support"];
export const EXPERIENCE_LEVELS = ["Entry", "Junior", "Mid", "Senior", "Lead", "Principal"];
export const COMPANY_SIZES = ["1-10", "11-50", "51-200", "201-500", "501-1000", "1000+"];

export const APPLICATION_STATUSES = [
  { value: "applied", label: "Applied", color: "info" },
  { value: "reviewing", label: "Reviewing", color: "warning" },
  { value: "interviewing", label: "Interviewing", color: "info" },
  { value: "offered", label: "Offered", color: "success" },
  { value: "rejected", label: "Rejected", color: "error" },
];

export const JOB_STATUSES = [
  { value: "pending", label: "Pending", color: "warning" },
  { value: "approved", label: "Approved", color: "success" },
  { value: "rejected", label: "Rejected", color: "error" },
  { value: "closed", label: "Closed", color: "neutral" },
];

export const USER_ROLES = [
  { value: "seeker", label: "Job Seeker" },
  { value: "recruiter", label: "Recruiter" },
  { value: "admin", label: "Admin" },
];

export const USER_STATUSES = [
  { value: "active", label: "Active", color: "success" },
  { value: "blocked", label: "Blocked", color: "error" },
];

export const CURRENCIES = [
  { code: "USD", symbol: "$", label: "USD" },
  { code: "BDT", symbol: "৳", label: "BDT" },
];

export const USD_TO_BDT = 120;

export const SALARY_FORMAT = (min, max, currency = "USD") => {
  const sym = CURRENCIES.find(c => c.code === currency)?.symbol || "$";
  if (!min && !max) return "Negotiable";
  if (min && max) return `${sym}${Math.round(min/1000)}k – ${sym}${Math.round(max/1000)}k / yr`;
  if (min) return `${sym}${Math.round(min/1000)}k+ / yr`;
  return `Up to ${sym}${Math.round(max/1000)}k / yr`;
};

export const formatRelativeTime = (date) => {
  const d = new Date(date);
  const now = new Date();
  const diffMs = now - d;
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);
  
  if (diffSec < 60) return "just now";
  if (diffMin < 60) return `${diffMin}m ago`;
  if (diffHour < 24) return `${diffHour}h ago`;
  if (diffDay < 7) return `${diffDay}d ago`;
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
};

export const formatDate = (date) => {
  return new Date(date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
};

export const getStatusBadgeClass = (status) => {
  const map = {
    approved: "badge-success",
    offered: "badge-success",
    pending: "badge-warning",
    reviewing: "badge-warning",
    applied: "badge-info",
    interviewing: "badge-info",
    rejected: "badge-error",
    closed: "badge-neutral",
    active: "badge-success",
    blocked: "badge-error",
  };
  return map[status] || "badge-neutral";
};

export const getStatusLabel = (status) => {
  const map = {
    approved: "Approved",
    offered: "Offered",
    pending: "Pending",
    reviewing: "Reviewing",
    applied: "Applied",
    interviewing: "Interviewing",
    rejected: "Rejected",
    closed: "Closed",
    active: "Active",
    blocked: "Blocked",
  };
  return map[status] || status;
};