"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Compass, PhoneCall } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Magnetic from "@/components/Magnetic";
import { businessConfig } from "@/data/config";
import { useAdmin } from "@/context/AdminContext";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Destinations", href: "/destinations" },
  { label: "Packages", href: "/packages" },
  { label: "Fleet", href: "/fleet" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { openPasswordModal } = useAdmin();
  const clickTimestampsRef = useRef<number[]>([]);

  const handleLogoClick = (e: React.MouseEvent) => {
    const now = Date.now();
    // Keep clicks within the last 800ms
    clickTimestampsRef.current = clickTimestampsRef.current.filter((t) => now - t < 800);
    clickTimestampsRef.current.push(now);

    if (clickTimestampsRef.current.length >= 3) {
      e.preventDefault();
      e.stopPropagation();
      clickTimestampsRef.current = [];
      openPasswordModal();
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-white/95 backdrop-blur-md shadow-xs border-b border-slate-100 ${
          scrolled ? "py-2.5 shadow-sm" : "py-3 sm:py-3.5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop flex justify-between items-center">
          {/* Brand Logo & Travels Name (Triple-tap logo triggers secret Admin Access) */}
          <div
            onClick={handleLogoClick}
            className="cursor-pointer select-none"
            title="SMS Tours & Travels"
          >
            <Link
              href="/"
              onClick={(e) => {
                if (clickTimestampsRef.current.length >= 3) {
                  e.preventDefault();
                }
              }}
              className="flex items-center gap-2 sm:gap-2.5 group"
            >
              <img
                src="/logo.png"
                alt="SMS Tours & Travels"
                className="h-8 sm:h-9 md:h-10 w-auto object-contain transition-transform group-hover:scale-105 shrink-0"
              />
              <div className="flex flex-col text-left">
                <span className="font-display font-bold text-xs sm:text-sm md:text-base text-slate-900 tracking-tight leading-tight group-hover:text-primary transition-colors whitespace-nowrap">
                  SMS Tours & Travels
                </span>
                <span className="text-[9px] sm:text-[10px] text-slate-500 font-medium tracking-wider uppercase leading-none hidden sm:block">
                  Pallikaranai, Chennai
                </span>
              </div>
            </Link>
          </div>
 
          {/* Desktop Nav links */}
          <nav className="hidden md:flex items-center gap-7 lg:gap-8">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`relative font-medium text-sm transition-all duration-200 select-none outline-none ${
                    isActive
                      ? "text-primary font-bold"
                      : "text-slate-600 hover:text-primary"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeIndicator"
                      className="absolute -bottom-1 left-0 w-full h-[2px] rounded-full bg-secondary"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>
 
          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Magnetic>
              <Link
                href="/contact"
                className="px-6 py-2.5 rounded-full text-sm font-semibold shadow-sm hover:shadow-md hover:scale-105 active:scale-95 transition-all duration-200 flex items-center gap-2 bg-secondary text-white hover:bg-secondary-container"
              >
                <PhoneCall className="h-4 w-4" />
                Get a Quote
              </Link>
            </Magnetic>
          </div>
 
          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-800 hover:bg-slate-100 transition-colors relative z-50"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </header>
 
      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 md:hidden bg-white/98 backdrop-blur-2xl pt-24 px-6 flex flex-col justify-between pb-8 overflow-y-auto"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link, idx) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    key={link.label}
                  >
                    <Link
                      href={link.href}
                      className={`text-xl font-medium block py-2 select-none outline-none ${
                        isActive
                          ? "text-secondary font-bold border-l-4 border-secondary pl-3"
                          : "text-slate-700 pl-3 hover:text-secondary"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col gap-4"
            >
              <Link
                href="/contact"
                className="bg-secondary text-white py-3 rounded-full text-center font-semibold text-lg flex items-center justify-center gap-2 hover:bg-secondary/90 shadow-md"
              >
                <PhoneCall className="h-5 w-5" />
                Get a Quote
              </Link>
              <div className="text-center text-xs text-slate-500">
                SMS Tours and Travels • Pallikaranai, Chennai
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
