"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Lock, X, ArrowRight, AlertCircle, Sparkles } from "lucide-react";
import { useAdmin } from "@/context/AdminContext";

export default function AdminPasswordModal() {
  const { isPasswordModalOpen, closePasswordModal, loginAdmin } = useAdmin();
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  if (!isPasswordModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = loginAdmin(password);
    if (!success) {
      setError(true);
    } else {
      setPassword("");
      setError(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="relative w-full max-w-sm bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden text-left p-6"
        >
          {/* Close button */}
          <button
            onClick={closePasswordModal}
            className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
            <Lock className="h-6 w-6" />
          </div>

          <h3 className="font-display text-xl font-bold text-slate-900 mb-1">
            Admin Access
          </h3>
          <p className="text-xs text-slate-500 mb-5">
            Enter the admin password to unlock live in-place website editing and customer leads.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <input
                type="password"
                autoFocus
                placeholder="Enter password (e.g. 111)"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError(false);
                }}
                className={`w-full px-4 py-2.5 rounded-xl border text-sm font-medium transition-all outline-none ${
                  error
                    ? "border-red-500 bg-red-50/50 text-red-900 focus:ring-2 focus:ring-red-400"
                    : "border-slate-200 bg-slate-50/50 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20"
                }`}
              />
              {error && (
                <div className="flex items-center gap-1.5 text-xs text-red-600 mt-2 font-medium">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  Incorrect password. Try again.
                </div>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-primary hover:bg-primary/95 text-white font-bold py-2.5 rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all cursor-pointer"
            >
              Unlock In-Place Admin
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

