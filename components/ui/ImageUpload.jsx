"use client";

import { useState, useCallback, useRef } from "react";
import { cn } from "@/lib/utils";
import { useToast } from "./ToastProvider";
import { isValidDataUri, getFileSizeFromBase64, compressImage } from "@/lib/utils";

const MAX_SIZE = 2 * 1024 * 1024;
const ALLOWED_TYPES = ["image/png", "image/jpeg", "image/jpg", "image/webp"];

export function ImageUpload({ value, onChange, label = "Upload Image", accept = "image/*", maxSize = MAX_SIZE }) {
  const [preview, setPreview] = useState(value);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef(null);
  const { toast } = useToast();

  const handleFile = useCallback((file) => {
    if (!ALLOWED_TYPES.includes(file.type)) {
      toast({ message: "Invalid file type. Please upload PNG, JPG, or WebP.", type: "error" });
      return;
    }
    if (file.size > maxSize) {
      toast({ message: `File too large. Maximum size is ${maxSize / (1024*1024)}MB.`, type: "error" });
      return;
    }

    compressImage(file).then(dataUrl => {
      setPreview(dataUrl);
      onChange(dataUrl);
    }).catch(() => {
      toast({ message: "Failed to process image.", type: "error" });
    });
  }, [onChange, toast, maxSize]);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setDragging(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    setDragging(false);
  }, []);

  const handleInputChange = useCallback((e) => {
    const file = e.target.files[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const removeImage = useCallback(() => {
    setPreview(null);
    onChange(null);
  }, [onChange]);

  const openFileDialog = () => inputRef.current?.click();

  return (
    <div className="w-full">
      <label className="label">{label}</label>
      <div
        className={cn(
          "relative border-2 border-dashed rounded-xl p-6 transition-colors cursor-pointer",
          dragging ? "border-primary bg-primary/5" : "border-border hover:border-primary/50",
          !preview && "min-h-[150px]"
        )}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={openFileDialog}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          onChange={handleInputChange}
          className="sr-only"
          id="image-upload"
        />
        {preview ? (
          <div className="relative">
            <img src={preview} alt="Preview" className="max-w-full max-h-64 mx-auto rounded-lg shadow-lg" />
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); removeImage(); }}
              className="absolute top-2 right-2 btn btn-circle btn-error btn-sm shadow-lg"
              aria-label="Remove image"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3 text-center text-base-content/60">
            <svg className="w-12 h-12 mx-auto text-base-content/30" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
            <div>
              <p className="font-medium">Drag & drop an image here, or click to browse</p>
              <p className="text-sm">PNG, JPG, WebP up to 2MB</p>
            </div>
          </div>
        )}
      </div>
      {value && <p className="text-xs text-base-content/50 mt-1">Current image will be replaced on upload</p>}
    </div>
  );
}