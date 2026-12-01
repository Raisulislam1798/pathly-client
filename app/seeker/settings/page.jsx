"use client";

import { useState, useEffect } from "react";
import { useSession } from "@/lib/auth-client";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { ImageUpload } from "@/components/ui/ImageUpload";
import { useToast } from "@/components/ui/ToastProvider";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const { data: session, refresh } = useSession();
  const user = session?.user;
  const { toast } = useToast();

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    headline: "",
    location: "",
    skills: "",
    resumeImage: null,
  });
  const [errors, setErrors] = useState({});
  const [currentResume, setCurrentResume] = useState(null);

  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        name: user.name || "",
        phone: user.phone || "",
        headline: user.headline || "",
        location: user.location || "",
        skills: user.skills?.join(", ") || "",
      }));
      if (user.resumeImage) {
        setCurrentResume(user.resumeImage);
        setFormData(prev => ({ ...prev, resumeImage: user.resumeImage }));
      }
    }
  }, [user]);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (formData.skills) {
      const skillsArray = formData.skills.split(",").map(s => s.trim()).filter(Boolean);
      if (skillsArray.length > 20) newErrors.skills = "Maximum 20 skills allowed";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSaving(true);
    try {
      const skillsArray = formData.skills
        ? formData.skills.split(",").map(s => s.trim()).filter(Boolean)
        : [];

      await api.patch("/seeker/settings", {
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        headline: formData.headline.trim(),
        location: formData.location.trim(),
        skills: skillsArray,
        resumeImage: formData.resumeImage,
      });

      toast({ message: "Profile updated successfully", type: "success" });
      refresh();
    } catch (err) {
      toast({ message: err.message || "Failed to update profile", type: "error" });
    } finally {
      setSaving(false);
    }
  };

  const handleRemoveResume = () => {
    setFormData(prev => ({ ...prev, resumeImage: null }));
    setCurrentResume(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-heading font-bold text-base-content">Settings</h1>
        <p className="text-base-content/60 mt-1">Manage your profile and preferences</p>
      </div>

      <div className="card card-primary">
        <div className="card-body">
          <h2 className="text-xl font-heading font-semibold mb-6">Profile</h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="label">Full Name <span className="text-error">*</span></label>
                <Input
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className={cn("w-full", errors.name && "input-error")}
                  placeholder="Your name"
                />
                {errors.name && <p className="text-error text-sm mt-1">{errors.name}</p>}
              </div>
              <div>
                <label className="label">Phone</label>
                <Input
                  type="tel"
                  value={formData.phone}
                  onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full"
                  placeholder="+1 (555) 123-4567"
                />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="label">Headline</label>
                <Input
                  value={formData.headline}
                  onChange={e => setFormData({ ...formData, headline: e.target.value })}
                  className="w-full"
                  placeholder="Senior Product Designer | Design Systems Expert"
                />
              </div>
              <div>
                <label className="label">Location</label>
                <Input
                  value={formData.location}
                  onChange={e => setFormData({ ...formData, location: e.target.value })}
                  className="w-full"
                  placeholder="San Francisco, CA"
                />
              </div>
            </div>

            <div>
              <label className="label">Skills <span className="label-text-alt">(comma-separated, max 20)</span></label>
              <Textarea
                value={formData.skills}
                onChange={e => setFormData({ ...formData, skills: e.target.value })}
                rows={2}
                className={cn("w-full", errors.skills && "textarea-error")}
                placeholder="React, TypeScript, Figma, Design Systems, User Research"
              />
              {errors.skills && <p className="text-error text-sm mt-1">{errors.skills}</p>}
              <p className="text-xs text-base-content/50 mt-1">
                {formData.skills.split(",").map(s => s.trim()).filter(Boolean).length}/20 skills
              </p>
            </div>

            <div className="pt-4 border-t border-base-300">
              <Button type="submit" className="btn-primary" disabled={saving}>
                {saving ? "Saving..." : "Save Changes"}
              </Button>
            </div>
          </form>
        </div>
      </div>

      <div className="card card-primary">
        <div className="card-body">
          <h2 className="text-xl font-heading font-semibold mb-6">Resume / CV</h2>

          <div className="space-y-4">
            <div>
              <label className="label">Upload Resume Image <span className="label-text-alt">(JPG, PNG, WebP ≤ 2MB)</span></label>
              <ImageUpload
                value={formData.resumeImage}
                onChange={(val) => setFormData({ ...formData, resumeImage: val })}
                label="Drag & drop or click to upload your resume image"
              />
            </div>

            {currentResume && (
              <div className="p-4 bg-base-200 rounded-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <img
                      src={currentResume}
                      alt="Current resume"
                      className="w-20 h-20 object-cover rounded-lg border border-base-300"
                    />
                    <div>
                      <p className="font-medium text-base-content">Current Resume</p>
                      <p className="text-sm text-base-content/60">Uploaded previously</p>
                    </div>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    color="error"
                    size="sm"
                    onClick={handleRemoveResume}
                  >
                    Remove
                  </Button>
                </div>
              </div>
            )}

            <div className="text-sm text-base-content/60">
              <p>Your resume image will be sent with job applications. For best results, use a clear, readable image of your CV (single page recommended).</p>
            </div>
          </div>
        </div>
      </div>

      <div className="card card-primary">
        <div className="card-body">
          <h2 className="text-xl font-heading font-semibold mb-4">Account</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="stat">
              <div className="stat-value text-primary">{user?.plan?.toUpperCase() || "FREE"}</div>
              <div className="stat-desc">Current Plan</div>
            </div>
            <div className="stat">
              <div className="stat-value text-base-content">{user?.planExpiresAt ? new Date(user.planExpiresAt).toLocaleDateString() : "N/A"}</div>
              <div className="stat-desc">Plan Expires</div>
            </div>
            <div className="stat">
              <div className="stat-value text-base-content">{user?.role}</div>
              <div className="stat-desc">Role</div>
            </div>
          </div>
          <div className="mt-4">
            <Button variant="outline" onClick={() => window.location.href = "/seeker/billing"}>
              Manage Subscription
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}