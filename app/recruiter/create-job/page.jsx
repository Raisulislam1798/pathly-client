"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import { api } from "@/lib/api";
import { useModal, LimitModal } from "@/components/ui/Modal";
import { EmptyState } from "@/components/ui/EmptyState";

const categories = ["Design", "Engineering", "Product", "Data", "Marketing", "Support"];
const jobTypes = ["Full-time", "Part-time", "Contract", "Internship"];
const experienceLevels = ["Entry (0-1 year)", "Junior (1-2 years)", "Mid (2-4 years)", "Senior (4-7 years)", "Lead (7+ years)"];
const currencies = ["USD", "EUR", "GBP", "CAD", "AUD"];

const steps = [
  { id: 1, title: "Basic Info", description: "Title, category, type, location" },
  { id: 2, title: "Details", description: "Salary, experience, description, skills" },
  { id: 3, title: "Company", description: "Company info, benefits, deadline" },
];

function CreateJobForm() {
  const router = useRouter();
  const { data: session } = useSession();
  const { openModal, closeModal } = useModal();
  const [currentStep, setCurrentStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    category: "",
    type: "",
    location: "",
    isRemote: false,
    salaryMin: "",
    salaryMax: "",
    currency: "USD",
    experience: "",
    description: "",
    responsibilities: [""],
    skills: [""],
    benefits: [{ icon: "health", label: "" }],
    deadline: "",
    company: { name: "", industry: "", website: "", about: "", size: "" },
  });

  const [stepErrors, setStepErrors] = useState({});

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Helper to safely get array from state for updaters
  const getStateArray = (prev, field, defaultValue = []) => {
    const val = prev[field];
    if (Array.isArray(val)) return [...val];
    if (typeof val === "string") return val.split(",").map(s => s.trim()).filter(Boolean);
    return defaultValue;
  };

  const handleStringArrayChange = (field, index, value) => {
    setFormData(prev => {
      const arr = getStateArray(prev, field);
      arr[index] = value;
      return { ...prev, [field]: arr };
    });
  };

  const handleNestedChange = (parent, field, value, index = null) => {
    setFormData(prev => {
      const newData = { ...prev };
      if (index !== null && Array.isArray(newData[parent])) {
        newData[parent] = [...newData[parent]];
        newData[parent][index] = { ...newData[parent][index], [field]: value };
      } else {
        newData[parent] = { ...newData[parent], [field]: value };
      }
      return newData;
    });
  };

  const addArrayItem = (field, defaultValue = "") => {
    setFormData(prev => ({
      ...prev,
      [field]: [...getStateArray(prev, field), defaultValue],
    }));
  };

  const addObjectArrayItem = (field, defaultObj) => {
    setFormData(prev => ({
      ...prev,
      [field]: [...getStateArray(prev, field, [{ icon: "health", label: "" }]), defaultObj],
    }));
  };

  const removeArrayItem = (field, index) => {
    setFormData(prev => {
      const arr = getStateArray(prev, field);
      arr.splice(index, 1);
      return { ...prev, [field]: arr };
    });
  };

  // Helper to safely get array fields (handles string, null, undefined)
  const getArray = (value, defaultValue = []) => {
    if (Array.isArray(value)) return value;
    if (typeof value === "string") return value.split(",").map(s => s.trim()).filter(Boolean);
    return defaultValue;
  };

  const validateStep = (step) => {
    const errors = {};
    switch (step) {
      case 1:
        if (!formData.title) errors.title = "Job title is required";
        if (!formData.category) errors.category = "Category is required";
        if (!formData.type) errors.type = "Job type is required";
        if (!formData.isRemote && !formData.location.trim()) errors.location = "Location is required";
        break;
      case 2:
        const salaryMin = parseInt(formData.salaryMin);
        const salaryMax = parseInt(formData.salaryMax);
        if (!formData.salaryMin) errors.salaryMin = "Minimum salary is required";
        if (!formData.salaryMax) errors.salaryMax = "Maximum salary is required";
        if (isNaN(salaryMin) || isNaN(salaryMax) || salaryMin > salaryMax) errors.salaryRange = "Valid salary range is required (min ≤ max)";
        if (!formData.experience) errors.experience = "Experience level is required";
        if (!formData.description.trim()) errors.description = "Job description is required";
        break;
      case 3:
        if (!formData.deadline) errors.deadline = "Application deadline is required";
        if (!formData.company.name.trim()) errors.companyName = "Company name is required";
        break;
    }
    setStepErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const responsibilities = getArray(formData.responsibilities);
    const skills = getArray(formData.skills);
    const benefits = getArray(formData.benefits);

    const payload = {
      title: formData.title.trim(),
      category: formData.category,
      type: formData.type,
      location: formData.location.trim(),
      isRemote: formData.isRemote,
      salaryMin: parseInt(formData.salaryMin),
      salaryMax: parseInt(formData.salaryMax),
      currency: formData.currency,
      experience: formData.experience.trim(),
      description: formData.description.trim(),
      responsibilities: responsibilities.filter(r => r.trim()),
      skills: skills.filter(s => s.trim()),
      benefits: benefits.filter(b => b.label?.trim()),
      deadline: formData.deadline,
      company: {
        name: formData.company.name.trim(),
        industry: formData.company.industry.trim(),
        website: formData.company.website.trim(),
        about: formData.company.about.trim(),
        size: formData.company.size.trim(),
      },
    };

    try {
      const data = await api.post("/recruiter/jobs", payload);

      router.push("/recruiter/my-jobs");
    } catch (err) {
      if (err.status === 403 && err.code === "LIMIT_REACHED") {
        const modalId = openModal({
          title: "Monthly Limit Reached",
          children: (
            <div className="space-y-4">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-warning/20 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-warning" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
                </div>
                <h4 className="text-xl font-semibold">You&apos;ve reached your monthly limit</h4>
                <p className="text-base-content/60 mt-2">
                  You&apos;ve used <strong>{err.data.data.used}/{err.data.data.limit}</strong> {err.data.data.plan === "free" ? "free" : err.data.data.plan} plan actions this month.
                </p>
                <p className="text-sm text-base-content/50 mt-1">Limits reset on the 1st of every month.</p>
              </div>
              <div className="bg-base-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-base-content/60">Usage this month</span>
                  <span className="font-medium">{err.data.data.used}/{err.data.data.limit}</span>
                </div>
                <div className="h-2 bg-base-300 rounded-full overflow-hidden">
                  <div className="bg-warning h-full rounded-full transition-all" style={{ width: `${Math.min(100, (err.data.data.used/err.data.data.limit)*100)}%` }}></div>
                </div>
              </div>
            </div>
          ),
          action: { label: "Upgrade Plan", onClick: () => { closeModal(modalId); router.push("/recruiter/billing"); } },
        });
        setSubmitting(false);
        return;
      }

      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const goNext = () => {
    if (validateStep(currentStep)) {
      // Clean up empty entries when moving from step 2
      if (currentStep === 2) {
        setFormData(prev => ({
          ...prev,
          responsibilities: getStateArray(prev, "responsibilities").filter(r => r.trim()),
          skills: getStateArray(prev, "skills").filter(s => s.trim()),
        }));
      }
      setCurrentStep(prev => Math.min(prev + 1, 3));
    }
  };

  const goBack = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      <div className="form-control">
        <label className="label"><span className="label-text">Job Title *</span></label>
        <input type="text" className="input input-bordered w-full" placeholder="e.g., Senior Frontend Engineer" value={formData.title} onChange={e => handleChange("title", e.target.value)} required />
        {stepErrors.title && <label className="label text-error"><span className="label-text-alt">{stepErrors.title}</span></label>}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="form-control">
          <label className="label"><span className="label-text">Category *</span></label>
          <select className="select select-bordered w-full" value={formData.category} onChange={e => handleChange("category", e.target.value)} required>
            <option value="" disabled>Select category</option>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          {stepErrors.category && <label className="label text-error"><span className="label-text-alt">{stepErrors.category}</span></label>}
        </div>
        <div className="form-control">
          <label className="label"><span className="label-text">Job Type *</span></label>
          <select className="select select-bordered w-full" value={formData.type} onChange={e => handleChange("type", e.target.value)} required>
            <option value="" disabled>Select type</option>
            {jobTypes.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
          {stepErrors.type && <label className="label text-error"><span className="label-text-alt">{stepErrors.type}</span></label>}
        </div>
      </div>
      <div className="form-control">
        <label className="label">
          <span className="label-text">Location {formData.isRemote ? "(optional for remote)" : "*"}</span>
        </label>
        <input
          type="text"
          className="input input-bordered w-full"
          placeholder={formData.isRemote ? "e.g., Worldwide (optional)" : "e.g., San Francisco, CA"}
          value={formData.location}
          onChange={e => handleChange("location", e.target.value)}
          required={!formData.isRemote}
        />
        {stepErrors.location && <label className="label text-error"><span className="label-text-alt">{stepErrors.location}</span></label>}
      </div>
      <div className="form-control">
        <label className="label cursor-pointer justify-start gap-2">
          <input type="checkbox" className="checkbox checkbox-primary" checked={formData.isRemote} onChange={e => handleChange("isRemote", e.target.checked)} />
          <span className="label-text">This is a remote position</span>
        </label>
      </div>
    </div>
  );

  const renderStep2 = () => {
    const responsibilities = getArray(formData.responsibilities, [""]);
    const skills = getArray(formData.skills, [""]);

    return (
      <div className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="form-control">
            <label className="label"><span className="label-text">Minimum Salary *</span></label>
            <input type="number" className="input input-bordered w-full" placeholder="80000" value={formData.salaryMin} onChange={e => handleChange("salaryMin", e.target.value)} required min="0" />
            {(stepErrors.salaryMin || stepErrors.salaryRange) && <label className="label text-error"><span className="label-text-alt">{stepErrors.salaryMin || stepErrors.salaryRange}</span></label>}
          </div>
          <div className="form-control">
            <label className="label"><span className="label-text">Maximum Salary *</span></label>
            <input type="number" className="input input-bordered w-full" placeholder="120000" value={formData.salaryMax} onChange={e => handleChange("salaryMax", e.target.value)} required min="0" />
            {stepErrors.salaryMax && !stepErrors.salaryRange && <label className="label text-error"><span className="label-text-alt">{stepErrors.salaryMax}</span></label>}
          </div>
        </div>
        <div className="form-control">
          <label className="label"><span className="label-text">Currency</span></label>
          <select className="select select-bordered w-full" value={formData.currency} onChange={e => handleChange("currency", e.target.value)}>
            {currencies.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div className="form-control">
          <label className="label"><span className="label-text">Experience Level *</span></label>
          <select className="select select-bordered w-full" value={formData.experience} onChange={e => handleChange("experience", e.target.value)} required>
            <option value="" disabled>Select experience level</option>
            {experienceLevels.map(e => <option key={e} value={e}>{e}</option>)}
          </select>
          {stepErrors.experience && <label className="label text-error"><span className="label-text-alt">{stepErrors.experience}</span></label>}
        </div>
        <div className="form-control">
          <label className="label"><span className="label-text">Job Description *</span></label>
          <textarea className="textarea textarea-bordered w-full h-40" placeholder="Describe the role, responsibilities, and requirements..." value={formData.description} onChange={e => handleChange("description", e.target.value)} required />
          {stepErrors.description && <label className="label text-error"><span className="label-text-alt">{stepErrors.description}</span></label>}
        </div>
        <div className="form-control">
          <label className="label">
            <span className="label-text">Responsibilities</span>
            <button type="button" className="btn btn-ghost btn-xs btn-circle ml-2" onClick={() => addArrayItem("responsibilities")}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4"/></svg>
            </button>
          </label>
          <div className="space-y-2 mt-2">
            {responsibilities.map((resp, idx) => (
              <div key={idx} className="flex gap-2">
                <input type="text" className="input input-bordered flex-1" placeholder={`Responsibility ${idx + 1}`} value={resp} onChange={e => handleStringArrayChange("responsibilities", idx, e.target.value)} />
                {responsibilities.length > 1 && (
                  <button type="button" className="btn btn-ghost btn-xs btn-circle text-error" onClick={() => removeArrayItem("responsibilities", idx)}>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/></svg>
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
        <div className="form-control">
          <label className="label">
            <span className="label-text">Required Skills</span>
            <button type="button" className="btn btn-ghost btn-xs btn-circle ml-2" onClick={() => addArrayItem("skills")}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4"/></svg>
            </button>
          </label>
          <div className="space-y-2 mt-2">
            {skills.map((skill, idx) => (
              <div key={idx} className="flex gap-2">
                <input type="text" className="input input-bordered flex-1" placeholder={`Skill ${idx + 1} (e.g., React, Node.js)`} value={skill} onChange={e => handleStringArrayChange("skills", idx, e.target.value)} />
                {skills.length > 1 && (
                  <button type="button" className="btn btn-ghost btn-xs btn-circle text-error" onClick={() => removeArrayItem("skills", idx)}>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/></svg>
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const benefitIcons = ["health", "dental", "vision", "vacation", "401k", "remote", "learning", "equipment", "wellness", "food"];

  const renderStep3 = () => {
    const benefits = getArray(formData.benefits, [{ icon: "health", label: "" }]);

    return (
      <div className="space-y-6">
        <div className="form-control">
          <label className="label"><span className="label-text">Application Deadline *</span></label>
          <input type="date" className="input input-bordered w-full" value={formData.deadline} onChange={e => handleChange("deadline", e.target.value)} required min={new Date().toISOString().split("T")[0]} />
          {stepErrors.deadline && <label className="label text-error"><span className="label-text-alt">{stepErrors.deadline}</span></label>}
        </div>
        <h4 className="font-semibold text-base-content border-t pt-4 mt-4">Company Information</h4>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="form-control">
            <label className="label"><span className="label-text">Company Name *</span></label>
            <input type="text" className="input input-bordered w-full" placeholder={session?.user?.companyName || "e.g., TechFlow Systems"} value={formData.company.name} onChange={e => handleNestedChange("company", "name", e.target.value)} required />
            {stepErrors.companyName && <label className="label text-error"><span className="label-text-alt">{stepErrors.companyName}</span></label>}
          </div>
          <div className="form-control">
            <label className="label"><span className="label-text">Industry</span></label>
            <input type="text" className="input input-bordered w-full" placeholder="e.g., Technology" value={formData.company.industry} onChange={e => handleNestedChange("company", "industry", e.target.value)} />
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="form-control">
            <label className="label"><span className="label-text">Website</span></label>
            <input type="url" className="input input-bordered w-full" placeholder="https://company.com" value={formData.company.website} onChange={e => handleNestedChange("company", "website", e.target.value)} />
          </div>
          <div className="form-control">
            <label className="label"><span className="label-text">Company Size</span></label>
            <select className="select select-bordered w-full" value={formData.company.size} onChange={e => handleNestedChange("company", "size", e.target.value)}>
              <option value="">Select size</option>
              <option value="1-10">1-10</option>
              <option value="11-50">11-50</option>
              <option value="51-200">51-200</option>
              <option value="201-500">201-500</option>
              <option value="501-1000">501-1000</option>
              <option value="1000+">1000+</option>
            </select>
          </div>
        </div>
        <div className="form-control">
          <label className="label"><span className="label-text">About Company</span></label>
          <textarea className="textarea textarea-bordered w-full h-32" placeholder="Brief description of your company..." value={formData.company.about} onChange={e => handleNestedChange("company", "about", e.target.value)} />
        </div>
        <h4 className="font-semibold text-base-content border-t pt-4 mt-4">Benefits</h4>
        <div className="space-y-2">
          {benefits.map((benefit, idx) => (
            <div key={idx} className="flex gap-2">
              <select className="select select-bordered w-32" value={benefit.icon} onChange={e => handleNestedChange("benefits", "icon", e.target.value, idx)}>
                {benefitIcons.map(icon => <option key={icon} value={icon}>{icon.charAt(0).toUpperCase() + icon.slice(1)}</option>)}
              </select>
              <input type="text" className="input input-bordered flex-1" placeholder="Benefit description" value={benefit.label} onChange={e => handleNestedChange("benefits", "label", e.target.value, idx)} />
              {(benefits.length > 1 || idx > 0) && (
                <button type="button" className="btn btn-ghost btn-xs btn-circle text-error" onClick={() => removeArrayItem("benefits", idx)}>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/></svg>
                </button>
              )}
            </div>
          ))}
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => addObjectArrayItem("benefits", { icon: "health", label: "" })}>
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4"/></svg>
            Add Benefit
          </button>
        </div>
      </div>
    );
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1: return renderStep1();
      case 2: return renderStep2();
      case 3: return renderStep3();
      default: return null;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-heading font-bold text-base-content">Create Job Post</h1>
        <p className="text-base-content/60 mt-1">Fill in the details below to post a new job opening</p>
      </div>

      {/* Stepper */}
      <div className="hidden md:flex items-center justify-between">
        {steps.map((step, idx) => (
          <div key={step.id} className="flex items-center">
            <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 font-medium transition-all ${
              currentStep > step.id ? "bg-primary border-primary text-primary-content" :
              currentStep === step.id ? "bg-primary border-primary text-primary-content" :
              "bg-base-300 border-base-300 text-base-content/50"
            }`}>
              {currentStep > step.id ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/></svg>
              ) : (
                step.id
              )}
            </div>
            {idx < steps.length - 1 && (
              <div className={`w-24 h-1 mx-2 ${
                currentStep > step.id + 1 ? "bg-primary" : "bg-base-300"
              }`}></div>
            )}
            {idx === steps.length - 1 && null}
          </div>
        ))}
      </div>
      <div className="md:hidden space-y-2">
        {steps.map((step, idx) => (
          <div key={step.id} className={`flex items-center gap-3 p-3 rounded-lg ${
            currentStep >= step.id ? "bg-primary/10 border border-primary/30" : "bg-base-300/50"
          }`}>
            <div className={`flex items-center justify-center w-8 h-8 rounded-full border-2 font-medium text-sm ${
              currentStep > step.id ? "bg-primary border-primary text-primary-content" :
              currentStep === step.id ? "bg-primary border-primary text-primary-content" :
              "bg-base-300 border-base-300 text-base-content/50"
            }`}>
              {currentStep > step.id ? (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/></svg>
              ) : (
                step.id
              )}
            </div>
            <div>
              <p className="font-medium text-sm">{step.title}</p>
              <p className="text-xs text-base-content/60">{step.description}</p>
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="card card-primary">
        <div className="card-body space-y-6">
          {error && (
            <div className="alert alert-error">
              <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              <span>{error}</span>
            </div>
          )}

          <div className="step-content">{renderStepContent()}</div>

          <div className="flex justify-between pt-4 border-t">
            {currentStep > 1 && (
              <button type="button" className="btn btn-ghost" onClick={goBack} disabled={submitting}>
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/></svg>
                Back
              </button>
            )}
            {currentStep < 3 ? (
              <button type="button" className="btn btn-primary" onClick={goNext} disabled={submitting}>
                Next
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>
              </button>
            ) : (
              <button type="submit" className="btn btn-primary" disabled={submitting}>
                {submitting ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" /></svg>
                    Creating...
                  </>
                ) : (
                  "Create Job Post"
                )}
              </button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}

export default function CreateJobPage() {
  return <CreateJobForm />;
}