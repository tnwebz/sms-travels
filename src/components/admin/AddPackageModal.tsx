"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Upload, CheckCircle2, Loader2, Sparkles, MapPin } from "lucide-react";
import { useAdmin } from "@/context/AdminContext";

interface AddPackageModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AddPackageModal({ isOpen, onClose }: AddPackageModalProps) {
  const { uploadImage, addPackage, destinations } = useAdmin();

  const [name, setName] = useState("");
  const [destinationId, setDestinationId] = useState(destinations[0]?.id || "ooty");
  const [duration, setDuration] = useState("3 Days / 2 Nights");
  const [startingPrice, setStartingPrice] = useState(8999);
  const [rating, setRating] = useState(4.8);
  const [summary, setSummary] = useState("");
  const [inclusionsText, setInclusionsText] = useState(
    "AC Vehicle for all transfers & sightseeing from Chennai\n2 Nights accommodation in a highly rated resort\nDaily breakfast\nAll toll taxes, parking fees, and driver allowances"
  );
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
      setError("Please provide package title");
      return;
    }
    if (!file && !preview) {
      setError("Please upload a package photo");
      return;
    }

    setLoading(true);
    setError("");

    try {
      let imageUrl = preview;
      if (file) {
        imageUrl = await uploadImage(file);
      }

      const id = `${name.toLowerCase().replace(/[^a-z0-9]/g, "-")}-${Date.now().toString().slice(-4)}`;
      const inclusions = inclusionsText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean);

      const newPkg = {
        id,
        name: name.trim(),
        destinationId,
        duration: duration.trim(),
        startingPrice: Number(startingPrice) || 9999,
        rating: Number(rating) || 4.8,
        reviewsCount: 1,
        inclusions: inclusions.length > 0 ? inclusions : ["AC Private Vehicle", "Resort Stay", "Driver Bata Included"],
        exclusions: ["Lunch and dinner meals", "Personal shopping & entry fees"],
        summary:
          summary.trim() ||
          `Experience breathtaking sightseeing and peaceful relaxation with our curated ${name.trim()} tour package.`,
        itinerary: [
          {
            dayNumber: 1,
            title: "Departure & Arrival Sightseeing",
            description: "Doorstep pickup in Chennai and comfortable road journey with scenic halt stops.",
            activities: ["Scenic drive", "Hotel check-in", "Evening leisure"],
          },
        ],
        hotelOptions: {
          budget: "Comfortable Standard Hotel",
          standard: "3-Star Deluxe Resort",
          premium: "5-Star Luxury Villa",
        },
        vehicleOptions: ["Sedan (Etios / Dzire)", "Innova Crysta", "Tempo Traveller"],
        gallery: [imageUrl],
        faqs: [
          {
            question: "Can this package be customized?",
            answer: "Yes, our travel specialists can adjust the itinerary and vehicle to match your exact dates.",
          },
        ],
      };

      await addPackage(newPkg);
      setName("");
      setSummary("");
      setFile(null);
      setPreview("");
      onClose();
    } catch (err: any) {
      setError(err.message || "Failed to add package");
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
          className="relative w-full max-w-lg max-h-[90vh] bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden flex flex-col text-left"
        >
          {/* Header */}
          <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900">
                Add Tour Package
              </h3>
              <p className="text-xs text-slate-500">
                Create a new package with all itinerary details and pricing.
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-200/60 transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-5 space-y-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Package Title *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Munnar Misty Escape"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-primary"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Destination
                </label>
                <select
                  value={destinationId}
                  onChange={(e) => setDestinationId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-primary bg-white"
                >
                  {destinations.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Duration *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 3 Days / 2 Nights"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-primary"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Starting Price (₹) *
                </label>
                <input
                  type="number"
                  required
                  min="0"
                  placeholder="9999"
                  value={startingPrice}
                  onChange={(e) => setStartingPrice(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Rating (out of 5)
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="1"
                  max="5"
                  value={rating}
                  onChange={(e) => setRating(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-primary"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Summary / Overview
              </label>
              <textarea
                rows={2}
                placeholder="Comfortable private transport with scenic mountain sightseeing..."
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Highlights & Inclusions (One per line)
              </label>
              <textarea
                rows={3}
                value={inclusionsText}
                onChange={(e) => setInclusionsText(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 font-mono focus:outline-none focus:border-primary"
              />
            </div>

            {/* Photo Upload */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Tour Package Photo *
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
                      Upload Package Photo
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

            <div className="flex items-center gap-2 justify-end pt-3 border-t border-slate-100">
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
                    Adding Package...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Save Package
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

