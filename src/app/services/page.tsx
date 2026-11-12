"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check, ArrowRight, MessageSquare, Compass, ShieldCheck, MapPin } from "lucide-react";
import { services } from "@/data/services";
import ParallaxHeader from "@/components/ParallaxHeader";
import Magnetic from "@/components/Magnetic";
import { businessConfig } from "@/data/config";

export default function Services() {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <div className="pt-24 min-h-screen">
      {/* Page Header */}
      <ParallaxHeader
        imageSrc="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80"
        imageAlt="SMS Tours and Travels vehicles"
        category="SMS TOURS AND TRAVELS • PALLIKARANAI, CHENNAI"
        title="Our Travel & Rental Services"
        description="From luxury wedding convoys, Sabarimala yatras, and corporate retreats to airport transfers, school/college industrial visits, and holiday tour packages, we deliver reliable journeys across Tamil Nadu, Kerala, and Karnataka."
      />

      {/* Alternating Services Layout */}
      <section className="py-12 sm:py-20 px-4 sm:px-6 md:px-margin-desktop max-w-7xl mx-auto flex flex-col gap-12 sm:gap-20">
        {services.map((service, idx) => {
          const isEven = idx % 2 === 0;
          const whatsappMsg = `Hello ${businessConfig.name},\nI would like to enquire about your service: "${service.title}".\nPlease share vehicle options, availability, and pricing quotation.`;
          const whatsappUrl = `https://wa.me/${businessConfig.phoneRaw}?text=${encodeURIComponent(whatsappMsg)}`;

          return (
            <motion.div
              key={service.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeIn}
              className={`flex flex-col lg:flex-row items-center gap-8 sm:gap-12 border-b border-surface-container-highest/30 pb-12 sm:pb-20 last:border-b-0 last:pb-0 ${
                isEven ? "" : "lg:flex-row-reverse"
              }`}
            >
              {/* Image Block */}
              <div className="w-full lg:w-1/2 h-[240px] sm:h-[340px] rounded-3xl overflow-hidden relative shadow-md border border-surface-container-highest/60 group">
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 text-white">
                  <span className="text-[11px] font-bold text-amber-300 uppercase tracking-wider block">
                    SMS TOURS AND TRAVELS
                  </span>
                  <h3 className="font-display font-bold text-lg sm:text-xl drop-shadow">
                    {service.title}
                  </h3>
                </div>
              </div>

              {/* Text Block */}
              <div className="w-full lg:w-1/2 flex flex-col items-start">
                <div className="bg-primary/5 text-primary p-2.5 sm:p-3 rounded-2xl mb-3 sm:mb-4">
                  <Compass className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-primary mb-3 sm:mb-4">
                  {service.title}
                </h2>
                <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed mb-4 sm:mb-5">
                  {service.description}
                </p>

                {/* Popular Destinations Tags */}
                {service.destinations && (
                  <div className="mb-5 flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] font-bold text-slate-500 flex items-center gap-1 mr-1">
                      <MapPin className="h-3 w-3 text-secondary" /> Popular Routes:
                    </span>
                    {service.destinations.map((dest, i) => (
                      <span
                        key={i}
                        className="bg-slate-100 text-slate-700 text-[10px] font-semibold px-2.5 py-0.5 rounded-full"
                      >
                        {dest}
                      </span>
                    ))}
                  </div>
                )}

                {/* Features checklist */}
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-on-surface font-semibold mb-6 w-full">
                  {service.features.map((feat, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <Check className="h-4.5 w-4.5 text-emerald-600 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-3">
                  <Magnetic>
                    <Link
                      href="/contact"
                      className="bg-primary hover:bg-primary/90 text-white font-semibold py-2.5 px-6 rounded-full text-xs shadow-md transition-all duration-200 hover-glow flex items-center gap-1.5"
                    >
                      <span>Custom Quote</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Magnetic>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#00c655] hover:bg-[#00b54d] text-white font-semibold py-2.5 px-6 rounded-full text-xs flex items-center justify-center gap-1.5 shadow-sm transition-colors"
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>WhatsApp Enquiry</span>
                  </a>
                </div>
              </div>
            </motion.div>
          );
        })}
      </section>

      {/* Trust guarantees banner */}
      <section className="bg-surface-container-low py-16 sm:py-20 px-4 sm:px-6 md:px-margin-desktop">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center gap-4">
          <ShieldCheck className="h-10 w-10 text-primary mb-1" />
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-primary">
            Need a Multi-Vehicle Fleet Combination?
          </h2>
          <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed max-w-xl">
            For mega wedding convoys, temple pilgrim groups, or multi-day corporate tours, our dispatch team in Pallikaranai, Chennai coordinates custom multi-vehicle deployments.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-2">
            <Link
              href="/contact"
              className="bg-secondary hover:bg-secondary/90 text-white font-semibold px-8 py-3 rounded-full text-xs shadow"
            >
              PLAN CUSTOM ITINERARY
            </Link>
            <a
              href={businessConfig.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#00c655] hover:bg-[#00b54d] text-white font-semibold px-8 py-3 rounded-full text-xs shadow flex items-center gap-2"
            >
              <MessageSquare className="h-4 w-4" />
              <span>CHAT ON WHATSAPP</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
