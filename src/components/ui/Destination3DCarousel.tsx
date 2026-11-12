"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Destination } from "@/data/destinations";

interface Destination3DCarouselProps {
  destinations: Destination[];
  className?: string;
}

export function Destination3DCarousel({
  destinations: items,
  className,
}: Destination3DCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const handleNext = useCallback(() => {
    if (!items.length) return;
    setCurrentIndex((prev) => (prev + 1) % items.length);
  }, [items.length]);

  const handlePrev = useCallback(() => {
    if (!items.length) return;
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  }, [items.length]);

  // Auto-play timer (pauses when user hovers or interacts)
  useEffect(() => {
    if (isPaused || items.length <= 1) return;
    const timer = setInterval(() => {
      handleNext();
    }, 4500);
    return () => clearInterval(timer);
  }, [handleNext, isPaused, items.length]);

  // Touch swipe support for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    if (distance > 45) {
      handleNext();
    } else if (distance < -45) {
      handlePrev();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  if (!items || items.length === 0) return null;

  return (
    <div
      className={cn(
        "relative w-full flex flex-col items-center justify-center overflow-hidden py-4 select-none",
        className
      )}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* 3D Perspective Stage */}
      <div className="relative w-full h-[500px] flex items-center justify-center [perspective:1000px]">
        {items.map((d, index) => {
          const total = items.length;
          const offset = index - currentIndex;
          let pos = (offset + total) % total;
          if (pos > Math.floor(total / 2)) {
            pos = pos - total;
          }

          const isCenter = pos === 0;
          const isAdjacent = Math.abs(pos) === 1;

          return (
            <div
              key={d.id}
              className={cn(
                "absolute w-[290px] sm:w-[320px] h-[460px] sm:h-[480px] transition-all duration-500 ease-out",
                "flex flex-col justify-between"
              )}
              style={{
                transform: `
                  translateX(${pos * 52}%) 
                  scale(${isCenter ? 1 : isAdjacent ? 0.88 : 0.72})
                  rotateY(${pos * -12}deg)
                `,
                zIndex: isCenter ? 25 : isAdjacent ? 10 : 1,
                opacity: isCenter ? 1 : isAdjacent ? 0.45 : 0,
                filter: isCenter ? "blur(0px)" : "blur(3px)",
                visibility: Math.abs(pos) > 1 ? "hidden" : "visible",
                pointerEvents: isCenter ? "auto" : "none",
              }}
            >
              {/* Destination Card - Exact Original Box Design & Content */}
              <div className="bg-white rounded-2xl overflow-hidden border border-surface-container-highest/60 shadow-xl flex flex-col justify-between h-full group">
                <div className="relative h-48 w-full overflow-hidden bg-slate-100 shrink-0">
                  <img
                    className="w-full h-full object-cover transition-transform duration-500"
                    src={d.image}
                    alt={d.name}
                    loading="lazy"
                  />
                  <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm text-primary px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                    {d.duration}
                  </div>
                </div>

                <div className="p-5 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="font-display font-bold text-xl text-on-background mb-1">
                      {d.name}
                    </h3>
                    <p className="text-xs text-primary font-semibold italic mb-2.5">
                      {d.tagline}
                    </p>
                    <p className="text-xs text-on-surface-variant line-clamp-3 leading-relaxed mb-4">
                      {d.overview}
                    </p>
                  </div>

                  <div>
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
                    <Link
                      href={`/destinations/${d.id}`}
                      className="w-full bg-primary hover:bg-primary/90 text-white text-center py-2.5 rounded-full font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm hover:shadow transition-all duration-300"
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

        {/* Circular Prev/Next Chevrons */}
        <Button
          variant="outline"
          size="icon"
          aria-label="Previous destination"
          className="absolute left-1 sm:left-4 top-1/2 -translate-y-1/2 rounded-full h-11 w-11 z-30 bg-white/80 backdrop-blur-md shadow-md border-slate-200 text-slate-800 hover:bg-white cursor-pointer active:scale-95 transition-all"
          onClick={handlePrev}
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>
        <Button
          variant="outline"
          size="icon"
          aria-label="Next destination"
          className="absolute right-1 sm:right-4 top-1/2 -translate-y-1/2 rounded-full h-11 w-11 z-30 bg-white/80 backdrop-blur-md shadow-md border-slate-200 text-slate-800 hover:bg-white cursor-pointer active:scale-95 transition-all"
          onClick={handleNext}
        >
          <ChevronRight className="h-5 w-5" />
        </Button>
      </div>

      {/* Pagination Indicator Dots */}
      <div className="flex items-center gap-2 mt-4 z-20">
        {items.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={cn(
              "h-2 rounded-full transition-all duration-300 cursor-pointer",
              currentIndex === i
                ? "w-7 bg-primary"
                : "w-2 bg-slate-300 hover:bg-slate-400"
            )}
          />
        ))}
      </div>
    </div>
  );
}

