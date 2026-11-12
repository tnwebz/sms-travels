"use client";

import React, { useState } from "react";
import { X, Send, MessageSquare, Calendar, MapPin, Users, Check, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { businessConfig } from "@/data/config";
import type { Vehicle } from "@/data/fleet";

interface WhatsAppEnquiryModalProps {
  vehicle: Vehicle | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function WhatsAppEnquiryModal({
  vehicle,
  isOpen,
  onClose,
}: WhatsAppEnquiryModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pickup, setPickup] = useState("Pallikaranai, Chennai");
  const [destination, setDestination] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [passengers, setPassengers] = useState(
    vehicle?.capacity ? String(vehicle.capacity) : "10"
  );
  const [acPreference, setAcPreference] = useState<string>(
    vehicle?.acType === "Non-AC" ? "Non-AC" : "AC"
  );
  const [tripType, setTripType] = useState("Outstation Tour");
  const [notes, setNotes] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const vehicleName = vehicle?.name || "Rental Vehicle";
    const vehicleId = vehicle?.id || "CUSTOM";
    const capacityStr = vehicle?.capacityLabel || (vehicle?.capacity ? `${vehicle.capacity} Seats` : `${passengers} Pax`);

    let msg = `Hello ${businessConfig.name},\n`;
    msg += `I would like to enquire about vehicle rental.\n\n`;
    msg += `Vehicle: ${vehicleName}\n`;
    msg += `Vehicle ID: ${vehicleId}\n`;
    msg += `Capacity: ${capacityStr}\n`;
    msg += `AC Preference: ${acPreference}\n`;
    msg += `Pickup Location: ${pickup || "Chennai"}\n`;
    msg += `Destination: ${destination || "Tamil Nadu / Outstation"}\n`;
    msg += `Travel Date: ${travelDate || "To be confirmed"}\n`;
    if (returnDate) {
      msg += `Return Date: ${returnDate}\n`;
    }
    msg += `Number of Passengers: ${passengers || capacityStr}\n`;
    msg += `Trip Type: ${tripType}\n`;
    if (name) {
      msg += `Customer Name: ${name}\n`;
    }
    if (phone) {
      msg += `Contact Phone: ${phone}\n`;
    }
    if (notes) {
      msg += `Additional Requirements: ${notes}\n`;
    }
    msg += `\nPlease share the availability and quotation.`;

    const encoded = encodeURIComponent(msg);
    const url = `https://wa.me/${businessConfig.phoneRaw}?text=${encoded}`;
    window.open(url, "_blank");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-8"
        >
          {/* Header */}
          <div className="bg-slate-900 text-white p-6 relative">
            <button
              onClick={onClose}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors"
              aria-label="Close modal"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="inline-flex items-center gap-1.5 bg-[#00c655]/20 text-[#00c655] px-3 py-1 rounded-full text-xs font-bold mb-2">
              <MessageSquare className="h-3.5 w-3.5" />
              Direct WhatsApp Enquiry
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight">
              {vehicle ? vehicle.name : "Vehicle Rental Quote"}
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              {vehicle?.id ? `ID: ${vehicle.id} • ${vehicle.capacityLabel} • ${businessConfig.name}` : businessConfig.name}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4 text-xs sm:text-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Ramesh Kumar"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                  Pickup Location
                </label>
                <input
                  type="text"
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  placeholder="e.g. Pallikaranai, Chennai"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                  Destination *
                </label>
                <input
                  type="text"
                  required
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="e.g. Ooty, Sabarimala, Madurai"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                  Travel Date *
                </label>
                <input
                  type="date"
                  required
                  value={travelDate}
                  onChange={(e) => setTravelDate(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                  Return Date (Optional)
                </label>
                <input
                  type="date"
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                  Passengers
                </label>
                <input
                  type="text"
                  value={passengers}
                  onChange={(e) => setPassengers(e.target.value)}
                  placeholder="Pax count"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                  AC Option
                </label>
                <select
                  value={acPreference}
                  onChange={(e) => setAcPreference(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="AC">AC</option>
                  <option value="Non-AC">Non-AC</option>
                  <option value="Any / Best Rate">Any</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                  Trip Type
                </label>
                <select
                  value={tripType}
                  onChange={(e) => setTripType(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2 py-2.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="Outstation Tour">Outstation</option>
                  <option value="Family Holiday">Family</option>
                  <option value="Wedding Transport">Wedding</option>
                  <option value="Sabarimala Pilgrimage">Sabarimala</option>
                  <option value="Temple Tour">Temple</option>
                  <option value="Corporate Event">Corporate</option>
                  <option value="College Trip">College</option>
                  <option value="Airport Transfer">Airport</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                Additional Requirements / Notes
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Specific pickup time, halting spots, multi-point pickups, etc."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full bg-[#00c655] hover:bg-[#00b54d] text-white font-bold py-3.5 px-6 rounded-full flex items-center justify-center gap-2 text-sm shadow-md transition-all active:scale-[0.99] cursor-pointer"
              >
                <Send className="h-4 w-4" />
                <span>Send via WhatsApp (+91 7092101640)</span>
              </button>
              <p className="text-[10px] text-slate-400 text-center mt-2">
                Submitting opens WhatsApp with your pre-filled details. Booking will be confirmed directly by SMS Tours and Travels.
              </p>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

