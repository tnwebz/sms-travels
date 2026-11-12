"use client";

import Link from "next/link";
import { ShieldCheck, HelpCircle, Phone, MessageSquare } from "lucide-react";
import ParallaxHeader from "@/components/ParallaxHeader";
import FleetSection from "@/components/fleet/FleetSection";
import { businessConfig } from "@/data/config";

export default function Fleet() {
  return (
    <div className="pt-24 min-h-screen">
      {/* Page Header */}
      <ParallaxHeader
        imageSrc="/images/fleet/bharatbenz-bus.jpg"
        imageAlt="SMS Tours and Travels fleet showcase"
        category="SMS TOURS AND TRAVELS • PALLIKARANAI, CHENNAI"
        title="Vehicle Rental Fleet"
        description="Explore 39 rental options across luxury large buses, mini-coaches, Tempo Travellers, and premium SUVs with transparent indicative tariffs and professional chauffeurs."
      />

      {/* Main Fleet Section with Categories, Filtering, Modals */}
      <FleetSection showFiltersDrawerDefault={false} />

      {/* Fleet Standards & Guarantees */}
      <section className="bg-surface-container-low py-16 sm:py-20 px-4 sm:px-6 md:px-margin-desktop">
        <div className="max-w-5xl mx-auto text-center">
          <span className="text-xs font-bold text-secondary uppercase tracking-wider block mb-2">
            Quality Standards
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-primary mb-10">
            Our Rental Vehicle Commitments
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 text-left">
            <div className="glass-card-light rounded-2xl p-6 shadow-md border border-white/60 flex items-start gap-4 hover-lift">
              <div className="bg-primary/5 p-2.5 rounded-xl text-primary mt-1 shrink-0">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-base text-on-background mb-1.5">
                  Insured & Permitted
                </h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Every bus, Tempo Traveller, and car carries standard commercial tourist permits, comprehensive insurance, and up-to-date fitness certificates.
                </p>
              </div>
            </div>

            <div className="glass-card-light rounded-2xl p-6 shadow-md border border-white/60 flex items-start gap-4 hover-lift">
              <div className="bg-primary/5 p-2.5 rounded-xl text-primary mt-1 shrink-0">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-base text-on-background mb-1.5">
                  Verified Senior Drivers
                </h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Our chauffeurs bring decades of mountain ghat driving expertise across Ooty, Kodaikanal, Munnar, Sabarimala, and South Indian highways.
                </p>
              </div>
            </div>

            <div className="glass-card-light rounded-2xl p-6 shadow-md border border-white/60 flex items-start gap-4 hover-lift">
              <div className="bg-primary/5 p-2.5 rounded-xl text-primary mt-1 shrink-0">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-base text-on-background mb-1.5">
                  Sanitized & Inspected
                </h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Complete cabin cleaning, AC filter sanitization, tire inspection, and fluid checks before every single dispatch from Pallikaranai, Chennai.
                </p>
              </div>
            </div>
          </div>

          {/* Quick Helpline Strip */}
          <div className="mt-12 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <span className="font-display font-bold text-base text-slate-900 block">
                Need immediate vehicle assistance or urgent dispatch?
              </span>
              <span className="text-xs text-slate-500">
                Call our 24/7 hotline at Pallikaranai, Chennai.
              </span>
            </div>
            <div className="flex items-center gap-3">
              <a
                href={`tel:${businessConfig.phoneRaw}`}
                className="bg-primary hover:bg-primary/90 text-white font-bold py-2.5 px-5 rounded-full text-xs flex items-center gap-2 transition-colors"
              >
                <Phone className="h-4 w-4" />
                <span>{businessConfig.phone}</span>
              </a>
              <a
                href={businessConfig.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#00c655] hover:bg-[#00b54d] text-white font-bold py-2.5 px-5 rounded-full text-xs flex items-center gap-2 transition-colors"
              >
                <MessageSquare className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
