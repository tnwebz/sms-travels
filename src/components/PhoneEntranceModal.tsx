"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Sparkles, X, CheckCircle2, ShieldCheck, ArrowRight } from "lucide-react";
import { businessConfig } from "@/data/config";

export default function PhoneEntranceModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    // Check if user already provided phone number
    const alreadyProvided = localStorage.getItem("sms_lead_captured");
    if (!alreadyProvided) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 1400);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPhone = phone.replace(/[^0-9]/g, "");

    if (cleanPhone.length < 10) {
      setError("Please enter a valid 10-digit phone number");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const fullPhone = cleanPhone.startsWith("91") && cleanPhone.length > 10 ? `+${cleanPhone}` : `+91 ${cleanPhone.slice(-10)}`;
      
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone: fullPhone,
          name: name.trim() || undefined,
          source: "Welcome Entrance Modal",
        }),
      });

      localStorage.setItem("sms_lead_captured", fullPhone);
      setSubmitted(true);

      setTimeout(() => {
        setIsOpen(false);
      }, 1800);
    } catch (err) {
      // Still allow them in gracefully
      localStorage.setItem("sms_lead_captured", cleanPhone);
      setSubmitted(true);
      setTimeout(() => setIsOpen(false), 1500);
    } finally {
      setLoading(false);
    }
  };

  const handleSkip = () => {
    sessionStorage.setItem("sms_entrance_skipped", "true");
    setIsOpen(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden text-left"
          >
            {/* Close button */}
            <button
              onClick={handleSkip}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100 transition-colors z-10 cursor-pointer"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Header Banner */}
            <div className="relative bg-gradient-to-br from-slate-900 to-slate-800 text-white p-6 pb-7 text-center overflow-hidden">
              <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-secondary/20 rounded-full blur-2xl"></div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-secondary text-xs font-bold uppercase tracking-wider mb-2.5 backdrop-blur-xs">
                <Sparkles className="h-3.5 w-3.5" />
                Exclusive Trip Quotes
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white">
                Welcome to SMS Tours
              </h3>
              <p className="text-xs text-slate-300 mt-1 max-w-xs mx-auto leading-relaxed">
                Connect with our Pallikaranai travel desk for instant tariff quotes & customized package discounts.
              </p>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="py-6 text-center space-y-3"
                >
                  <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h4 className="font-display font-bold text-lg text-slate-900">
                    Quote Access Activated!
                  </h4>
                  <p className="text-xs text-slate-500">
                    Enjoy exploring our complete 39-vehicle fleet and curated tour packages.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Phone Number <span className="text-secondary">*</span>
                    </label>
                    <div className="relative flex items-center rounded-xl border border-slate-300 bg-slate-50/50 focus-within:border-secondary focus-within:bg-white focus-within:ring-2 focus-within:ring-secondary/15 transition-all">
                      <div className="flex items-center gap-1 pl-3.5 pr-2.5 py-3 text-slate-600 border-r border-slate-200 select-none">
                        <Phone className="h-4 w-4 text-secondary shrink-0" />
                        <span className="text-xs font-bold text-slate-700">+91</span>
                      </div>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (error) setError("");
                        }}
                        placeholder="Enter 10-digit mobile number"
                        maxLength={12}
                        required
                        autoFocus
                        className="w-full px-3.5 py-3 text-sm text-slate-900 placeholder:text-slate-400 bg-transparent outline-none font-medium"
                      />
                    </div>
                    {error && (
                      <p className="text-xs text-red-600 font-semibold mt-1.5">{error}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Your Name <span className="text-slate-400 font-normal lowercase">(optional)</span>
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Ramesh Kumar"
                      className="w-full px-3.5 py-3 text-sm text-slate-900 placeholder:text-slate-400 rounded-xl border border-slate-300 bg-slate-50/50 focus:border-secondary focus:bg-white focus:ring-2 focus:ring-secondary/15 outline-none font-medium transition-all"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-secondary hover:bg-secondary/95 active:scale-98 text-white font-bold py-3.5 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 text-sm cursor-pointer disabled:opacity-60"
                  >
                    {loading ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      <>
                        Unlock Rates & Explore
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>

                  <div className="flex items-center justify-between pt-1">
                    <span className="flex items-center gap-1 text-[11px] text-slate-400">
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                      100% Privacy • Direct WhatsApp Tariff
                    </span>
                    <button
                      type="button"
                      onClick={handleSkip}
                      className="text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
                    >
                      Skip for now
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

