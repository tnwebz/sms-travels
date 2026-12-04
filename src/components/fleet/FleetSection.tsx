"use client";

import React, { useState, useMemo } from "react";
import {
  Filter,
  SlidersHorizontal,
  RotateCcw,
  Search,
  Sparkles,
  Users,
  Check,
  X,
  Compass,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { fleet as defaultFleet, Vehicle, getFleetCategoryCounts } from "@/data/fleet";
import { businessConfig } from "@/data/config";
import VehicleCard from "@/components/fleet/VehicleCard";
import VehicleDetailModal from "@/components/fleet/VehicleDetailModal";
import WhatsAppEnquiryModal from "@/components/fleet/WhatsAppEnquiryModal";
import { useAdmin } from "@/context/AdminContext";

interface FleetSectionProps {
  initialCategory?: string;
  showFiltersDrawerDefault?: boolean;
}

export default function FleetSection({
  initialCategory = "All",
  showFiltersDrawerDefault = false,
}: FleetSectionProps) {
  const { vehicles: dynamicVehicles } = useAdmin();
  const fleet = dynamicVehicles || defaultFleet;
  // Main Category tab
  const [activeTab, setActiveTab] = useState<string>(initialCategory);

  // Search keyword
  const [searchQuery, setSearchQuery] = useState("");

  // Advanced filters state
  const [showFilters, setShowFilters] = useState(showFiltersDrawerDefault);
  const [capacityFilter, setCapacityFilter] = useState<string>("All");
  const [acFilter, setAcFilter] = useState<string>("All");
  const [amenityFilter, setAmenityFilter] = useState<string>("All");
  const [maxPerKmPrice, setMaxPerKmPrice] = useState<number | "All">("All");

  // Modal states
  const [detailModalVehicle, setDetailModalVehicle] = useState<Vehicle | null>(null);
  const [enquiryModalVehicle, setEnquiryModalVehicle] = useState<Vehicle | null>(null);

  // Category counts
  const counts = useMemo(() => getFleetCategoryCounts(), []);

  const categoryTabs = [
    { id: "All", label: "All Vehicles", count: counts.all },
    { id: "Luxury & Large Buses", label: "Luxury Buses", count: counts.luxuryBuses },
    { id: "Mini & Mid-Size Coaches", label: "Mini Coaches", count: counts.miniCoaches },
    { id: "Tempo Travellers", label: "Tempo Travellers", count: counts.tempoTravellers },
    { id: "Premium Cars & SUVs", label: "Premium Cars", count: counts.premiumCars },
    { id: "Special Luxury", label: "Special Luxury", count: counts.specialLuxury },
  ];

  // Capacity options
  const capacityOptions = [
    { label: "All Capacities", value: "All" },
    { label: "Up to 15 Seats", value: "up-to-15" },
    { label: "16 – 20 Seats", value: "16-20" },
    { label: "21 – 30 Seats", value: "21-30" },
    { label: "31 – 40 Seats", value: "31-40" },
    { label: "41 – 55 Seats", value: "41-55" },
  ];

  // AC options
  const acOptions = [
    { label: "All Types", value: "All" },
    { label: "AC Available", value: "AC" },
    { label: "Non-AC Available", value: "Non-AC" },
    { label: "Both Options Supported", value: "Both" },
  ];

  // Amenity options
  const amenityOptions = [
    { label: "Any Amenity", value: "All" },
    { label: "Pushback Seats", value: "pushback" },
    { label: "DJ / Music System", value: "dj" },
    { label: "Premium Lighting / Lasers", value: "lighting" },
    { label: "Luxury Facilities / TV / Air Suspension", value: "luxury" },
  ];

  // Reset filters
  const resetFilters = () => {
    setActiveTab("All");
    setSearchQuery("");
    setCapacityFilter("All");
    setAcFilter("All");
    setAmenityFilter("All");
    setMaxPerKmPrice("All");
  };

  const hasActiveFilters =
    activeTab !== "All" ||
    searchQuery.trim() !== "" ||
    capacityFilter !== "All" ||
    acFilter !== "All" ||
    amenityFilter !== "All" ||
    maxPerKmPrice !== "All";

  // Filter logic
  const filteredFleet = useMemo(() => {
    return fleet.filter((vehicle) => {
      // 1. Tab category filter
      if (activeTab === "Special Luxury") {
        if (!vehicle.specialLuxury) return false;
      } else if (activeTab !== "All") {
        if (vehicle.category !== activeTab) return false;
      }

      // 2. Search query filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = vehicle.name.toLowerCase().includes(q);
        const matchId = vehicle.id.toLowerCase().includes(q);
        const matchCategory = vehicle.category.toLowerCase().includes(q);
        const matchAmenities = (vehicle.amenities || []).some((a: string) => a.toLowerCase().includes(q));
        const matchOverview = vehicle.overview.toLowerCase().includes(q);
        if (!matchName && !matchId && !matchCategory && !matchAmenities && !matchOverview) {
          return false;
        }
      }

      // 3. Capacity filter
      if (capacityFilter !== "All") {
        if (vehicle.capacity === null) {
          // Cars/SUVs or unspecified van
          if (capacityFilter !== "up-to-15") return false;
        } else {
          const cap = vehicle.capacity;
          if (capacityFilter === "up-to-15" && cap > 15) return false;
          if (capacityFilter === "16-20" && (cap < 16 || cap > 20)) return false;
          if (capacityFilter === "21-30" && (cap < 21 || cap > 30)) return false;
          if (capacityFilter === "31-40" && (cap < 31 || cap > 40)) return false;
          if (capacityFilter === "41-55" && (cap < 41 || cap > 55)) return false;
        }
      }

      // 4. AC filter
      if (acFilter !== "All") {
        if (acFilter === "AC" && !vehicle.acOptions.includes("AC")) return false;
        if (acFilter === "Non-AC" && !vehicle.acOptions.includes("Non-AC")) return false;
        if (acFilter === "Both" && vehicle.acType !== "Both") return false;
      }

      // 5. Amenity filter
      if (amenityFilter !== "All") {
        const text = (vehicle.amenities.join(" ") + " " + vehicle.name).toLowerCase();
        if (amenityFilter === "pushback" && !text.includes("pushback") && !text.includes("reclin")) {
          return false;
        }
        if (amenityFilter === "dj" && !text.includes("dj") && !text.includes("music") && !text.includes("sound") && !text.includes("audio")) {
          return false;
        }
        if (amenityFilter === "lighting" && !text.includes("light") && !text.includes("laser") && !text.includes("led")) {
          return false;
        }
        if (amenityFilter === "luxury" && !vehicle.specialLuxury && !text.includes("luxury") && !text.includes("atmos")) {
          return false;
        }
      }

      // 6. Max per-km price filter (do not filter out daily rentals or unpriced unless a limit is set)
      if (maxPerKmPrice !== "All") {
        if (!vehicle.ratePerKm) return false;
        const lowestRate = vehicle.ratePerKm.NonAC ?? vehicle.ratePerKm.AC;
        if (lowestRate === undefined || lowestRate > maxPerKmPrice) return false;
      }

      return true;
    });
  }, [activeTab, searchQuery, capacityFilter, acFilter, amenityFilter, maxPerKmPrice]);

  return (
    <section id="fleet-showcase" className="py-12 sm:py-20 px-4 sm:px-6 md:px-margin-desktop max-w-7xl mx-auto">
      {/* Main Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
        <span className="text-xs font-bold text-secondary uppercase tracking-widest block mb-2">
          SMS TOURS AND TRAVELS • PALLIKARANAI, CHENNAI
        </span>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-primary tracking-tight mb-4">
          Find the Perfect Ride for Every Journey
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
          From luxury coaches to comfortable Tempo Travellers and premium cars, explore travel options for every group size and destination.
        </p>
      </div>

      {/* Primary Category Selector Tabs */}
      <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-3 mb-6 no-scrollbar">
        {categoryTabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold shrink-0 transition-all duration-200 cursor-pointer flex items-center gap-2 shadow-xs ${
                isActive
                  ? "bg-primary text-white shadow-md scale-105"
                  : "bg-white hover:bg-slate-100 text-slate-700 border border-slate-200"
              }`}
            >
              {tab.id === "Special Luxury" && <Sparkles className="h-3.5 w-3.5 text-amber-400" />}
              <span>{tab.label}</span>
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono ${
                  isActive ? "bg-white/20 text-white" : "bg-slate-100 text-slate-500"
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Search & Filter Toolbar */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-sm mb-8 flex flex-col md:flex-row gap-4 items-center justify-between">
        {/* Search Bar */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, ID (e.g. BUS-017), feature..."
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3.5 py-2 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Filter Toggle & Results Count */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
          <span className="text-xs text-slate-500 font-medium">
            Showing <strong className="text-slate-900">{filteredFleet.length}</strong> of {fleet.length} vehicles
          </span>

          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 border transition-all cursor-pointer ${
              showFilters
                ? "bg-primary text-white border-primary"
                : "bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200"
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>{showFilters ? "Hide Filters" : "Advanced Filters"}</span>
          </button>

          {hasActiveFilters && (
            <button
              onClick={resetFilters}
              title="Reset all filters"
              className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Advanced Filter Drawer / Accordion */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden mb-8"
          >
            <div className="bg-slate-50 rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-inner grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-xs">
              {/* Capacity Filter */}
              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase mb-2">
                  Seating Capacity
                </label>
                <select
                  value={capacityFilter}
                  onChange={(e) => setCapacityFilter(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  {capacityOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Air Conditioning Filter */}
              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase mb-2">
                  Air Conditioning
                </label>
                <select
                  value={acFilter}
                  onChange={(e) => setAcFilter(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  {acOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Amenities Filter */}
              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase mb-2">
                  Amenities & Facilities
                </label>
                <select
                  value={amenityFilter}
                  onChange={(e) => setAmenityFilter(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  {amenityOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Per-Km Price Filter */}
              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase mb-2">
                  Max Confirmed Rate (₹/km)
                </label>
                <select
                  value={maxPerKmPrice}
                  onChange={(e) =>
                    setMaxPerKmPrice(e.target.value === "All" ? "All" : Number(e.target.value))
                  }
                  className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="All">All Rates (No Per-Km Cap)</option>
                  <option value="20">Up to ₹20 / km (Cars)</option>
                  <option value="25">Up to ₹25 / km (Vans & Mid-Size)</option>
                  <option value="30">Up to ₹30 / km (Tempo & Coaches)</option>
                  <option value="35">Up to ₹35 / km (All Confirmed Rates)</option>
                </select>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Vehicle Grid: Responsive (1-col/2-col mobile, 2-col tablet, 3-col desktop) */}
      {filteredFleet.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFleet.map((vehicle) => (
            <VehicleCard
              key={vehicle.id}
              vehicle={vehicle}
              onViewDetails={(v) => setDetailModalVehicle(v)}
              onGetQuote={(v) => setEnquiryModalVehicle(v)}
            />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm max-w-lg mx-auto">
          <Compass className="h-12 w-12 text-slate-400 mx-auto mb-3" />
          <h3 className="font-display font-bold text-lg text-slate-900 mb-1">
            No matching vehicles found
          </h3>
          <p className="text-xs text-slate-500 mb-5 leading-relaxed">
            We operate 39 vehicles in our network. Try clearing or relaxing your filters to view more options.
          </p>
          <button
            onClick={resetFilters}
            className="bg-primary text-white font-bold py-2.5 px-6 rounded-full text-xs shadow transition-colors cursor-pointer"
          >
            Reset All Filters
          </button>
        </div>
      )}

      {/* General Disclaimer Banner */}
      <div className="mt-12 bg-slate-50 rounded-2xl p-5 border border-slate-200 text-xs text-slate-600 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span className="font-bold text-slate-900 block mb-0.5">
            Transparent Pricing Policy
          </span>
          <span>
            Final rental quotation, availability, applicable minimum distance, driver charges, tolls, parking, permits, and taxes will be confirmed during enquiry.
          </span>
        </div>
        <a
          href={businessConfig.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#00c655] hover:bg-[#00b54d] text-white font-bold py-2.5 px-6 rounded-full text-xs shrink-0 shadow-xs transition-colors flex items-center gap-1.5"
        >
          <span>Chat with Dispatch Desk</span>
        </a>
      </div>

      {/* Modals */}
      <VehicleDetailModal
        vehicle={detailModalVehicle}
        isOpen={!!detailModalVehicle}
        onClose={() => setDetailModalVehicle(null)}
        onEnquire={(v) => setEnquiryModalVehicle(v)}
      />

      <WhatsAppEnquiryModal
        vehicle={enquiryModalVehicle}
        isOpen={!!enquiryModalVehicle}
        onClose={() => setEnquiryModalVehicle(null)}
      />
    </section>
  );
}
