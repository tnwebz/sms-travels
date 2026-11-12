"use client";

import React from "react";
import Link from "next/link";
import { Check, Users, Sparkles, MessageSquare, ArrowRight, Tag } from "lucide-react";
import type { Vehicle } from "@/data/fleet";
import { businessConfig } from "@/data/config";

interface VehicleCardProps {
  vehicle: Vehicle;
  onViewDetails: (vehicle: Vehicle) => void;
  onGetQuote: (vehicle: Vehicle) => void;
}

export default function VehicleCard({
  vehicle,
  onViewDetails,
  onGetQuote,
}: VehicleCardProps) {
  // Format price badge string
  const renderPriceString = () => {
    if (vehicle.dayRent) {
      return (
        <div className="flex flex-col">
          <span className="text-[10px] uppercase font-bold text-slate-500">Rental Rate</span>
          <span className="text-sm sm:text-base font-extrabold text-primary">
            ₹{vehicle.dayRent.toLocaleString()} <span className="text-[10px] font-normal text-slate-500">/ day</span>
          </span>
          <span className="text-[9px] text-secondary font-semibold">
            Quoted Empty Bus
          </span>
        </div>
      );
    }

    if (vehicle.ratePerKm) {
      if (vehicle.ratePerKm.AC && vehicle.ratePerKm.NonAC) {
        return (
          <div className="flex flex-col">
            <span className="text-[10px] uppercase font-bold text-slate-500">Per-Km Rates</span>
            <span className="text-sm sm:text-base font-extrabold text-primary">
              From ₹{vehicle.ratePerKm.NonAC} <span className="text-[10px] font-normal text-slate-500">/ km</span>
            </span>
            <span className="text-[9px] text-slate-500">
              ₹{vehicle.ratePerKm.NonAC} (Non-AC) | ₹{vehicle.ratePerKm.AC} (AC)
            </span>
          </div>
        );
      }
      const singleRate = vehicle.ratePerKm.AC ?? vehicle.ratePerKm.NonAC;
      const label = vehicle.ratePerKm.AC ? "AC" : "Non-AC";
      return (
        <div className="flex flex-col">
          <span className="text-[10px] uppercase font-bold text-slate-500">Per-Km Rate</span>
          <span className="text-sm sm:text-base font-extrabold text-primary">
            ₹{singleRate} <span className="text-[10px] font-normal text-slate-500">/ km</span>
          </span>
          <span className="text-[9px] text-emerald-700 font-semibold">
            Confirmed {label} Rate
          </span>
        </div>
      );
    }

    return (
      <div className="flex flex-col">
        <span className="text-[10px] uppercase font-bold text-slate-500">Tariff</span>
        <span className="text-xs sm:text-sm font-bold text-primary">
          Price on Enquiry
        </span>
        <span className="text-[9px] text-slate-400">
          Customized to route
        </span>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-surface-container-highest/60 hover-lift shadow-md flex flex-col justify-between group transition-all duration-300">
      {/* Top Image & Floating Badges */}
      <div className="relative h-44 sm:h-48 w-full overflow-hidden bg-slate-900">
        <img
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          src={vehicle.image}
          alt={vehicle.name}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

        {/* Capacity / Category Badge */}
        <div className="absolute top-3 right-3 flex flex-col gap-1 items-end">
          <span className="bg-white/95 backdrop-blur-sm text-primary px-3 py-1 rounded-full text-xs font-bold shadow-xs flex items-center gap-1">
            <Users className="h-3 w-3 text-secondary" />
            {vehicle.capacityLabel}
          </span>
          {vehicle.specialLuxury && (
            <span className="bg-amber-500 text-slate-950 px-2 py-0.5 rounded-full text-[10px] font-bold shadow-xs flex items-center gap-0.5">
              <Sparkles className="h-2.5 w-2.5" />
              Special Luxury
            </span>
          )}
        </div>

        {/* AC Badge */}
        <div className="absolute bottom-3 left-3">
          <span className="bg-slate-950/80 backdrop-blur-sm text-white px-2.5 py-0.5 rounded-full text-[10px] font-semibold">
            {vehicle.acType === "Both" ? "AC / Non-AC" : vehicle.acType}
          </span>
        </div>

        {/* Vehicle ID indicator */}
        <div className="absolute top-3 left-3">
          <span className="bg-black/60 backdrop-blur-sm text-amber-300 font-mono text-[10px] font-bold px-2 py-0.5 rounded">
            {vehicle.id}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 flex-grow flex flex-col justify-between">
        <div>
          {/* Header */}
          <div className="flex items-start justify-between gap-2 mb-1.5">
            <h3 className="font-display font-bold text-base sm:text-lg text-slate-900 line-clamp-1 group-hover:text-primary transition-colors">
              {vehicle.name}
            </h3>
          </div>

          <span className="inline-block bg-primary/5 text-primary text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider mb-2.5">
            {vehicle.category}
          </span>

          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-3 font-sans">
            {vehicle.overview}
          </p>

          {/* 3 Important Amenities */}
          <div className="border-t border-slate-100 pt-2.5 mb-3 flex flex-col gap-1">
            {vehicle.amenities.slice(0, 3).map((amenity, idx) => (
              <div key={idx} className="flex items-center gap-1.5 text-[11px] text-slate-700">
                <Check className="h-3 w-3 text-emerald-600 shrink-0" />
                <span className="line-clamp-1">{amenity}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Price & Action Buttons */}
        <div>
          <div className="flex items-baseline justify-between border-t border-slate-100 pt-2.5 mb-3">
            {renderPriceString()}
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => onViewDetails(vehicle)}
              className="bg-slate-100 hover:bg-slate-200 text-slate-800 text-center py-2.5 px-2 rounded-full font-bold text-xs transition-all duration-200 cursor-pointer active:scale-95"
            >
              View Details
            </button>
            <button
              onClick={() => onGetQuote(vehicle)}
              className="bg-[#00c655] hover:bg-[#00b54d] text-white text-center py-2.5 px-2 rounded-full font-bold text-xs flex items-center justify-center gap-1 shadow-xs transition-all duration-200 cursor-pointer active:scale-95"
            >
              <MessageSquare className="h-3.5 w-3.5" />
              <span>Get Quote</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

