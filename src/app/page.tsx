"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  Users,
  MapPin,
  ArrowRight,
  ArrowUpRight,
  Star,
  Car,
  Check,
  ChevronDown,
  Clock,
  Shield,
  Heart,
  Award,
  ChevronLeft,
  ChevronRight,
  Search,
  Sparkles,
  PlaneTakeoff,
  TrendingUp,
  X,
  Compass,
  Camera,
  Plus,
  Trash2,
  Settings,
} from "lucide-react";

// Context & Admin Modals
import { useAdmin } from "@/context/AdminContext";
import ImageUploadModal from "@/components/admin/ImageUploadModal";
import AddServiceModal from "@/components/admin/AddServiceModal";
import AddDestinationModal from "@/components/admin/AddDestinationModal";
import ManageDestinationsModal from "@/components/admin/ManageDestinationsModal";
import AddCategoryModal from "@/components/admin/AddCategoryModal";
import AddVehicleModal from "@/components/admin/AddVehicleModal";
import AddPackageModal from "@/components/admin/AddPackageModal";

// Data imports
import { destinations as staticDestinations } from "@/data/destinations";
import { packages as staticPackages } from "@/data/packages";
import { vehicles as staticVehicles } from "@/data/vehicles";
import { services as staticServices } from "@/data/services";
import { businessConfig } from "@/data/config";
import Magnetic from "@/components/Magnetic";
import ContactGlassSection from "@/components/ContactGlassSection";
import PolaroidLineCarousel from "@/components/ui/polaroid-line-carousel";
import { Package3DCarousel } from "@/components/ui/Package3DCarousel";
import { Package3DDesktopCarousel } from "@/components/ui/Package3DDesktopCarousel";

