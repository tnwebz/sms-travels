"use client";

import React, { useEffect } from "react";
import {
  X,
  Check,
  Tag,
  Users,
  ShieldCheck,
  MessageSquare,
  Sparkles,
  Info,
  Car,
  MapPin,
  Calendar,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { businessConfig } from "@/data/config";
import type { Vehicle } from "@/data/fleet";

interface VehicleDetailModalProps {
  vehicle: Vehicle | null;
  isOpen: boolean;
  onClose: () => void;
  onEnquire: (vehicle: Vehicle) => void;
}

export default function VehicleDetailModal({
  vehicle,
  isOpen,
  onClose,
  onEnquire,
}: VehicleDetailModalProps) {
  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !vehicle) return null;

  // Format pricing display
  const renderRateBadge = () => {
    if (vehicle.dayRent) {
      return (
        <div className="flex flex-col">
          <span className="text-2xl sm:text-3xl font-extrabold text-primary">
            ₹{vehicle.dayRent.toLocaleString()}
            <span className="text-xs sm:text-sm font-normal text-slate-500"> / day</span>
          </span>
          <span className="text-[11px] text-secondary font-semibold">
            Quoted empty-bus daily rental
          </span>
        </div>
      );
    }

    if (vehicle.ratePerKm) {
      if (vehicle.ratePerKm.AC && vehicle.ratePerKm.NonAC) {
        return (
          <div className="flex flex-col">
            <span className="text-2xl sm:text-3xl font-extrabold text-primary">
              ₹{vehicle.ratePerKm.NonAC} - ₹{vehicle.ratePerKm.AC}
              <span className="text-xs sm:text-sm font-normal text-slate-500"> / km</span>
            </span>
            <span className="text-[11px] text-slate-500">
              ₹{vehicle.ratePerKm.NonAC}/km Non-AC • ₹{vehicle.ratePerKm.AC}/km AC
            </span>
          </div>
        );
      }
      const singleRate = vehicle.ratePerKm.AC ?? vehicle.ratePerKm.NonAC;
      const label = vehicle.ratePerKm.AC ? "AC" : "Non-AC";
      return (
        <div className="flex flex-col">
          <span className="text-2xl sm:text-3xl font-extrabold text-primary">
            ₹{singleRate}
            <span className="text-xs sm:text-sm font-normal text-slate-500"> / km</span>
          </span>
          <span className="text-[11px] text-emerald-700 font-semibold">
            Confirmed {label} per-kilometer rate
          </span>
        </div>
      );
    }

    return (
      <div className="flex flex-col">
        <span className="text-xl sm:text-2xl font-bold text-primary">
          Contact for Quote
        </span>
        <span className="text-[11px] text-slate-500">
          Rates calculated based on specific travel itinerary
        </span>
      </div>
    );
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/65 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-6 flex flex-col max-h-[92vh]"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 bg-black/50 hover:bg-black/75 text-white p-2 rounded-full transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Modal Content Scroll Area */}
          <div className="overflow-y-auto flex-grow">
            {/* Vehicle Hero Image */}
            <div className="relative h-60 sm:h-72 w-full bg-slate-900 overflow-hidden">
              <img
                src={vehicle.image}
                alt={vehicle.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Badges on Image */}
              <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                <span className="bg-primary/90 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {vehicle.category}
                </span>
                {vehicle.specialLuxury && (
                  <span className="bg-amber-500 text-slate-950 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-md">
                    <Sparkles className="h-3.5 w-3.5" />
                    Special Luxury
                  </span>
                )}
              </div>

              {/* Title Overlay */}
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-xs font-mono text-amber-300 font-bold block mb-1">
                  ID: {vehicle.id}
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                  {vehicle.name}
                </h2>
                <div className="flex flex-wrap items-center gap-3 mt-1.5 text-xs text-slate-200">
                  <span className="flex items-center gap-1 bg-white/15 px-2.5 py-0.5 rounded-full">
                    <Users className="h-3.5 w-3.5 text-amber-300" />
                    {vehicle.capacityLabel}
                  </span>
                  <span className="flex items-center gap-1 bg-white/15 px-2.5 py-0.5 rounded-full">
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    {vehicle.acType === "Both" ? "AC / Non-AC" : vehicle.acType}
                  </span>
                  <span className="bg-white/15 px-2.5 py-0.5 rounded-full">
                    Chauffeur Driven
                  </span>
                </div>
              </div>
            </div>

            {/* Placeholder Notice */}
            {vehicle.imageIsPlaceholder && (
              <div className="bg-amber-50 border-b border-amber-200 px-6 py-2 text-[11px] text-amber-800 flex items-center gap-2">
                <Info className="h-3.5 w-3.5 shrink-0 text-amber-600" />
                <span>
                  Temporary reference photograph. Represents vehicle type and category in our SMS Tours and Travels rental fleet.
                </span>
              </div>
            )}

            {/* Main Specs & Pricing Container */}
            <div className="p-6 sm:p-8 flex flex-col gap-6">
              {/* Pricing Box */}
              <div className="bg-surface-container-low rounded-2xl p-5 border border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1">
                    Rental Tariff
                  </span>
                  {renderRateBadge()}
                </div>
                <button
                  onClick={() => {
                    onClose();
                    onEnquire(vehicle);
                  }}
                  className="bg-[#00c655] hover:bg-[#00b54d] text-white font-bold py-3 px-6 rounded-full text-xs sm:text-sm flex items-center gap-2 shadow-md hover:scale-[1.02] transition-all cursor-pointer w-full sm:w-auto justify-center"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>Enquire on WhatsApp</span>
                </button>
              </div>

              {/* Pricing Terms / Notes */}
              {vehicle.pricingNotes && vehicle.pricingNotes.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Tag className="h-3.5 w-3.5 text-primary" />
                    Pricing Terms & Stated Rates
                  </h4>
                  <ul className="bg-slate-50 rounded-xl p-3.5 border border-slate-200 text-xs text-slate-700 flex flex-col gap-1.5">
                    {vehicle.pricingNotes.map((note, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Overview */}
              <div>
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
                  Vehicle Description
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {vehicle.overview}
                </p>
              </div>

              {/* Amenities */}
              <div>
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-secondary" />
                  Confirmed Amenities & Features
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {vehicle.amenities.map((amenity, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 bg-slate-50 border border-slate-200/80 rounded-xl px-3 py-2 text-xs text-slate-800"
                    >
                      <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                      <span className="font-medium">{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Suitable Journeys */}
              <div>
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-primary" />
                  Best Suited For
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {vehicle.suitableFor.map((journey, idx) => (
                    <span
                      key={idx}
                      className="bg-primary/5 text-primary border border-primary/15 text-xs font-semibold px-3 py-1 rounded-full"
                    >
                      {journey}
                    </span>
                  ))}
                </div>
              </div>

              {/* Disclaimer Note */}
              <div className="border-t border-slate-200 pt-4 text-[11px] text-slate-500 leading-relaxed italic">
                Final rental quotation, availability, applicable minimum distance, driver charges, tolls, parking, permits, and taxes will be confirmed during enquiry by SMS Tours and Travels, Pallikaranai, Chennai.
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

