"use client";

import { useState, useEffect } from "react";
import { useSession } from "@/lib/auth-client";
import { useToast } from "@/components/ui/ToastProvider";
import { useModal } from "@/components/ui/Modal";
import { ImageUpload } from "@/components/ui/ImageUpload";
import { api } from "@/lib/api";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

export function ApplyModal({ job, onSuccess, onClose }) {
  const { data: session } = useSession();
  const user = session?.user;

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    expectedSalary: "",
    portfolio: "",
    coverLetter: "",
    cvImage: null,
  });
  const [errors, setErrors] = useState({});
  const { toast } = useToast();
  const { openModal } = useModal();
  const router = useRouter();

  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        fullName: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        cvImage: user.resumeImage || null,
      }));
    }
  }, [user]);

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Invalid email";
    if (!formData.phone.trim()) newErrors.phone = "Phone is required";
    if (!formData.cvImage) newErrors.cvImage = "CV image is required";
    if (!job?.id) {
      newErrors.jobId = "Invalid job ID";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      if (errors.jobId) {
        toast({ message: errors.jobId, type: "error" });
      }
      return;
    }

    setLoading(true);
    try {
      await api.post("/applications", {
        jobId: job.id,
        ...formData,
      });
      toast({ message: "Application submitted successfully!", type: "success" });
      onSuccess?.();
      onClose?.();
    } catch (err) {
      if (err.code === "LIMIT_REACHED") {
        openModal({
          title: "Monthly Limit Reached",
          children: (
            <div className="space-y-4 text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-warning/20 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-warning" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
              </div>
              <h4 className="text-xl font-semibold">Monthly Application Limit Reached</h4>
              <p className="text-base-content/60">
                You&apos;ve used <strong>{err.data.used}/{err.data.limit}</strong> applications this month on your {err.data.plan} plan.
              </p>
              <div className="bg-base-200 rounded-lg p-4">
                <div className="h-2 bg-base-300 rounded-full overflow-hidden">
                  <div className="bg-warning h-full rounded-full" style={{ width: `${Math.min(100, (err.data.used/err.data.limit)*100)}%` }}></div>
                </div>
              </div>
            </div>
          ),
          action: { label: "Upgrade Plan", onClick: () => { onClose?.(); router.push("/pricing"); } },
          onClose,
        });
      } else if (err.code === "ALREADY_APPLIED") {
        toast({ message: "You have already applied to this job", type: "error" });
      } else if (err.code === "CV_TOO_LARGE") {
        toast({ message: "CV image exceeds 2MB limit. Please compress and try again.", type: "error" });
      } else if (err.code === "INVALID_CV_TYPE") {
        toast({ message: "CV image must be JPG, PNG, or WEBP format.", type: "error" });
      } else {
        toast({ message: err.message || "Failed to submit application", type: "error" });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="label">Full Name <span className="text-error">*</span></label>
          <input
            type="text"
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            className={cn("input input-bordered w-full", errors.fullName && "input-error")}
            placeholder="John Doe"
          />
          {errors.fullName && <p className="text-error text-sm mt-1">{errors.fullName}</p>}
        </div>
        <div>
          <label className="label">Email <span className="text-error">*</span></label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className={cn("input input-bordered w-full", errors.email && "input-error")}
            placeholder="john@example.com"
          />
          {errors.email && <p className="text-error text-sm mt-1">{errors.email}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="label">Phone <span className="text-error">*</span></label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className={cn("input input-bordered w-full", errors.phone && "input-error")}
            placeholder="+1 (555) 123-4567"
          />
          {errors.phone && <p className="text-error text-sm mt-1">{errors.phone}</p>}
        </div>
        <div>
          <label className="label">Expected Salary (USD/yr)</label>
          <input
            type="text"
            value={formData.expectedSalary}
            onChange={(e) => setFormData({ ...formData, expectedSalary: e.target.value })}
            className="input input-bordered w-full"
            placeholder="e.g., 120000"
          />
        </div>
      </div>

      <div>
        <label className="label">Portfolio / LinkedIn URL</label>
        <input
          type="url"
          value={formData.portfolio}
          onChange={(e) => setFormData({ ...formData, portfolio: e.target.value })}
          className="input input-bordered w-full"
          placeholder="https://linkedin.com/in/johndoe"
        />
      </div>

      <div>
        <label className="label">Cover Letter</label>
        <textarea
          value={formData.coverLetter}
          onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
          rows={4}
          className="textarea textarea-bordered w-full"
          placeholder="Why are you a great fit for this role?"
        />
      </div>

      <div>
        <label className="label">CV / Resume <span className="text-error">*</span></label>
        <ImageUpload
          value={formData.cvImage}
          onChange={(val) => setFormData({ ...formData, cvImage: val })}
          label="Upload your CV (PNG, JPG, WebP, max 2MB)"
        />
        {errors.cvImage && <p className="text-error text-sm mt-1">{errors.cvImage}</p>}
      </div>

      <div className="flex gap-2 pt-4">
        <button type="button" onClick={onClose} className="btn btn-ghost flex-1" disabled={loading}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary flex-1" disabled={loading}>
          {loading ? "Submitting..." : "Submit Application"}
        </button>
      </div>
    </form>
  );
}