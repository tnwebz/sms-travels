"use client";

import React, { useState } from "react";
import { ArrowRight, MessageSquare, Sparkles, CheckCircle2, Search } from "lucide-react";
import { businessConfig } from "@/data/config";

interface ContactGlassSectionProps {
  className?: string;
}

export default function ContactGlassSection({ className = "" }: ContactGlassSectionProps) {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [service, setService] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !mobile.trim()) return;

    // Construct formatted WhatsApp message
    let text = `Hello ${businessConfig.name}!\n\n`;
    text += `*Name:* ${name.trim()}\n`;
    text += `*Mobile Number:* ${mobile.trim()}\n`;
    if (service) {
      text += `*Selected Service:* ${service}\n`;
    }
    if (message.trim()) {
      text += `*Message / Notes:* ${message.trim()}\n`;
    }
    text += `\nPlease share package details, vehicle availability, and pricing. Thank you!`;

    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/${businessConfig.phoneRaw}?text=${encodedText}`;

    // Mark submitted and redirect
    setSubmitted(true);
    setTimeout(() => {
      window.open(whatsappUrl, "_blank");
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

      <div className="relative max-w-xl mx-auto z-10">
        {/* Glassmorphic Container matching Image 4 */}
        <div className="glass-card-light backdrop-blur-2xl bg-white/80 border border-white/90 shadow-[0_20px_50px_rgba(15,23,42,0.08)] rounded-3xl p-6 sm:p-10 transition-all duration-300">
          {/* Header */}
          <div className="text-center mb-8">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-2.5">
              Get in touch
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed font-sans">
              Questions, feedback, or partnership inquiries — we read everything.
            </p>
          </div>

          {submitted ? (
            <div className="text-center py-8 flex flex-col items-center justify-center gap-3">
              <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
                <CheckCircle2 className="h-8 w-8 stroke-[2.5]" />
              </div>
              <h3 className="font-display font-bold text-xl text-slate-900">
                Opening WhatsApp...
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 max-w-xs">
                Your enquiry details have been pre-filled. We'll reply right away!
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-3 text-xs font-semibold text-secondary hover:underline cursor-pointer"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* Name Field */}
              <div className="flex flex-col gap-1.5 text-left">
                <label
                  htmlFor="contact-name"
                  className="text-xs sm:text-sm font-semibold text-slate-900"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ada Lovelace"
                  className="w-full bg-white/90 border border-slate-200/90 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all shadow-xs"
                />
              </div>

              {/* Mobile Number Field */}
              <div className="flex flex-col gap-1.5 text-left">
                <label
                  htmlFor="contact-mobile"
                  className="text-xs sm:text-sm font-semibold text-slate-900"
                >
                  Mobile Number
                </label>
                <input
                  id="contact-mobile"
                  type="tel"
                  required
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full bg-white/90 border border-slate-200/90 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all shadow-xs"
                />
              </div>

              {/* Service Selection Dropdown */}
              <div className="flex flex-col gap-1.5 text-left">
                <label
                  htmlFor="contact-service"
                  className="text-xs sm:text-sm font-semibold text-slate-900 flex items-center justify-between"
                >
                  <span>Select Service</span>
                  <span className="text-[11px] text-slate-400 font-normal">
                    Optional
                  </span>
                </label>
                <select
                  id="contact-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full bg-white/90 border border-slate-200/90 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all shadow-xs cursor-pointer"
                >
                  <option value="">Select a service / requirement...</option>
                  <option value="Tour Packages (Ooty, Kodai, Munnar, etc.)">
                    Tour Packages (Ooty, Kodai, Munnar, etc.)
                  </option>
                  <option value="Car & SUV Rental with Driver">
                    Car & SUV Rental with Driver (Dzire, Etios, Innova)
                  </option>
                  <option value="Tempo Traveller (12 / 14 Seater)">
                    Tempo Traveller (12 / 14 Seater)
                  </option>
                  <option value="Luxury Bus & Coach Rental">
                    Luxury Bus & Coach Rental
                  </option>
                  <option value="Airport Pickup & Drop (Chennai MAA)">
                    Airport Pickup & Drop (Chennai MAA)
                  </option>
                  <option value="Custom Family Vacation Plan">
                    Custom Family Vacation Plan
                  </option>
                  <option value="Honeymoon Special Package">
                    Honeymoon Special Package
                  </option>
                  <option value="Temple & Pilgrimage Tour">
                    Temple & Pilgrimage Tour (Rameswaram, Madurai)
                  </option>
                  <option value="Wedding Guest Shuttle Service">
                    Wedding Guest Shuttle Service
                  </option>
                  <option value="Corporate Outing / Transport">
                    Corporate Outing / Transport
                  </option>
                </select>
              </div>

              {/* Message Field */}
              <div className="flex flex-col gap-1.5 text-left">
                <label
                  htmlFor="contact-message"
                  className="text-xs sm:text-sm font-semibold text-slate-900 flex items-center justify-between"
                >
                  <span>Message</span>
                  <span className="text-[11px] text-slate-400 font-normal">
                    Optional
                  </span>
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we help? Tell us travel dates, number of people..."
                  className="w-full bg-white/90 border border-slate-200/90 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all shadow-xs resize-none"
                />
              </div>

              {/* Submit Button matching Image 1: Vibrant Orange GET A QUOTE */}
              <button
                type="submit"
                className="mt-2 w-full bg-[#ff5b00] hover:bg-[#e04f00] active:scale-[0.99] text-white font-bold py-3.5 px-6 rounded-full flex items-center justify-center gap-2 text-sm uppercase tracking-wider shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer"
              >
                <Search className="h-4 w-4 stroke-[2.5]" />
                <span>GET A QUOTE</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

