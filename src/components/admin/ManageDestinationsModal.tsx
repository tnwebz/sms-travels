"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Trash2, Upload, Plus, Camera, MapPin } from "lucide-react";
import { useAdmin } from "@/context/AdminContext";
import ImageUploadModal from "./ImageUploadModal";

interface ManageDestinationsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenAdd: () => void;
}

export default function ManageDestinationsModal({
  isOpen,
  onClose,
  onOpenAdd,
}: ManageDestinationsModalProps) {
  const { destinations, deleteDestination, updateDestinationImage } = useAdmin();
  const [selectedDestForImage, setSelectedDestForImage] = useState<any | null>(null);

  if (!isOpen) return null;

  return (
    <>
      <AnimatePresence>
        <div className="fixed inset-0 z-[140] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative w-full max-w-2xl max-h-[85vh] bg-white rounded-2xl shadow-2xl border border-slate-100 flex flex-col overflow-hidden text-left"
          >
            {/* Header */}
            <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Manage Destination Photos
                </h3>
                <p className="text-xs text-slate-500">
                  Change photos or delete destination cards directly.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    onClose();
                    onOpenAdd();
                  }}
                  className="bg-primary hover:bg-primary/95 text-white text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Photo
                </button>
                <button
                  onClick={onClose}
                  className="p-1.5 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-200/60 transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto p-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {destinations.map((dest) => (
                <div
                  key={dest.id}
                  className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="relative h-32 w-full bg-slate-100 overflow-hidden group">
                    <img
                      src={dest.image}
                      alt={dest.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                      <button
                        onClick={() => setSelectedDestForImage(dest)}
                        className="bg-white text-slate-900 px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1 shadow-sm hover:bg-primary hover:text-white transition-colors cursor-pointer"
                      >
                        <Camera className="h-3 w-3" />
                        Change
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(`Delete ${dest.name}?`)) {
                            deleteDestination(dest.id);
                          }
                        }}
                        className="bg-red-500 text-white px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1 shadow-sm hover:bg-red-600 transition-colors cursor-pointer"
                      >
                        <Trash2 className="h-3 w-3" />
                        Delete
                      </button>
                    </div>
                  </div>

                  <div className="p-3 flex items-center justify-between">
                    <div>
                      <h4 className="font-display font-bold text-sm text-slate-900 line-clamp-1">
                        {dest.name}
                      </h4>
                      <p className="text-[11px] text-slate-500 line-clamp-1">
                        {dest.tagline || dest.duration}
                      </p>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => setSelectedDestForImage(dest)}
                        className="p-1.5 text-slate-500 hover:text-primary hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                        title="Change Photo"
                      >
                        <Camera className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(`Delete ${dest.name}?`)) {
                            deleteDestination(dest.id);
                          }
                        }}
                        className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                        title="Delete Destination"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </AnimatePresence>

      {/* Nested Change Image Modal */}
      {selectedDestForImage && (
        <ImageUploadModal
          isOpen={true}
          onClose={() => setSelectedDestForImage(null)}
          title={`Change Photo for ${selectedDestForImage.name}`}
          currentImage={selectedDestForImage.image}
          onSave={async (url) => {
            await updateDestinationImage(selectedDestForImage.id, url);
            setSelectedDestForImage(null);
          }}
        />
      )}
    </>
  );
}

