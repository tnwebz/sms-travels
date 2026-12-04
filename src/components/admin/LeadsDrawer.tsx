"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Phone,
  MessageSquare,
  Trash2,
  RefreshCw,
  Search,
  Download,
  Calendar,
  Users,
  ShieldAlert,
} from "lucide-react";
import { useAdmin } from "@/context/AdminContext";

export default function LeadsDrawer() {
  const { isLeadsDrawerOpen, closeLeadsDrawer, leads, refreshLeads, deleteLead } = useAdmin();
  const [searchTerm, setSearchTerm] = useState("");
  const [isRefreshing, setIsRefreshing] = useState(false);

  if (!isLeadsDrawerOpen) return null;

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await refreshLeads();
    setTimeout(() => setIsRefreshing(false), 500);
  };

  const filteredLeads = leads.filter((l) =>
    l.phone.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (l.name && l.name.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const exportCSV = () => {
    if (leads.length === 0) return;
    const header = "ID,Phone Number,Name,Source,Date Captured\n";
    const rows = leads
      .map(
        (l) =>
          `"${l.id}","${l.phone}","${l.name || ""}","${l.source || ""}","${l.created_at}"`
      )
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `sms_customer_leads_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[120] flex justify-end bg-black/50 backdrop-blur-xs">
        {/* Backdrop click to close */}
        <div className="absolute inset-0" onClick={closeLeadsDrawer} />

        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "spring", damping: 28, stiffness: 300 }}
          className="relative w-full max-w-lg h-full bg-white shadow-2xl flex flex-col z-10 border-l border-slate-200"
        >
          {/* Drawer Header */}
          <div className="p-5 border-b border-slate-100 bg-slate-50/70 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-slate-900 leading-tight">
                  Datas (Customer Leads)
                </h3>
                <p className="text-xs text-slate-500">
                  {leads.length} customer phone {leads.length === 1 ? "number" : "numbers"} captured
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-200/60 rounded-xl transition-all cursor-pointer"
                title="Refresh leads from database"
              >
                <RefreshCw className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`} />
              </button>
              {leads.length > 0 && (
                <button
                  onClick={exportCSV}
                  className="p-2 text-slate-500 hover:text-secondary hover:bg-secondary/10 rounded-xl transition-all cursor-pointer"
                  title="Export to CSV"
                >
                  <Download className="h-4 w-4" />
                </button>
              )}
              <button
                onClick={closeLeadsDrawer}
                className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 rounded-xl transition-all cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Search bar */}
          <div className="p-4 border-b border-slate-100 bg-white">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search phone number..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-primary focus:bg-white transition-all"
              />
            </div>
          </div>

          {/* Leads List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {filteredLeads.length === 0 ? (
              <div className="h-64 flex flex-col items-center justify-center text-center p-6 text-slate-400">
                <Users className="h-10 w-10 mb-2 stroke-1 opacity-50" />
                <p className="text-sm font-semibold text-slate-700">No customer leads found</p>
                <p className="text-xs text-slate-500 mt-1 max-w-xs">
                  When visitors submit their phone number on entering the website, they will appear here instantly.
                </p>
              </div>
            ) : (
              filteredLeads.map((lead) => {
                const cleanNumber = lead.phone.replace(/[^0-9]/g, "");
                const waLink = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(
                  "Hello! Thank you for connecting with SMS Tours and Travels. How can we help plan your journey?"
                )}`;
                const callLink = `tel:${lead.phone.replace(/\s+/g, "")}`;
                const formattedDate = lead.created_at
                  ? new Date(lead.created_at).toLocaleString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })
                  : "Recently";

                return (
                  <div
                    key={lead.id}
                    className="p-3.5 bg-white rounded-xl border border-slate-200/90 hover:border-slate-300 shadow-xs transition-all flex flex-col gap-2.5"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-sm text-slate-900">
                            {lead.phone}
                          </span>
                          {lead.name && (
                            <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-full">
                              {lead.name}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-1.5 text-[11px] text-slate-500 mt-1">
                          <Calendar className="h-3 w-3" />
                          <span>{formattedDate}</span>
                          {lead.source && (
                            <>
                              <span>•</span>
                              <span className="text-slate-400">{lead.source}</span>
                            </>
                          )}
                        </div>
                      </div>

                      <button
                        onClick={() => deleteLead(lead.id)}
                        className="text-slate-400 hover:text-red-500 p-1.5 rounded-lg hover:bg-red-50 transition-colors cursor-pointer"
                        title="Delete lead"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    {/* Quick Action buttons */}
                    <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-100">
                      <a
                        href={callLink}
                        className="flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 text-xs font-bold transition-colors"
                      >
                        <Phone className="h-3 w-3" />
                        Call Now
                      </a>
                      <a
                        href={waLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg bg-green-500 hover:bg-green-600 text-white text-xs font-bold transition-colors"
                      >
                        <MessageSquare className="h-3 w-3" />
                        WhatsApp
                      </a>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

