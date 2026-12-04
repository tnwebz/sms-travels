"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Upload, CheckCircle2, Loader2, MapPin } from "lucide-react";
import { useAdmin } from "@/context/AdminContext";

interface AddDestinationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AddDestinationModal({ isOpen, onClose }: AddDestinationModalProps) {
  const { uploadImage, addDestination } = useAdmin();
  const [name, setName] = useState("");
  const [tagline, setTagline] = useState("");
  const [duration, setDuration] = useState("3 Days / 2 Nights");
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
    if (!name.trim()) {
      setError("Please provide a destination name");
      return;
    }
    if (!file && !preview) {
      setError("Please upload a photo for the destination");
      return;
    }

    setLoading(true);
    setError("");

    try {
      let imageUrl = preview;
      if (file) {
        imageUrl = await uploadImage(file);
      }

      const id = name.toLowerCase().replace(/[^a-z0-9]/g, "-");
      const newDest = {
        id: `${id}-${Date.now().toString().slice(-4)}`,
        name: name.trim(),
        tagline: tagline.trim() || "Scenic Destination",
        duration: duration.trim() || "3 Days / 2 Nights",
        image: imageUrl,
        bestFor: ["Sightseeing", "Family Trips"],
        bestSeason: "All Year",
        startingPrice: 4999,
        overview: `${name} is a premier destination offering memorable experiences.`,
        attractions: [],
        recommendedDuration: duration.trim(),
        travelTips: [],
        faq: [],
      };

      await addDestination(newDest);
      setName("");
      setTagline("");
      setFile(null);
      setPreview("");
      onClose();
    } catch (err: any) {
      setError(err.message || "Failed to add destination");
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
            Add Destination Photo
          </h3>
          <p className="text-xs text-slate-500 mb-4">
            Upload a destination photo to display in the Popular Destinations gallery.
          </p>

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Destination Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Munnar"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Tagline / Subtitle
              </label>
              <input
                type="text"
                placeholder="e.g. Tea Gardens & Misty Peaks"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Duration
              </label>
              <input
                type="text"
                placeholder="e.g. 3 Days / 2 Nights"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-primary"
              />
            </div>

            {/* Photo upload */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Destination Photo *
              </label>
              <div
                onClick={() => fileInputRef.current?.click()}
                className="w-full h-36 rounded-xl border-2 border-dashed border-slate-200 hover:border-primary/50 bg-slate-50 hover:bg-slate-100/50 flex flex-col items-center justify-center cursor-pointer overflow-hidden transition-all group"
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
                      Upload Destination Photo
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
                    Add Destination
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

