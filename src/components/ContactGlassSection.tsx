"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Check,
  MessageSquare,
  Calendar,
  Users,
  Search,
  Car,
  User,
} from "lucide-react";
import { businessConfig } from "@/data/config";
import { useAdmin } from "@/context/AdminContext";

interface ContactGlassSectionProps {
  className?: string;
}

export default function ContactGlassSection({ className = "" }: ContactGlassSectionProps) {
  const { destinations } = useAdmin();
  const [success, setSuccess] = useState(false);

  // Form states matching /contact page
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [from, setFrom] = useState("Chennai");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [travellers, setTravellers] = useState("2");
  const [preference, setPreference] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);
    let text = `Hello ${businessConfig.name}!\n\n`;
    text += `*New Quote Request:*\n`;
    text += `*Name:* ${name}\n`;
    text += `*Phone:* ${phone}\n`;
    text += `*From:* ${from} -> *To:* ${to}\n`;
    text += `*Travel Date:* ${date}\n`;
    text += `*Travellers:* ${travellers}\n`;
    if (preference) text += `*Vehicle / Package Preference:* ${preference}\n`;
    if (message) text += `*Notes:* ${message}\n`;
    const encoded = encodeURIComponent(text);
    setTimeout(() => {
      window.open(`https://wa.me/${businessConfig.phoneRaw}?text=${encoded}`, "_blank");
    }, 300);
  };

  return (
    <section
      id="contact-section"
      className={`relative py-16 sm:py-24 px-4 sm:px-6 md:px-margin-desktop overflow-hidden bg-gradient-to-b from-transparent via-surface-container-low/50 to-surface-container-low ${className}`}
    >
      {/* Ambient background glows */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/[0.04] rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -top-10 right-10 w-80 h-80 bg-secondary/[0.05] rounded-full blur-2xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-start">
        {/* Left Column: Office Coordinates & Contact Cards */}
        <div className="lg:col-span-5 flex flex-col gap-6 sm:gap-8 text-left">
          <div className="flex flex-col gap-2.5 sm:gap-3">
            <span className="text-xs font-bold text-secondary uppercase tracking-wider block">
              Office Coordinates
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-primary">
              Get in Touch
            </h2>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              We respond to all email enquiries within 2 hours. For instant vehicle booking confirmations or custom packages, calling or messaging on WhatsApp is recommended.
            </p>
          </div>

          {/* Quick Contact Cards */}
          <div className="flex flex-col gap-3.5 sm:gap-5">
            <div className="glass-card-light rounded-2xl p-4 sm:p-5 flex items-start gap-3.5 sm:gap-4 border-l-4 border-l-secondary border-y border-r border-white/60 hover-lift shadow-lg">
              <div className="bg-secondary/10 p-3 rounded-full text-secondary shrink-0 flex items-center justify-center">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-base text-primary mb-1">
                  Chennai Office
                </h3>
                <p className="text-xs text-on-surface-variant leading-relaxed font-semibold">
                  {businessConfig.address}
                </p>
              </div>
            </div>

            <div className="glass-card-light rounded-2xl p-5 flex items-start gap-4 border-l-4 border-l-secondary border-y border-r border-white/60 hover-lift shadow-lg">
              <div className="bg-secondary/10 p-3 rounded-full text-secondary shrink-0 flex items-center justify-center">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-base text-primary mb-1">
                  Phone Call Helpline
                </h3>
                <a
                  href={`tel:${businessConfig.phoneRaw}`}
                  className="text-sm text-on-surface-variant hover:text-primary font-bold block mb-1"
                >
                  {businessConfig.phone} (Mobile)
                </a>
                <p className="text-[10px] text-on-surface-variant/70 font-medium">
                  Charges might apply. General operational calls.
                </p>
              </div>
            </div>

            <div className="glass-card-light rounded-2xl p-5 flex items-start gap-4 border-l-4 border-l-secondary border-y border-r border-white/60 hover-lift shadow-lg">
              <div className="bg-secondary/10 p-3 rounded-full text-secondary shrink-0 flex items-center justify-center">
                <MessageSquare className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-base text-primary mb-1">
                  WhatsApp Chat Desk
                </h3>
                <a
                  href={businessConfig.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-emerald-600 hover:underline font-bold block mb-1"
                >
                  {businessConfig.whatsapp} (Chat Now)
                </a>
                <p className="text-[10px] text-on-surface-variant/70 font-medium">
                  Recommended for immediate pricing quotes.
                </p>
              </div>
            </div>

            <div className="glass-card-light rounded-2xl p-5 flex items-start gap-4 border-l-4 border-l-secondary border-y border-r border-white/60 hover-lift shadow-lg">
              <div className="bg-secondary/10 p-3 rounded-full text-secondary shrink-0 flex items-center justify-center">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-base text-primary mb-1">
                  Email Queries
                </h3>
                <a
                  href={`mailto:${businessConfig.email}`}
                  className="text-sm text-on-surface-variant hover:text-primary font-bold block"
                >
                  {businessConfig.email}
                </a>
              </div>
            </div>

            <div className="glass-card-light rounded-2xl p-5 flex items-start gap-4 border-l-4 border-l-secondary border-y border-r border-white/60 hover-lift shadow-lg">
              <div className="bg-secondary/10 p-3 rounded-full text-secondary shrink-0 flex items-center justify-center">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-base text-primary mb-1">
                  Working Hours
                </h3>
                <p className="text-xs text-on-surface-variant leading-relaxed font-semibold">
                  {businessConfig.hours}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Direct WhatsApp Quote Form */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 md:p-10 shadow-xl border border-slate-100 relative z-10 text-left">
          <AnimatePresence mode="wait">
            {!success ? (
              <motion.form
                key="contact-form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col gap-4 text-xs sm:text-sm"
              >
                <div className="border-b border-surface-container/60 pb-3 mb-1">
                  <span className="text-[10px] font-bold text-secondary uppercase tracking-wider block mb-1">
                    Direct WhatsApp Quote
                  </span>
                  <h3 className="font-display font-bold text-2xl text-primary">
                    Get in Touch
                  </h3>
                  <p className="text-xs text-on-surface-variant mt-1">
                    Select your travel details below for instant tariff calculations and vehicle reservation.
                  </p>
                </div>

                {/* Row 1: FROM & DESTINATION */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wide flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-primary" />
                      FROM
                    </label>
                    <input
                      type="text"
                      value={from}
                      onChange={(e) => setFrom(e.target.value)}
                      className="bg-white border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/15 text-slate-900 font-semibold text-xs sm:text-sm transition-all duration-200 shadow-2xs"
                      placeholder="e.g. Chennai"
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wide flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-primary" />
                      DESTINATION
                    </label>
                    <select
                      value={to}
                      onChange={(e) => setTo(e.target.value)}
                      className="bg-white border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/15 text-slate-900 font-semibold text-xs sm:text-sm transition-all duration-200 shadow-2xs cursor-pointer"
                      required
                    >
                      <option value="" disabled>
                        Select Destination
                      </option>
                      {destinations.map((d) => (
                        <option key={d.id} value={d.name}>
                          {d.name}
                        </option>
                      ))}
                      <option value="Sabarimala">Sabarimala Pilgrimage</option>
                      <option value="Other / Custom Route">Other / Custom Route</option>
                    </select>
                  </div>
                </div>

                {/* Row 2: TRAVEL DATE & TRAVELLERS */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wide flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-primary" />
                      TRAVEL DATE
                    </label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="bg-white border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/15 text-slate-900 font-semibold text-xs sm:text-sm transition-all duration-200 shadow-2xs cursor-pointer"
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wide flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-primary" />
                      TRAVELLERS
                    </label>
                    <select
                      value={travellers}
                      onChange={(e) => setTravellers(e.target.value)}
                      className="bg-white border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/15 text-slate-900 font-semibold text-xs sm:text-sm transition-all duration-200 shadow-2xs cursor-pointer"
                    >
                      <option value="1">1 Person</option>
                      <option value="2">2 People</option>
                      <option value="3-5">3 - 5 People</option>
                      <option value="6-9">6 - 9 People</option>
                      <option value="10-15">10 - 15 People (Tempo)</option>
                      <option value="16-25">16 - 25 People (Mini Coach)</option>
                      <option value="40-54">40 - 54 People (Large Coach)</option>
                    </select>
                  </div>
                </div>

                {/* Row 3: FULL NAME & PHONE NUMBER */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wide flex items-center gap-1.5">
                      <User className="h-3.5 w-3.5 text-primary" />
                      FULL NAME
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="bg-white border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/15 text-slate-900 font-semibold text-xs sm:text-sm transition-all duration-200 shadow-2xs"
                      placeholder="e.g. Anand Sharma"
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wide flex items-center gap-1.5">
                      <Phone className="h-3.5 w-3.5 text-primary" />
                      PHONE / WHATSAPP NUMBER
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="bg-white border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/15 text-slate-900 font-semibold text-xs sm:text-sm transition-all duration-200 shadow-2xs"
                      placeholder="10-digit Mobile number"
                      required
                    />
                  </div>
                </div>

                {/* Row 4: VEHICLE / SERVICE PREFERENCE */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wide flex items-center gap-1.5">
                    <Car className="h-3.5 w-3.5 text-primary" />
                    VEHICLE PREFERENCE (OPTIONAL)
                  </label>
                  <select
                    value={preference}
                    onChange={(e) => setPreference(e.target.value)}
                    className="bg-white border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/15 text-slate-900 font-semibold text-xs sm:text-sm transition-all duration-200 shadow-2xs cursor-pointer"
                  >
                    <option value="">Any Suitable Vehicle</option>
                    <optgroup label="Popular Vehicle Models">
                      <option value="Toyota Innova Crysta (AC)">Toyota Innova Crysta (₹20/km)</option>
                      <option value="Toyota Innova (AC)">Toyota Innova (₹18/km)</option>
                      <option value="Kia Carnival Luxury">Kia Carnival (Quote on request)</option>
                      <option value="13+1 Tempo Traveller (AC)">13+1 Tempo Traveller (₹27/km)</option>
                      <option value="14+1 Tempo Traveller (AC)">14+1 Tempo Traveller (₹23/km)</option>
                      <option value="17+1 Tempo Traveller (AC)">17+1 Tempo Traveller (₹23/km)</option>
                      <option value="20-Seat Eicher Mini Coach">20-Seat Eicher Coach (₹25–₹29/km)</option>
                      <option value="54-Seat Luxury Pushback Bus">54-Seat Luxury Pushback Coach</option>
                      <option value="54-Seat DJ Sound Bus">54-Seat Tour Bus with DJ & Sound</option>
                      <option value="55-Seat BharatBenz AC Coach">55-Seat BharatBenz Coach (₹16,000/day)</option>
                    </optgroup>
                  </select>
                </div>

                {/* Row 5: MESSAGE / NOTES */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wide">
                    ADDITIONAL NOTES (OPTIONAL)
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="bg-white border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/15 text-slate-900 font-semibold text-xs sm:text-sm transition-all duration-200 shadow-2xs resize-none"
                    placeholder="Specific pickup time, multi-day itinerary, or special requests..."
                  />
                </div>

                {/* Orange GET A QUOTE button */}
                <button
                  type="submit"
                  className="w-full bg-[#ff5b00] hover:bg-[#e04f00] active:scale-[0.99] text-white font-bold py-3.5 px-8 rounded-full shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 text-sm uppercase tracking-wider cursor-pointer mt-2"
                >
                  <Search className="h-4 w-4 stroke-[2.5]" />
                  <span>GET A QUOTE</span>
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="success-screen"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8 flex flex-col items-center justify-center gap-3 text-primary"
              >
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mb-2">
                  <Check className="h-8 w-8 stroke-[3]" />
                </div>
                <h3 className="font-display font-bold text-2xl">
                  Opening WhatsApp...
                </h3>
                <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed max-w-sm">
                  Thank you! Your quote request details have been transferred to WhatsApp. Send the pre-filled message to chat directly with our dispatch team.
                </p>
                <button
                  type="button"
                  onClick={() => setSuccess(false)}
                  className="mt-3 text-xs font-semibold text-secondary hover:underline cursor-pointer"
                >
                  Submit another enquiry
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
