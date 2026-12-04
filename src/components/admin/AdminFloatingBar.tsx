"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Database, LogOut, Sparkles, PlusCircle } from "lucide-react";
import { useAdmin } from "@/context/AdminContext";

export default function AdminFloatingBar() {
  const { isAdmin, logoutAdmin, openLeadsDrawer, leads } = useAdmin();

  if (!isAdmin) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 50, opacity: 0 }}
        className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[80] w-[92%] max-w-2xl"
      >
        <div className="bg-slate-900/95 backdrop-blur-md text-white rounded-2xl shadow-2xl border border-slate-700/60 p-2 sm:p-2.5 px-4 flex items-center justify-between gap-3">
          {/* Admin badge */}
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <div className="flex flex-col text-left">
              <span className="text-xs font-bold tracking-tight text-white flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                Admin Mode Active
              </span>
              <span className="text-[10px] text-slate-400 hidden sm:inline">
                Live in-place editing enabled
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Datas / Phone Leads Button */}
            <button
              onClick={openLeadsDrawer}
              className="bg-secondary hover:bg-secondary/90 text-white text-xs font-bold px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
            >
              <Database className="h-3.5 w-3.5" />
              <span>Datas (Phone Leads)</span>
              <span className="bg-white/20 text-white text-[10px] px-1.5 py-0.2 rounded-full font-mono">
                {leads.length}
              </span>
            </button>

            {/* Exit Admin */}
            <button
              onClick={logoutAdmin}
              className="bg-slate-800 hover:bg-red-500/80 text-slate-300 hover:text-white text-xs font-semibold px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-xl flex items-center gap-1 transition-all cursor-pointer"
              title="Exit Admin Mode"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Exit</span>
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