export default function Home() {
  const {
    isAdmin,
    services,
    updateServiceImage,
    deleteServiceBox,
    destinations,
    updateDestinationImage,
    deleteDestination,
    fleetCategories,
    vehicles,
    deleteVehicle,
    updateVehicle,
    packages,
    deletePackage,
  } = useAdmin();

  // In-place admin modal states
  const [isAddServiceOpen, setIsAddServiceOpen] = useState(false);
  const [serviceImageModalIndex, setServiceImageModalIndex] = useState<number | null>(null);

  const [isAddDestOpen, setIsAddDestOpen] = useState(false);
  const [isManageDestOpen, setIsManageDestOpen] = useState(false);

  const [isAddCategoryOpen, setIsAddCategoryOpen] = useState(false);
  const [isAddVehicleOpen, setIsAddVehicleOpen] = useState(false);
  const [vehicleImageModalItem, setVehicleImageModalItem] = useState<any | null>(null);

  const [isAddPackageOpen, setIsAddPackageOpen] = useState(false);

  // States for interactive UI elements
  const [activeFleetCategory, setActiveFleetCategory] = useState<string>("All");
  const [activeFAQIndex, setActiveFAQIndex] = useState<number | null>(null);

  // Memoized destination slides for Polaroid Line Carousel
  const destinationSlides = useMemo(() => {
    return (destinations || []).map((d) => ({
      image: d.image,
      title: d.name,
      caption: `${d.tagline || ""} • ${d.duration || ""}`,
      alt: `${d.name} - ${d.tagline || ""}`,
      href: `/destinations/${d.id}`,
    }));
  }, [destinations]);

  // Horizontal scroll ref for mobile fleet sliding
  const fleetScrollRef = useRef<HTMLDivElement>(null);

  const scrollFleet = (direction: "left" | "right") => {
    if (fleetScrollRef.current) {
      const scrollAmount = direction === "left" ? -300 : 300;
      fleetScrollRef.current.scrollBy({
        left: scrollAmount,
        behavior: "smooth",
      });
    }
  };

  // Filtered vehicles based on category selection
  const filteredVehicles = useMemo(() => {
    if (activeFleetCategory === "All") return vehicles;
    return vehicles.filter((v) => v.category === activeFleetCategory);
  }, [activeFleetCategory, vehicles]);

  // Testimonials (12 reviews for infinite marquee)
  const testimonials = [
    {
      name: "Priya S.",
      location: "Chennai",
      rating: 5,
      tripType: "Family Trip",
      review:
        "Booked a Toyota Innova Crysta for our Ooty family trip. The vehicle was clean, the driver was punctual, extremely polite on mountain roads, and the entire coordination was handled smoothly.",
    },
    {
      name: "Ramesh Kumar",
      location: "Madurai",
      rating: 5,
      tripType: "Pilgrimage Tour",
      review:
        "Our Tempo Traveller booking for the Rameswaram pilgrimage was excellent. Reasonable price, transparent billing, and a well-maintained vehicle with working AC throughout.",
    },
    {
      name: "Deepak & Anjali",
      location: "Chennai",
      rating: 5,
      tripType: "Honeymoon Trip",
      review:
        "The Kodaikanal honeymoon package was unforgettable. The resort was stunning with misty forest views, and the private sedan driver knew all the scenic spots. Highly recommended!",
    },
    {
      name: "Karthik Raja",
      location: "Chennai",
      rating: 5,
      tripType: "Corporate Outing",
      review:
        "Excellent service for our team outing of 35 people to Pondicherry. The luxury bus was clean and comfortable, and the coordinator kept in touch constantly.",
    },
    {
      name: "Sunitha Nair",
      location: "Coimbatore",
      rating: 5,
      tripType: "Family Weekend",
      review:
        "We booked a swift dzire for a quick weekend drive to Yercaud. The booking process was simple and transparent. The driver was extremely professional and polite.",
    },
    {
      name: "Vikram & Sneha",
      location: "Chennai",
      rating: 5,
      tripType: "Heritage Tour",
      review:
        "Loved the Mahabalipuram day trip package. The guide provided rich historic context, and the vehicle was pristine. Highly professional travel coordinators!",
    },
    {
      name: "Dr. Anand",
      location: "Bangalore",
      rating: 5,
      tripType: "Temple Visit",
      review:
        "Very smooth arrangement for Madurai and Thanjavur temples. Highly polite staff and clean sedan provided. I will definitely book again with SMS Tours and Travels.",
    },
    {
      name: "Shalini Sen",
      location: "Kolkata",
      rating: 5,
      tripType: "Solo Adventure",
      review:
        "Travelled to Munnar hills from Chennai. Safe, comfortable, and well-managed resort booking. The driver was friendly and shared great local dining tips.",
    },
    {
      name: "Rajesh M.",
      location: "Chennai",
      rating: 5,
      tripType: "Airport Transfer",
      review:
        "Reliable pickup and drop-off service. Punctual, neat luxury sedan, and polite driver. Outstanding business travel logistics coordination.",
    },
    {
      name: "Manoj Prasanna",
      location: "Trichy",
      rating: 5,
      tripType: "Family Getaway",
      review:
        "Wonderful 3-day trip to Kanyakumari. The resort stay booked by them had sea views, and the Innova was very clean. Perfect organization by the team!",
    },
    {
      name: "Divya Bharathi",
      location: "Chennai",
      rating: 5,
      tripType: "Friends Escape",
      review:
        "Booked a tempo traveller for our college friends' trip to Pondicherry. Amazing sound system, very spacious, and super friendly driver!",
    },
    {
      name: "Abdul Rahim",
      location: "Chennai",
      rating: 5,
      tripType: "Family Visit",
      review:
        "Professional, fair pricing, and excellent condition vehicle. Travel coordinators are available 24/7. Will recommend SMS Tours and Travels to my friends.",
    },
  ];

  // FAQs
  const faqs = [
    {
      question: "Do you provide vehicles with drivers?",
      answer:
        "Yes, all our vehicle rentals come with experienced, professional chauffeurs. We do not provide self-drive rentals to ensure maximum safety and convenience for our travellers.",
    },
    {
      question: "Do you offer outstation rentals?",
      answer:
        "Yes, we specialize in outstation rentals from Chennai to destinations across Tamil Nadu, Karnataka, Andhra Pradesh, and Kerala. Interstate permits and toll arrangements are managed by us.",
    },
    {
      question: "Can I customize a package?",
      answer:
        "Absolutely! All our tour packages are fully customizable. You can modify the duration, choice of hotels, destinations, and vehicle type to suit your personal preferences and budget.",
    },
    {
      question: "Do you provide airport pickup and drop?",
      answer:
        "Yes, we provide 24/7 airport transfers to and from Chennai International Airport. Flight schedules are tracked in real-time to ensure timely arrivals.",
    },
    {
      question: "Do you provide tempo travellers?",
      answer:
        "Yes, we maintain a fleet of clean 12-seater, 14-seater Tempo Travellers and premium Force Urbania vans, perfect for larger families and group travel.",
    },
  ];

  // Animation variants
  const fadeInVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <div className="overflow-x-hidden min-h-screen">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[580px] sm:min-h-[640px] md:h-[95vh] flex items-center justify-center pt-24 pb-16 md:py-0 px-4 sm:px-6 md:px-margin-desktop overflow-hidden">
        {/* Background Video (Mobile & Desktop Responsive) */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          {/* Mobile Video */}
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover absolute inset-0 block md:hidden"
          >
            <source src="/mobile-hero.mp4" type="video/mp4" />
          </video>

          {/* Desktop / Laptop Video */}
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover absolute inset-0 hidden md:block"
          >
            <source src="/hero-video.mp4" type="video/mp4" />
          </video>
        </div>

        <div className="relative z-20 w-full max-w-7xl mx-auto flex flex-col items-center justify-center text-center mt-6 md:mt-10">
          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="font-display text-3xl sm:text-5xl md:text-6xl font-bold text-on-background tracking-tight max-w-4xl leading-[1.15] mb-4 sm:mb-6"
          >
            YOUR NEXT ADVENTURE <br className="hidden sm:inline" /> STARTS HERE.
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-sm sm:text-lg md:text-xl text-on-surface-variant max-w-2xl font-sans mb-6 sm:mb-8 leading-relaxed px-2 sm:px-0"
          >
            Comfortable journeys, reliable vehicles and memorable trips from
            Chennai to breathtaking destinations across South India.
          </motion.p>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-8 sm:mb-12 w-full sm:w-auto px-4 sm:px-0"
          >
            <Magnetic>
              <Link
                href="/packages"
                className="bg-secondary hover:bg-secondary/95 text-white px-7 py-3 sm:px-8 sm:py-3.5 rounded-full font-semibold shadow-md hover:shadow-lg transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 text-sm flex items-center justify-center gap-2"
              >
                EXPLORE PACKAGES
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Magnetic>
            <Link
              href="/fleet"
              className="bg-white hover:bg-surface-container-low text-primary border border-primary/20 px-7 py-3 sm:px-8 sm:py-3.5 rounded-full font-semibold shadow-sm hover:shadow-md transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 text-sm text-center"
            >
              RENT A VEHICLE
            </Link>
          </motion.div>

          {/* Supporting badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="glass-card-light floating-element max-w-md sm:max-w-lg w-full p-3 sm:p-4 rounded-2xl border border-white/60 text-center grid grid-cols-3 gap-2 sm:gap-6 md:gap-12"
          >
            <div>
              <div className="text-lg sm:text-2xl font-bold text-primary">
                10+ Yrs
              </div>
              <div className="text-[9px] sm:text-xs text-on-surface-variant uppercase tracking-wider font-semibold">
                Experience
              </div>
            </div>
            <div className="border-x border-on-surface-variant/10">
              <div className="text-lg sm:text-2xl font-bold text-primary">
                10K+
              </div>
              <div className="text-[9px] sm:text-xs text-on-surface-variant uppercase tracking-wider font-semibold">
                Travellers
              </div>
            </div>
            <div>
              <div className="text-lg sm:text-2xl font-bold text-primary">
                24/7
              </div>
              <div className="text-[9px] sm:text-xs text-on-surface-variant uppercase tracking-wider font-semibold">
                Support
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. QUICK SERVICES (Pill/Capsule Showcase matching reference design) */}
      <section className="py-10 sm:py-14 md:py-16 px-4 sm:px-6 md:px-margin-desktop max-w-7xl mx-auto bg-transparent">
        <div className="flex flex-col sm:flex-row items-center justify-between mb-7 sm:mb-10 gap-3">
          <div className="text-center sm:text-left">
            <span className="text-[10px] sm:text-xs font-bold text-secondary uppercase tracking-wider block mb-1">
              What We Do
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-primary">
              Our Quick Services
            </h2>
          </div>

          {isAdmin && (
            <button
              onClick={() => setIsAddServiceOpen(true)}
              className="bg-primary hover:bg-primary/95 text-white text-xs font-bold px-3.5 py-1.5 rounded-xl flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Service Box
            </button>
          )}
        </div>

        {/* Mobile View: Horizontal Sliding Pill/Capsule Cards */}
        <div className="block md:hidden">
          <div className="flex overflow-x-auto gap-3.5 pb-4 pt-1 px-4 -mx-4 snap-x snap-mandatory no-scrollbar scroll-smooth">
            {services.map((item, index) => (
              <div
                key={index}
                className="relative w-[158px] h-[255px] shrink-0 snap-start rounded-full overflow-hidden shadow-[0_14px_30px_rgba(15,23,42,0.10)] border border-white/60 group"
              >
                <Link
                  href={item.href || "/services"}
                  className="relative w-full h-full flex flex-col items-center justify-between cursor-pointer block"
                >
                  {/* Full-bleed background photo */}
                  <img
                    src={item.image}
                    alt={item.title}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                    loading="lazy"
                  />

                  {/* Top & bottom gradient scrims for crisp readability */}
                  <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/10 to-black/50 pointer-events-none" />

                  {/* Text INSIDE the capsule at the TOP */}
                  <div className="relative z-10 pt-8 px-3.5 text-center w-full">
                    <h3 className="font-display font-bold text-base text-white leading-tight drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)] tracking-tight">
                      {item.title}
                    </h3>
                  </div>

                  {/* Bottom circular action arrow */}
                  <div className="relative z-10 pb-5">
                    <span className="w-8 h-8 rounded-full bg-white/90 group-hover:bg-amber-400 text-slate-900 flex items-center justify-center shadow-md transition-all duration-300 group-hover:scale-110">
                      <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
                    </span>
                  </div>
                </Link>

                {/* Admin in-place controls */}
                {isAdmin && (
                  <div className="absolute bottom-14 left-1/2 -translate-x-1/2 flex items-center gap-1 z-20">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setServiceImageModalIndex(index);
                      }}
                      className="bg-white/95 text-slate-800 hover:text-primary p-1.5 rounded-full shadow-sm border border-slate-200 cursor-pointer"
                      title="Change Photo"
                    >
                      <Camera className="h-3 w-3" />
                    </button>
                    {services.length > 1 && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          if (confirm(`Delete service "${item.title}"?`)) {
                            deleteServiceBox(index);
                          }
                        }}
                        className="bg-red-500 text-white p-1.5 rounded-full shadow-sm hover:bg-red-600 cursor-pointer"
                        title="Delete Box"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Desktop/Tablet View: 5-Column Pill/Capsule Showcase */}
        <div className="hidden md:grid md:grid-cols-5 gap-5 lg:gap-7 items-center">
          {services.map((item, index) => (
            <div
              key={index}
              className="relative group h-[310px] lg:h-[340px] w-full rounded-full overflow-hidden shadow-[0_18px_40px_rgba(15,23,42,0.10)] hover:shadow-[0_24px_50px_rgba(15,23,42,0.16)] border border-white/70 transition-all duration-300 hover:-translate-y-1.5"
            >
              <Link
                href={item.href || "/services"}
                className="relative w-full h-full flex flex-col items-center justify-between cursor-pointer block"
              >
                {/* Full-bleed background photo */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                  loading="lazy"
                />

                {/* Top & bottom gradient scrims */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/10 to-black/50 pointer-events-none" />

                {/* Text INSIDE the capsule at the TOP */}
                <div className="relative z-10 pt-10 lg:pt-11 px-5 text-center w-full">
                  <h3 className="font-display font-bold text-lg lg:text-xl text-white leading-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)] tracking-tight">
                    {item.title}
                  </h3>
                </div>

                {/* Bottom circular action arrow */}
                <div className="relative z-10 pb-6">
                  <span className="w-9 h-9 rounded-full bg-white/90 group-hover:bg-amber-400 text-slate-900 flex items-center justify-center shadow-md transition-all duration-300 group-hover:scale-110">
                    <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
                  </span>
                </div>
              </Link>

              {/* Admin in-place controls */}
              {isAdmin && (
                <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-20">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setServiceImageModalIndex(index);
                    }}
                    className="bg-white/95 text-slate-800 hover:text-primary px-2.5 py-1 rounded-full text-[10px] font-bold shadow-sm border border-slate-200 flex items-center gap-1 cursor-pointer whitespace-nowrap"
                  >
                    <Camera className="h-3 w-3" />
                    Photo
                  </button>
                  {services.length > 1 && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        if (confirm(`Delete service "${item.title}"?`)) {
                          deleteServiceBox(index);
                        }
                      }}
                      className="bg-red-500 text-white p-1.5 rounded-full shadow-sm hover:bg-red-600 transition-colors cursor-pointer"
                      title="Delete Box"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Centered Explore Now CTA below capsules matching reference image */}
        <div className="mt-7 sm:mt-9 flex justify-center">
          <Link
            href="/services"
            className="bg-primary hover:bg-primary/95 text-white font-semibold px-7 py-2.5 rounded-full text-xs sm:text-sm shadow-md hover:shadow-lg transition-all duration-200 flex items-center gap-1.5 hover:-translate-y-0.5"
          >
            Explore Now
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* 4. POPULAR DESTINATIONS */}
      <section className="py-12 sm:py-16 px-margin-mobile md:px-margin-desktop bg-surface-container-low">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 md:mb-12">
            <div>
              <span className="text-xs font-bold text-secondary uppercase tracking-wider block mb-2">
                South Indian Beauties
              </span>
              <h2 className="font-display text-3xl font-bold text-primary">
                Popular Destinations
              </h2>
            </div>

            <div className="flex items-center gap-2.5 mt-3 md:mt-0 flex-wrap">
              {isAdmin && (
                <>
                  <button
                    onClick={() => setIsAddDestOpen(true)}
                    className="bg-primary hover:bg-primary/95 text-white text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Photo
                  </button>
                  <button
                    onClick={() => setIsManageDestOpen(true)}
                    className="bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1.5 shadow-xs transition-all cursor-pointer"
                  >
                    <Camera className="h-3.5 w-3.5" />
                    Manage / Delete Photos
                  </button>
                </>
              )}
              <Link
                href="/destinations"
                className="text-sm font-semibold text-primary hover:text-secondary transition-colors flex items-center gap-1 group self-start md:self-auto"
              >
                View All Destinations
                <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Polaroid Line Carousel: Instant photos pegged to a sagging string (Mobile & Laptop View) */}
          <div className="w-full overflow-hidden">
            <PolaroidLineCarousel
              slides={destinationSlides}
              height="clamp(450px, 56vh, 540px)"
              cardWidth={290}
              sag={46}
              swing={1}
              autoplay={4500}
              initialIndex={2}
              string="#8a7f72"
              background="transparent"
              ink="#09090b"
              ariaLabel="Popular Destinations Polaroid Gallery"
            />
          </div>
        </div>
      </section>

      {/* 6. OUR FLEET */}
      <section className="py-12 sm:py-16 px-margin-mobile md:px-margin-desktop bg-surface-container-low">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-secondary uppercase tracking-wider block mb-2">
              Comfortable Transport
            </span>
            <h2 className="font-display text-3xl font-bold text-primary mb-4">
              Our Diverse Vehicle Fleet
            </h2>

            {/* Admin In-Place Fleet Actions */}
            {isAdmin && (
              <div className="flex items-center justify-center gap-2.5 mb-5 flex-wrap">
                <button
                  onClick={() => setIsAddCategoryOpen(true)}
                  className="bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 text-xs font-bold px-3.5 py-1.5 rounded-xl flex items-center gap-1.5 shadow-xs transition-all cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add New Category
                </button>
                <button
                  onClick={() => setIsAddVehicleOpen(true)}
                  className="bg-primary hover:bg-primary/95 text-white text-xs font-bold px-3.5 py-1.5 rounded-xl flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
                >
                  <Car className="h-3.5 w-3.5" />
                  Add New Vehicle
                </button>
              </div>
            )}

            {/* Filter buttons */}
            <div className="flex flex-wrap justify-center items-center gap-2 mt-4 max-w-3xl mx-auto">
              {fleetCategories.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setActiveFleetCategory(cat.value)}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
                    activeFleetCategory === cat.value
                      ? "bg-primary text-white shadow-sm"
                      : "bg-white hover:bg-surface-container-high text-on-surface-variant border border-outline-variant/60"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Mobile View: Horizontal Sliding Track from Right to Left */}
          <div className="block md:hidden">
            {/* Header controls for mobile sliding */}
            <div className="flex items-center justify-between mb-3 px-1">
              <span className="text-[11px] font-semibold text-slate-500 flex items-center gap-1">
                Slide to explore fleet &rarr;
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => scrollFleet("left")}
                  aria-label="Previous vehicles"
                  className="p-1.5 rounded-full bg-white border border-slate-200 text-slate-700 shadow-xs active:scale-95 cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollFleet("right")}
                  aria-label="Next vehicles"
                  className="p-1.5 rounded-full bg-white border border-slate-200 text-slate-700 shadow-xs active:scale-95 cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Horizontal Snap Scroll Track */}
            <div
              ref={fleetScrollRef}
              className="flex overflow-x-auto gap-4 pb-4 pt-1 px-4 -mx-4 snap-x snap-mandatory no-scrollbar scroll-smooth"
            >
              {filteredVehicles.map((vehicle) => (
                <div
                  key={`mob-fleet-${vehicle.id}`}
                  className="w-[285px] shrink-0 snap-center bg-white rounded-2xl overflow-hidden border border-surface-container-highest/60 shadow-md flex flex-col justify-between relative"
                >
                  <div className="relative h-44 w-full overflow-hidden bg-zinc-100">
                    <img
                      className="w-full h-full object-cover"
                      src={vehicle.image}
                      alt={vehicle.name}
                      loading="lazy"
                    />
                    <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm text-primary px-3 py-1 rounded-full text-xs font-bold shadow-xs">
                      {vehicle.capacityLabel || vehicle.seats}
                    </div>
                    {vehicle.specialLuxury && (
                      <div className="absolute top-3 left-3 bg-amber-500 text-slate-950 px-2 py-0.5 rounded text-[10px] font-bold shadow-xs">
                        Special Luxury
                      </div>
                    )}

                    {/* Admin Controls */}
                    {isAdmin && (
                      <div className="absolute bottom-2 left-2 flex items-center gap-1 z-10">
                        <button
                          type="button"
                          onClick={() => setVehicleImageModalItem(vehicle)}
                          className="bg-white/95 text-slate-900 hover:text-primary px-2 py-1 rounded-md text-[10px] font-bold shadow-xs border border-slate-200 flex items-center gap-1 cursor-pointer"
                        >
                          <Camera className="h-3 w-3" />
                          Photo
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (confirm(`Delete vehicle "${vehicle.name}"?`)) {
                              deleteVehicle(vehicle.id);
                            }
                          }}
                          className="bg-red-500 text-white p-1 rounded-md shadow-xs hover:bg-red-600 cursor-pointer"
                          title="Delete Vehicle"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="p-4 flex-grow flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <h3 className="font-display font-bold text-base text-on-background line-clamp-1">
                          {vehicle.name}
                        </h3>
                        <span className="bg-primary/5 text-primary text-[10px] font-bold px-2 py-0.5 rounded-full uppercase shrink-0">
                          {vehicle.category.split(" ")[0]}
                        </span>
                      </div>
                      <p className="text-xs text-on-surface-variant line-clamp-2 leading-relaxed mb-3">
                        {vehicle.overview}
                      </p>

                      {/* Features */}
                      <div className="grid grid-cols-2 gap-1.5 text-[10px] text-on-surface-variant font-medium border-t border-surface-container/60 pt-2.5 mb-3">
                        <div className="flex items-center gap-1">
                          <Check className="h-3 w-3 text-emerald-600 shrink-0" />
                          <span>
                            {vehicle.acType === "Both"
                              ? "AC / Non-AC"
                              : vehicle.acType ||
                                (vehicle.ac ? "AC Coach" : "Non-AC")}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Check className="h-3 w-3 text-emerald-600 shrink-0" />
                          <span>Chauffeur Driven</span>
                        </div>
                        <div className="flex items-center gap-1 col-span-2">
                          <Check className="h-3 w-3 text-emerald-600 shrink-0" />
                          <span className="line-clamp-1">
                            {vehicle.amenities?.[0] ||
                              vehicle.luggage ||
                              "Clean sanitized cabin"}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-baseline justify-between border-t border-surface-container/60 pt-2.5 mb-3">
                        <span className="text-[10px] text-on-surface-variant uppercase tracking-wider font-bold">
                          Rates
                        </span>
                        <span className="text-sm font-bold text-primary">
                          {vehicle.dayRent
                            ? `₹${vehicle.dayRent.toLocaleString()} / day`
                            : vehicle.ratePerKm
                              ? `From ₹${vehicle.ratePerKm.NonAC ?? vehicle.ratePerKm.AC} / km`
                              : vehicle.startingPrice
                                ? `₹${vehicle.startingPrice.toLocaleString()} / ${vehicle.priceUnit}`
                                : "Quote on Request"}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <Link
                          href={`/fleet/${vehicle.id}`}
                          className="bg-primary/5 hover:bg-primary hover:text-white text-primary text-center py-2 rounded-full font-bold text-xs transition-all duration-200"
                        >
                          VIEW DETAIL
                        </Link>
                        <a
                          href={`https://wa.me/${businessConfig.phoneRaw}?text=${encodeURIComponent(`Hello SMS Tours and Travels, I would like to enquire about renting ${vehicle.name} (${vehicle.id}).`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-secondary hover:bg-secondary/90 text-white text-center py-2 rounded-full font-bold text-xs transition-all duration-200 flex items-center justify-center gap-1"
                        >
                          GET QUOTE
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Mobile View More CTA */}
            <div className="mt-6 flex justify-center">
              <Link
                href="/fleet"
                className="bg-primary hover:bg-primary/95 text-white font-bold py-3 px-7 rounded-full text-xs shadow-md flex items-center gap-2 transition-all duration-200 active:scale-95"
              >
                VIEW ALL 39 FLEET VEHICLES
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Desktop/Tablet View: Standard Grid */}
          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredVehicles.slice(0, 8).map((vehicle) => (
              <motion.div
                key={vehicle.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={fadeInVariants}
                className="bg-white rounded-lg overflow-hidden border border-surface-container-highest/60 hover-lift flex flex-col justify-between group relative"
              >
                <div className="relative h-44 w-full overflow-hidden bg-zinc-100">
                  <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    src={vehicle.image}
                    alt={vehicle.name}
                  />
                  <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm text-primary px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                    {vehicle.seats}
                  </div>

                  {/* Admin in-place controls */}
                  {isAdmin && (
                    <div className="absolute bottom-2 left-2 flex items-center gap-1 z-10">
                      <button
                        type="button"
                        onClick={() => setVehicleImageModalItem(vehicle)}
                        className="bg-white/95 text-slate-800 hover:text-primary px-2 py-0.5 rounded text-[10px] font-bold shadow-xs flex items-center gap-1 border border-slate-200 cursor-pointer"
                      >
                        <Camera className="h-3 w-3" />
                        Change Photo
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (confirm(`Delete vehicle "${vehicle.name}"?`)) {
                            deleteVehicle(vehicle.id);
                          }
                        }}
                        className="bg-red-500 text-white p-1 rounded shadow-xs hover:bg-red-600 cursor-pointer"
                        title="Delete Vehicle"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                  )}
                </div>

                <div className="p-5 flex-grow flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-display font-bold text-lg text-on-background">
                        {vehicle.name}
                      </h3>
                      <span className="bg-primary/5 text-primary text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                        {vehicle.category}
                      </span>
                    </div>
                    <p className="text-xs text-on-surface-variant line-clamp-2 leading-relaxed mb-4">
                      {vehicle.overview}
                    </p>

                    {/* Features list */}
                    <div className="grid grid-cols-2 gap-2 text-[10px] text-on-surface-variant font-medium border-t border-surface-container/60 pt-3 mb-4">
                      <div className="flex items-center gap-1">
                        <Check className="h-3 w-3 text-emerald-600" />
                        {vehicle.ac ? "AC Coach" : "Non-AC"}
                      </div>
                      <div className="flex items-center gap-1">
                        <Check className="h-3 w-3 text-emerald-600" />
                        {vehicle.driverIncluded ? "With Driver" : "Self Drive"}
                      </div>
                      <div className="flex items-center gap-1 col-span-2">
                        <Check className="h-3 w-3 text-emerald-600" />
                        <span className="line-clamp-1">{vehicle.luggage}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between border-t border-surface-container/60 pt-3 mb-4">
                      <span className="text-[10px] text-on-surface-variant uppercase tracking-wider font-bold">
                        Rates starting
                      </span>
                      <span className="text-base font-bold text-primary">
                        ₹{vehicle.startingPrice.toLocaleString()}{" "}
                        <span className="text-[10px] font-normal text-on-surface-variant">
                          / {vehicle.priceUnit}
                        </span>
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <Link
                        href={`/fleet/${vehicle.id}`}
                        className="bg-primary/5 hover:bg-primary hover:text-white text-primary text-center py-2 rounded-full font-bold text-xs transition-all duration-200"
                      >
                        VIEW DETAIL
                      </Link>
                      <a
                        href={`https://wa.me/${businessConfig.phoneRaw}?text=${encodeURIComponent(`Hello SMS Tours and Travels, I would like to enquire about renting ${vehicle.name} (${vehicle.id}).`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-secondary hover:bg-secondary/90 text-white text-center py-2 rounded-full font-bold text-xs transition-all duration-200 flex items-center justify-center gap-1"
                      >
                        GET QUOTE
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. POPULAR PACKAGES */}
      <section className="py-20 px-margin-mobile md:px-margin-desktop bg-transparent">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 md:mb-12">
            <div>
              <span className="text-xs font-bold text-secondary uppercase tracking-wider block mb-2">
                Memorable Packages
              </span>
              <h2 className="font-display text-3xl font-bold text-primary">
                Popular Tour Packages
              </h2>
            </div>

            <div className="flex items-center gap-2.5 mt-3 md:mt-0 flex-wrap">
              {isAdmin && (
                <button
                  onClick={() => setIsAddPackageOpen(true)}
                  className="bg-primary hover:bg-primary/95 text-white text-xs font-bold px-3.5 py-1.5 rounded-xl flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Tour Package
                </button>
              )}
              <Link
                href="/packages"
                className="text-sm font-semibold text-primary hover:text-secondary transition-colors flex items-center gap-1 group self-start md:self-auto"
              >
                View All Tour Packages
                <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Bento Grid Showcase matching reference design */}
          <div className="grid grid-cols-2 md:grid-cols-12 gap-3.5 sm:gap-5">
            {/* Top 2 Wide Feature Cards */}
            {packages.slice(0, 2).map((pkg) => {
              const img =
                pkg.gallery?.[0] ||
                pkg.itinerary?.[0]?.image ||
                "/images/fleet/innova-crysta.jpg";
              return (
                <Link
                  key={pkg.id}
                  href={`/packages/${pkg.id}`}
                  className="col-span-2 md:col-span-6 relative h-[215px] sm:h-[260px] md:h-[280px] rounded-2xl overflow-hidden group shadow-md hover:shadow-xl transition-all duration-300 text-left block"
                >
                  <img
                    src={img}
                    alt={pkg.name}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  {/* Gradient scrim for crisp top-left text */}
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-950/75 via-slate-950/35 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-b from-slate-950/50 via-transparent to-transparent" />

                  <div className="relative z-10 p-5 sm:p-7 flex flex-col items-start justify-start h-full max-w-[85%]">
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-white leading-tight drop-shadow-sm">
                      {pkg.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-white/90 font-medium mt-1 line-clamp-1 drop-shadow-xs">
                      {pkg.duration} • {pkg.summary}
                    </p>
                    <p className="text-xs sm:text-sm font-bold text-white mt-1.5 drop-shadow-xs">
                      Starting at ₹{pkg.startingPrice.toLocaleString()}
                    </p>

                    <span className="mt-3.5 bg-white group-hover:bg-secondary text-slate-900 group-hover:text-white px-4 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 shadow-sm transition-colors duration-200">
                      View More
                      <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.5]" />
                    </span>
                  </div>
                </Link>
              );
            })}

            {/* Bottom Compact Cards (2 side-by-side on mobile, 4 across on desktop) */}
            {packages.slice(2, 6).map((pkg, idx) => {
              const img =
                pkg.gallery?.[0] ||
                pkg.itinerary?.[0]?.image ||
                "/images/fleet/innova-crysta.jpg";
              return (
                <Link
                  key={pkg.id}
                  href={`/packages/${pkg.id}`}
                  className={`col-span-1 md:col-span-3 relative h-[230px] sm:h-[260px] rounded-2xl overflow-hidden group shadow-md hover:shadow-xl transition-all duration-300 text-left ${
                    idx >= 2 ? "hidden md:block" : "block"
                  }`}
                >
                  <img
                    src={img}
                    alt={pkg.name}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  {/* Gradient scrim for top text */}
                  <div className="absolute inset-0 bg-gradient-to-b from-slate-950/75 via-slate-950/30 to-transparent" />

                  <div className="relative z-10 p-4 sm:p-5 flex flex-col items-start justify-start h-full">
                    <h3 className="font-display font-bold text-base sm:text-lg text-white leading-snug line-clamp-1 drop-shadow-sm">
                      {pkg.name}
                    </h3>
                    <p className="text-[11px] sm:text-xs text-white/90 font-medium mt-0.5 line-clamp-2 drop-shadow-xs">
                      {pkg.duration}
                    </p>
                    <p className="text-[11px] sm:text-xs font-bold text-white mt-1.5 drop-shadow-xs">
                      Starting @ ₹{pkg.startingPrice.toLocaleString()}
                    </p>

                    <span className="mt-3 w-9 h-9 rounded-full bg-primary group-hover:bg-secondary text-white flex items-center justify-center shadow-md transition-all duration-200 group-hover:scale-110">
                      <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Centered Explore More Button below */}
          <div className="mt-8 sm:mt-10 flex justify-center">
            <Link
              href="/packages"
              className="bg-primary hover:bg-primary/95 text-white font-semibold px-7 py-2.5 rounded-full text-xs sm:text-sm shadow-md hover:shadow-lg transition-all duration-200 flex items-center gap-1.5 hover:-translate-y-0.5"
            >
              Explore More
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Admin In-Place Package Quick Management Bar */}
          {isAdmin && packages.length > 0 && (
            <div className="mt-8 pt-6 border-t border-slate-200/80">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Admin In-Place Package Controls ({packages.length} active packages)
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {packages.map((pkg) => (
                  <div
                    key={pkg.id}
                    className="p-3 bg-white rounded-xl border border-slate-200 flex items-center justify-between shadow-xs"
                  >
                    <div className="flex items-center gap-2.5 overflow-hidden">
                      <img
                        src={pkg.gallery?.[0] || pkg.itinerary?.[0]?.image || "/images/fleet/innova-crysta.jpg"}
                        alt={pkg.name}
                        className="w-10 h-10 rounded-lg object-cover shrink-0"
                      />
                      <div className="overflow-hidden">
                        <h4 className="font-bold text-xs text-slate-900 truncate">
                          {pkg.name}
                        </h4>
                        <span className="text-[10px] text-slate-500 block truncate">
                          ₹{pkg.startingPrice} • {pkg.duration}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        if (confirm(`Delete package "${pkg.name}"?`)) {
                          deletePackage(pkg.id);
                        }
                      }}
                      className="text-slate-400 hover:text-red-500 p-1.5 rounded hover:bg-red-50 transition-colors cursor-pointer shrink-0"
                      title="Delete package"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 11. WHY CUSTOMERS LOVE US + COMPACT 2-ROW TESTIMONIALS MARQUEE */}
      <section className="py-14 sm:py-16 overflow-hidden bg-gradient-to-b from-[#fdf3ec] via-[#fdf6f1] to-transparent w-full">
        {/* Top Editorial Stats Header matching reference */}
        <div className="text-center mb-10 px-4 sm:px-6 md:px-margin-desktop max-w-4xl mx-auto">
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-[#7c3e12] leading-tight mb-7 sm:mb-9">
            Why Customers Love <br className="sm:hidden" /> SMS Tours &amp; Travels
          </h2>

          <div className="grid grid-cols-4 divide-x divide-[#dcc0ac] max-w-2xl mx-auto items-center">
            <div className="px-2 sm:px-5">
              <div className="text-xl sm:text-3xl font-bold text-[#8a4513] tracking-tight">
                10+
              </div>
              <div className="text-[10px] sm:text-xs text-[#5c3d28] font-medium leading-tight mt-1">
                Years of <br className="sm:hidden" /> Legacy
              </div>
            </div>
            <div className="px-2 sm:px-5">
              <div className="text-xl sm:text-3xl font-bold text-[#8a4513] tracking-tight">
                4,000+
              </div>
              <div className="text-[10px] sm:text-xs text-[#5c3d28] font-medium leading-tight mt-1">
                Tours
              </div>
            </div>
            <div className="px-2 sm:px-5">
              <div className="text-xl sm:text-3xl font-bold text-[#8a4513] tracking-tight">
                10K+
              </div>
              <div className="text-[10px] sm:text-xs text-[#5c3d28] font-medium leading-tight mt-1">
                Happy <br className="sm:hidden" /> Travelers
              </div>
            </div>
            <div className="px-2 sm:px-5">
              <div className="text-xl sm:text-3xl font-bold text-[#8a4513] tracking-tight">
                39+
              </div>
              <div className="text-[10px] sm:text-xs text-[#5c3d28] font-medium leading-tight mt-1">
                Fleet <br className="sm:hidden" /> Vehicles
              </div>
            </div>
          </div>
        </div>

        {/* 2 Compact Running Testimonial Lanes */}
        <div className="flex flex-col gap-3.5 w-full select-none">
          {/* Lane 1: Right to Left */}
          <div className="flex overflow-hidden w-full">
            <div className="animate-marquee-left flex gap-3.5 py-1.5">
              {[...testimonials.slice(0, 6), ...testimonials.slice(0, 6)].map((t, idx) => (
                <div
                  key={`l1-${idx}`}
                  className="bg-white/95 w-[235px] sm:w-[275px] p-3.5 sm:p-4 rounded-xl border border-amber-900/10 shadow-[0_4px_16px_rgba(0,0,0,0.03)] flex flex-col justify-between shrink-0"
                >
                  <div>
                    <div className="flex items-center gap-0.5 text-amber-500 mb-2">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} className="h-3 w-3 fill-amber-500" />
                      ))}
                    </div>
                    <p className="text-[11px] sm:text-xs text-slate-600 italic leading-relaxed line-clamp-3 mb-2.5">
                      "{t.review}"
                    </p>
                  </div>
                  <div className="border-t border-slate-100 pt-2">
                    <h4 className="font-display font-bold text-xs text-slate-900 leading-tight">
                      {t.name}
                    </h4>
                    <p className="text-[10px] text-slate-500 font-medium mt-0.5">
                      {t.location} &bull; {t.tripType}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Lane 2: Left to Right */}
          <div className="flex overflow-hidden w-full">
            <div className="animate-marquee-right flex gap-3.5 py-1.5">
              {[...testimonials.slice(6, 12), ...testimonials.slice(6, 12)].map((t, idx) => (
                <div
                  key={`l2-${idx}`}
                  className="bg-white/95 w-[235px] sm:w-[275px] p-3.5 sm:p-4 rounded-xl border border-amber-900/10 shadow-[0_4px_16px_rgba(0,0,0,0.03)] flex flex-col justify-between shrink-0"
                >
                  <div>
                    <div className="flex items-center gap-0.5 text-amber-500 mb-2">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} className="h-3 w-3 fill-amber-500" />
                      ))}
                    </div>
                    <p className="text-[11px] sm:text-xs text-slate-600 italic leading-relaxed line-clamp-3 mb-2.5">
                      "{t.review}"
                    </p>
                  </div>
                  <div className="border-t border-slate-100 pt-2">
                    <h4 className="font-display font-bold text-xs text-slate-900 leading-tight">
                      {t.name}
                    </h4>
                    <p className="text-[10px] text-slate-500 font-medium mt-0.5">
                      {t.location} &bull; {t.tripType}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 13. FAQ SECTION */}
      <section className="py-20 px-margin-mobile md:px-margin-desktop bg-transparent max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-xs font-bold text-secondary uppercase tracking-wider block mb-2">
            Got Questions?
          </span>
          <h2 className="font-display text-3xl font-bold text-primary">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="flex flex-col gap-4">
          {faqs.map((faq, index) => {
            const isOpen = activeFAQIndex === index;
            return (
              <div
                key={index}
                className="bg-white border border-surface-container-highest/60 rounded-lg overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => setActiveFAQIndex(isOpen ? null : index)}
                  className="w-full text-left px-5 py-4 flex items-center justify-between font-display font-semibold text-sm sm:text-base text-on-background hover:bg-surface-container-low transition-colors"
                >
                  {faq.question}
                  <ChevronDown
                    className={`h-5 w-5 text-primary transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-on-surface-variant leading-relaxed font-sans border-t border-surface-container/40">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* 14. FINAL CTA */}
      <section className="relative py-20 px-margin-mobile md:px-margin-desktop text-center text-white overflow-hidden bg-primary">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-primary/80 z-10"></div>
          <img
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDhABxPL40PmI6oLg8XaGJmwts2aD2HeiW3Z8StSEaYizHAVSYL2gOZ7Y33tVhDNFip0CSbg_fGvh3cHoHCea_YWTSLEzEGu5-EIjIPfGfE8mvUstR8e7HBlg0Ryb_mHEV-sX20SY9ZaCqfou36bFl1PPsp0FLewV3akNT7kVj1MypPXGOsvFHX7ClqVPn8F9vD_Ib-Q_2BxGXZ2LIkZZHw_D3BUHrPxOzCuOGcy4MAKH5qeHN5nLQV"
            alt="Cinematic sweeping highway view of Rameswaram Pamban Bridge"
          />
        </div>

        <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
          <span className="text-xs font-bold text-secondary uppercase tracking-wider block mb-2">
            Ready for Your Next Journey?
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Tell us where you want to go. <br className="hidden sm:inline" />{" "}
            We'll take care of the rest.
          </h2>
          <p className="text-xs sm:text-sm text-[#ebe1d6]/80 leading-relaxed mb-8 max-w-lg">
            Enjoy premium tourist guides, top hotel selections, and professional
            drivers waiting at your pickup. Let's make travel simple.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Magnetic>
              <Link
                href="/contact"
                className="bg-secondary hover:bg-secondary/90 text-white font-semibold px-8 py-3 rounded-full text-xs shadow-sm hover:shadow transition-colors"
              >
                PLAN MY TRIP
              </Link>
            </Magnetic>
            <Link
              href="/packages"
              className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-8 py-3 rounded-full text-xs transition-colors"
            >
              EXPLORE PACKAGES
            </Link>
          </div>
        </div>
      </section>

      {/* 15. GLASSMORPHIC CONTACT US SECTION DIRECTLY ABOVE FOOTER */}
      <ContactGlassSection />

      {/* ======================================================== */}
      {/* IN-PLACE ADMIN MODALS SUITE (Direct Live Editing)        */}
      {/* ======================================================== */}
      {serviceImageModalIndex !== null && services[serviceImageModalIndex] && (
        <ImageUploadModal
          isOpen={true}
          onClose={() => setServiceImageModalIndex(null)}
          title={`Change Photo for "${services[serviceImageModalIndex].title}"`}
          currentImage={services[serviceImageModalIndex].image}
          onSave={async (url) => {
            await updateServiceImage(serviceImageModalIndex, url);
            setServiceImageModalIndex(null);
          }}
        />
      )}

      {vehicleImageModalItem && (
        <ImageUploadModal
          isOpen={true}
          onClose={() => setVehicleImageModalItem(null)}
          title={`Change Photo for "${vehicleImageModalItem.name}"`}
          currentImage={vehicleImageModalItem.image}
          onSave={async (url) => {
            await updateVehicle(vehicleImageModalItem.id, {
              image: url,
              gallery: [url],
            });
            setVehicleImageModalItem(null);
          }}
        />
      )}

      {/* Add Service Box Modal */}
      <AddServiceModal
        isOpen={isAddServiceOpen}
        onClose={() => setIsAddServiceOpen(false)}
      />

      {/* Add Destination Photo Modal */}
      <AddDestinationModal
        isOpen={isAddDestOpen}
        onClose={() => setIsAddDestOpen(false)}
      />

      {/* Manage Destination Photos & Delete Modal */}
      <ManageDestinationsModal
        isOpen={isManageDestOpen}
        onClose={() => setIsManageDestOpen(false)}
        onOpenAdd={() => setIsAddDestOpen(true)}
      />

      {/* Add Fleet Category Modal */}
      <AddCategoryModal
        isOpen={isAddCategoryOpen}
        onClose={() => setIsAddCategoryOpen(false)}
      />

      {/* Add Fleet Vehicle Modal */}
      <AddVehicleModal
        isOpen={isAddVehicleOpen}
        onClose={() => setIsAddVehicleOpen(false)}
        defaultCategory={activeFleetCategory}
      />

      {/* Add Tour Package Modal */}
      <AddPackageModal
        isOpen={isAddPackageOpen}
        onClose={() => setIsAddPackageOpen(false)}
      />
    </div>
  );
}
