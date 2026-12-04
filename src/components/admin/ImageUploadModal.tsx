"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Upload, CheckCircle2, Image as ImageIcon, Loader2 } from "lucide-react";
import { useAdmin } from "@/context/AdminContext";

interface ImageUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  currentImage?: string;
  onSave: (imageUrl: string) => Promise<void>;
}

export default function ImageUploadModal({
  isOpen,
  onClose,
  title,
  currentImage,
  onSave,
}: ImageUploadModalProps) {
  const { uploadImage } = useAdmin();
  const [preview, setPreview] = useState<string>(currentImage || "");
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selected = e.target.files[0];
      setFile(selected);
      setPreview(URL.createObjectURL(selected));
      setError("");
    }
  };

  const handleUploadAndSave = async () => {
    if (!file && !preview) {
      setError("Please select or upload an image");
      return;
    }

    setLoading(true);
    setError("");

    try {
      let finalUrl = preview;
      if (file) {
        finalUrl = await uploadImage(file);
      }
      await onSave(finalUrl);
      onClose();
    } catch (err: any) {
      setError(err.message || "Failed to upload image to Supabase");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden p-6 text-left"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>

          <h3 className="font-display text-lg font-bold text-slate-900 mb-1">
            {title}
          </h3>
          <p className="text-xs text-slate-500 mb-4">
            Upload a high-resolution photo. It will be stored in your Supabase storage bucket.
          </p>

          {/* Preview Container */}
          <div
            onClick={() => fileInputRef.current?.click()}
            className="relative w-full h-48 rounded-xl border-2 border-dashed border-slate-200 hover:border-primary/50 bg-slate-50 hover:bg-slate-100/50 flex flex-col items-center justify-center cursor-pointer overflow-hidden transition-all group mb-4"
          >
            {preview ? (
              <>
                <img
                  src={preview}
                  alt="Preview"
                  className="w-full h-full object-cover group-hover:opacity-90 transition-opacity"
                />
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-xs font-semibold gap-1.5 transition-opacity">
                  <Upload className="h-4 w-4" />
                  Click to replace photo
                </div>
              </>
            ) : (
              <div className="text-center p-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-2">
                  <Upload className="h-5 w-5" />
                </div>
                <p className="text-xs font-semibold text-slate-700">Click to upload photo</p>
                <p className="text-[10px] text-slate-400 mt-1">PNG, JPG, WEBP up to 10MB</p>
              </div>
            )}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
            />
          </div>

          {/* Direct URL alternative */}
          <div className="mb-4">
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
              Or paste direct Image URL:
            </label>
            <input
              type="text"
              placeholder="https://..."
              value={preview}
              onChange={(e) => {
                setPreview(e.target.value);
                setFile(null);
              }}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-primary"
            />
          </div>

          {error && (
            <p className="text-xs text-red-600 mb-3 font-medium">{error}</p>
          )}

          <div className="flex items-center gap-2 justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={loading}
              onClick={handleUploadAndSave}
              className="bg-primary hover:bg-primary/95 text-white px-5 py-2 rounded-xl text-xs font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  Uploading...
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Save Image
                </>
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

