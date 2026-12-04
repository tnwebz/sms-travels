"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Upload, CheckCircle2, Loader2, Car } from "lucide-react";
import { useAdmin } from "@/context/AdminContext";

interface AddVehicleModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultCategory?: string;
}

export default function AddVehicleModal({
  isOpen,
  onClose,
  defaultCategory,
}: AddVehicleModalProps) {
  const { fleetCategories, uploadImage, addVehicle } = useAdmin();

  const selectableCategories = fleetCategories.filter((c) => c.value !== "All");

  const [category, setCategory] = useState<string>(
    defaultCategory && defaultCategory !== "All"
      ? defaultCategory
      : selectableCategories[0]?.value || "Luxury & Large Buses"
  );
  const [name, setName] = useState("");
  const [seats, setSeats] = useState("54 Seats");
  const [startingPrice, setStartingPrice] = useState(0);
  const [priceUnit, setPriceUnit] = useState("km (Quote on Request)");
  const [ac, setAc] = useState(true);
  const [driverIncluded, setDriverIncluded] = useState(true);
  const [luggage, setLuggage] = useState("Full Under-Bay Luggage");
  const [overview, setOverview] = useState("");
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
      setError("Please provide vehicle name");
      return;
    }
    if (!file && !preview) {
      setError("Please upload a vehicle photo");
      return;
    }

    setLoading(true);
    setError("");

    try {
      let imageUrl = preview;
      if (file) {
        imageUrl = await uploadImage(file);
      }

      const id = `VEH-${Date.now().toString().slice(-6)}`;
      const newVehicle = {
        id,
        name: name.trim(),
        category,
        capacity: parseInt(seats.replace(/[^0-9]/g, "")) || 4,
        capacityLabel: seats.trim(),
        acOptions: ac ? ["AC"] : ["Non-AC"],
        acType: ac ? "AC" : "Non-AC",
        ratePerKm: { AC: startingPrice || 0 },
        dayRent: null,
        pricingNotes: ["Tolls, parking, and interstate permits extra as applicable."],
        amenities: [
          ac ? "Air Conditioning" : "Pushback Seating",
          "Audio System",
          "Clean Sanitized Cabins",
        ],
        suitableFor: ["Family Trips", "Outstation Tours", "Corporate"],
        image: imageUrl,
        imageIsPlaceholder: false,
        gallery: [imageUrl],
        featured: true,
        specialLuxury: false,
        overview:
          overview.trim() ||
          `Premium ${name} equipped for comfortable outstation and local travel with professional driver.`,
        seats: seats.trim(),
        ac,
        luggage: luggage.trim(),
        driverIncluded,
        startingPrice: startingPrice || 0,
        priceUnit: priceUnit.trim(),
        features: ["Clean Interiors", "Verified Driver", "GPS Tracking"],
        idealFor: ["Family", "Corporate", "Tour Groups"],
        localRentalRate: "Available on Request",
        outstationRentalRate: `₹${startingPrice || 0} / ${priceUnit}`,
      };

      await addVehicle(newVehicle);
      setName("");
      setOverview("");
      setFile(null);
      setPreview("");
      onClose();
    } catch (err: any) {
      setError(err.message || "Failed to add vehicle");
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
                Add New Vehicle
              </h3>
              <p className="text-xs text-slate-500">
                Add a new vehicle with photo and details to your fleet.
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
            {/* Category selection */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Category *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-primary bg-white"
              >
                {selectableCategories.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label} ({c.value})
                  </option>
                ))}
              </select>
            </div>

            {/* Vehicle Name */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Vehicle Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. BharatBenz 45-Seater Executive Coach"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-primary"
              />
            </div>

            {/* Capacity & Price Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Capacity / Seats *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 54 Seats or 12 Seats"
                  value={seats}
                  onChange={(e) => setSeats(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Starting Rate (₹)
                </label>
                <input
                  type="number"
                  min="0"
                  placeholder="0"
                  value={startingPrice}
                  onChange={(e) => setStartingPrice(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-primary"
                />
              </div>
            </div>

            {/* Price Unit & Luggage */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Rate Unit
                </label>
                <input
                  type="text"
                  placeholder="km (Quote on Request)"
                  value={priceUnit}
                  onChange={(e) => setPriceUnit(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Luggage Details
                </label>
                <input
                  type="text"
                  placeholder="e.g. Full Under-Floor Luggage"
                  value={luggage}
                  onChange={(e) => setLuggage(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-primary"
                />
              </div>
            </div>

            {/* Features Checkboxes */}
            <div className="flex items-center gap-6 pt-1">
              <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700">
                <input
                  type="checkbox"
                  checked={ac}
                  onChange={(e) => setAc(e.target.checked)}
                  className="rounded text-primary focus:ring-primary w-4 h-4"
                />
                AC Vehicle
              </label>

              <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700">
                <input
                  type="checkbox"
                  checked={driverIncluded}
                  onChange={(e) => setDriverIncluded(e.target.checked)}
                  className="rounded text-primary focus:ring-primary w-4 h-4"
                />
                With Experienced Driver
              </label>
            </div>

            {/* Overview */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Overview & Description
              </label>
              <textarea
                rows={2}
                placeholder="Comfortable high-deck seating with panoramic windows..."
                value={overview}
                onChange={(e) => setOverview(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-primary"
              />
            </div>

            {/* Photo Upload */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Vehicle Photo *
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
                      Upload Vehicle Photo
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
                    Adding Vehicle...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Save Vehicle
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

