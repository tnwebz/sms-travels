"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Destination } from "@/data/destinations";

interface Destination3DDesktopCarouselProps {
  destinations: Destination[];
  className?: string;
}

export function Destination3DDesktopCarousel({
  destinations: items,
  className,
}: Destination3DDesktopCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const total = items.length;

  const handleNext = useCallback(() => {
    if (!total) return;
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handlePrev = useCallback(() => {
    if (!total) return;
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleNext, handlePrev]);

  // Auto-play timer (pauses on hover)
  useEffect(() => {
    if (isPaused || total <= 1) return;
    const timer = setInterval(() => {
      handleNext();
    }, 4500);
    return () => clearInterval(timer);
  }, [handleNext, isPaused, total]);

  if (!items || items.length === 0) return null;

  return (
    <div
      className={cn(
        "relative w-full flex flex-col items-center justify-center select-none py-6 overflow-hidden",
        className
      )}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* 3D Perspective Stage */}
      <div className="relative w-full max-w-6xl h-[530px] flex items-center justify-center [perspective:1200px]">
        {items.map((d, index) => {
          const offset = index - currentIndex;
          let pos = (offset + total) % total;
          if (pos > Math.floor(total / 2)) {
            pos = pos - total;
          }

          const isCenter = pos === 0;
          const isLeft1 = pos === -1;
          const isLeft2 = pos === -2;
          const isRight1 = pos === 1;
          const isRight2 = pos === 2;

          // 3D positioning parameters matching the Cover Flow image
          let translateX = 0;
          let rotateY = 0;
          let scale = 0.7;
          let zIndex = 1;
          let opacity = 0;

          if (isCenter) {
            translateX = 0;
            rotateY = 0;
            scale = 1.03;
            zIndex = 30;
            opacity = 1;
          } else if (isLeft1) {
            translateX = -72;
            rotateY = 28;
            scale = 0.86;
            zIndex = 20;
            opacity = 0.88;
          } else if (isLeft2) {
            translateX = -135;
            rotateY = 38;
            scale = 0.72;
            zIndex = 10;
            opacity = 0.5;
          } else if (isRight1) {
            translateX = 72;
            rotateY = -28;
            scale = 0.86;
            zIndex = 20;
            opacity = 0.88;
          } else if (isRight2) {
            translateX = 135;
            rotateY = -38;
            scale = 0.72;
            zIndex = 10;
            opacity = 0.5;
          }

          const isVisible = Math.abs(pos) <= 2;

          return (
            <div
              key={d.id}
              onClick={() => {
                if (!isCenter) {
                  setCurrentIndex(index);
                }
              }}
              className={cn(
                "absolute w-[320px] lg:w-[350px] h-[480px] lg:h-[500px] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                "flex flex-col justify-between",
                !isCenter && "cursor-pointer"
              )}
              style={{
                transform: `
                  translateX(${translateX}%) 
                  scale(${scale})
                  rotateY(${rotateY}deg)
                `,
                zIndex,
                opacity,
                filter: isCenter ? "blur(0px)" : "blur(1.5px)",
                visibility: isVisible ? "visible" : "hidden",
                pointerEvents: isVisible ? "auto" : "none",
              }}
            >
              {/* Destination Card Container */}
              <div
                className={cn(
                  "bg-white rounded-2xl overflow-hidden border transition-all duration-300 flex flex-col justify-between h-full group",
                  isCenter
                    ? "border-slate-200/90 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.18)] ring-1 ring-black/5"
                    : "border-slate-200/60 shadow-lg hover:border-slate-300"
                )}
              >
                {/* Image Section */}
                <div className="relative h-52 w-full overflow-hidden bg-slate-100 shrink-0">
                  <img
                    className={cn(
                      "w-full h-full object-cover transition-transform duration-700",
                      isCenter && "group-hover:scale-105"
                    )}
                    src={d.image}
                    alt={d.name}
                    loading="lazy"
                  />
                  <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm text-primary px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                    {d.duration}
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-5 flex-grow flex flex-col justify-between text-left">
                  <div>
                    <span className="text-[11px] font-bold text-secondary uppercase tracking-wider block mb-1">
                      {d.tagline}
                    </span>
                    <h3 className="font-display font-bold text-2xl text-slate-900 mb-2">
                      {d.name}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed mb-4">
                      {d.overview}
                    </p>
                  </div>

                  <div>
                    {/* Category tags */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {d.bestFor.slice(0, 3).map((b, i) => (
                        <span
                          key={i}
                          className="bg-primary/5 text-primary text-[10px] font-bold px-2.5 py-0.5 rounded-full"
                        >
                          {b}
                        </span>
                      ))}
                    </div>

                    {/* Action button */}
                    <Link
                      href={`/destinations/${d.id}`}
                      className={cn(
                        "w-full text-center py-2.5 rounded-full font-bold text-xs flex items-center justify-center gap-1.5 transition-all duration-300",
                        isCenter
                          ? "bg-primary hover:bg-primary/95 text-white shadow-sm hover:shadow active:scale-95"
                          : "bg-primary/10 text-primary pointer-events-none"
                      )}
                    >
                      EXPLORE DETAILS
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Prev / Next Pill Buttons matching Image 1 */}
      <div className="flex items-center justify-center gap-3 mt-4 z-20">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous destination"
          className="px-6 py-2 rounded-full bg-white border border-slate-200 text-slate-800 text-xs font-bold shadow-xs hover:bg-slate-50 hover:border-slate-300 active:scale-95 transition-all cursor-pointer"
        >
          Prev
        </button>
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next destination"
          className="px-6 py-2 rounded-full bg-white border border-slate-200 text-slate-800 text-xs font-bold shadow-xs hover:bg-slate-50 hover:border-slate-300 active:scale-95 transition-all cursor-pointer"
        >
          Next
        </button>
      </div>

      {/* Slide Indicators */}
      <div className="flex items-center gap-2 mt-3 z-20">
        {items.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentIndex(i)}
            aria-label={`Go to destination ${i + 1}`}
            className={cn(
              "h-1.5 rounded-full transition-all duration-300 cursor-pointer",
              currentIndex === i
                ? "w-6 bg-primary"
                : "w-1.5 bg-slate-300 hover:bg-slate-400"
            )}
          />
        ))}
      </div>
    </div>
  );
}

