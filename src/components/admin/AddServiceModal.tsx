"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Upload, CheckCircle2, Loader2, Sparkles } from "lucide-react";
import { useAdmin, QuickServiceItem } from "@/context/AdminContext";

interface AddServiceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AddServiceModal({ isOpen, onClose }: AddServiceModalProps) {
  const { uploadImage, addServiceBox } = useAdmin();
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [href, setHref] = useState("/services");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selected = e.target.files[0];
      setFile(selected);
      setPreview(URL.createObjectURL(selected));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !desc.trim()) {
      setError("Please fill out both Title and Description");
      return;
    }
    if (!file && !preview) {
      setError("Please select an image for this service box");
      return;
    }

    setLoading(true);
    setError("");

    try {
      let imageUrl = preview;
      if (file) {
        imageUrl = await uploadImage(file);
      }

      const newService: QuickServiceItem = {
        title: title.trim(),
        desc: desc.trim(),
        href: href.trim() || "/services",
        image: imageUrl,
        iconName: "Sparkles",
      };

      await addServiceBox(newService);
      setTitle("");
      setDesc("");
      setFile(null);
      setPreview("");
      onClose();
    } catch (err: any) {
      setError(err.message || "Failed to create new service box");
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
            Add Quick Service Box
          </h3>
          <p className="text-xs text-slate-500 mb-4">
            Add a new service category card to the "Our Quick Services" section.
          </p>

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Service Title *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Pilgrimage Charters"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Short Description *
              </label>
              <textarea
                required
                rows={2}
                placeholder="e.g. Dedicated tours for temples & spiritual journeys."
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Target Link
              </label>
              <input
                type="text"
                placeholder="/services or /fleet or /packages"
                value={href}
                onChange={(e) => setHref(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-primary"
              />
            </div>

            {/* Image Upload */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Service Box Image *
              </label>
              <div
                onClick={() => fileInputRef.current?.click()}
                className="w-full h-32 rounded-xl border-2 border-dashed border-slate-200 hover:border-primary/50 bg-slate-50 hover:bg-slate-100/50 flex flex-col items-center justify-center cursor-pointer overflow-hidden transition-all group"
              >
                {preview ? (
                  <img
                    src={preview}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-center p-3">
                    <Upload className="h-5 w-5 text-slate-400 mx-auto mb-1" />
                    <span className="text-xs font-semibold text-slate-600 block">
                      Choose Photo to Upload
                    </span>
                    <span className="text-[10px] text-slate-400">
                      Saves to Supabase Storage
                    </span>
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
            </div>

            {error && (
              <p className="text-xs text-red-600 font-medium">{error}</p>
            )}

            <div className="flex items-center gap-2 justify-end pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="bg-primary hover:bg-primary/95 text-white px-5 py-2 rounded-xl text-xs font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Adding...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Add Service Box
                  </>
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

