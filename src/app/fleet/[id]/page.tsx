import { notFound } from "next/navigation";
import Link from "next/link";
import { Check, ArrowRight, MessageSquare, Tag, Users, ShieldCheck, Sparkles, MapPin, Phone } from "lucide-react";
import { fleet, Vehicle } from "@/data/fleet";
import { businessConfig } from "@/data/config";

interface VehiclePageProps {
  params: Promise<{ id: string }> | { id: string };
}

export default async function VehicleDetail({ params }: VehiclePageProps) {
  const resolvedParams = await params;
  const { id } = resolvedParams;

  const vehicle = fleet.find((v) => v.id.toLowerCase() === id.toLowerCase());
  if (!vehicle) {
    notFound();
  }

  // Pre-filled WhatsApp message matching Section 10
  const whatsappMsg = `Hello ${businessConfig.name},\n` +
    `I would like to enquire about vehicle rental.\n\n` +
    `Vehicle: ${vehicle.name}\n` +
    `Vehicle ID: ${vehicle.id}\n` +
    `Capacity: ${vehicle.capacityLabel}\n` +
    `AC Preference: ${vehicle.acType}\n` +
    `Pickup Location: Pallikaranai, Chennai\n` +
    `Destination: \n` +
    `Travel Date: \n` +
    `Number of Passengers: \n` +
    `Trip Type: Outstation Tour\n\n` +
    `Please share the availability and quotation.`;

  const whatsappBookingUrl = `https://wa.me/${businessConfig.phoneRaw}?text=${encodeURIComponent(whatsappMsg)}`;

  // Find related vehicles from same category
  const relatedVehicles = fleet
    .filter((v) => v.id !== vehicle.id && v.category === vehicle.category)
    .slice(0, 3);

  return (
    <div className="pt-20 min-h-screen">
      {/* 1. HERO BANNER */}
      <section className="relative min-h-[380px] sm:min-h-[440px] md:h-[55vh] flex items-end">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent z-10"></div>
          <img
            className="w-full h-full object-cover"
            src={vehicle.image}
            alt={vehicle.name}
          />
        </div>

        <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-margin-desktop pb-8 sm:pb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 text-white">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2.5 sm:mb-3">
              <span className="bg-secondary text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                {vehicle.category}
              </span>
              <span className="bg-black/60 text-amber-300 font-mono text-[10px] font-bold px-2 py-0.5 rounded">
                ID: {vehicle.id}
              </span>
              {vehicle.specialLuxury && (
                <span className="bg-amber-500 text-slate-950 text-[10px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                  <Sparkles className="h-3 w-3" /> Special Luxury
                </span>
              )}
            </div>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-2 tracking-tight">
              {vehicle.name}
            </h1>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs font-semibold text-slate-200">
              <span className="flex items-center gap-1.5">
                <Users className="h-4.5 w-4.5 text-secondary-container" /> {vehicle.capacityLabel}
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="h-4.5 w-4.5 text-secondary-container" /> {vehicle.acType === "Both" ? "AC / Non-AC" : vehicle.acType}
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="h-4.5 w-4.5 text-secondary-container" /> Chauffeur Driven
              </span>
            </div>
          </div>

          <div className="glass-panel p-4 sm:p-5 rounded-2xl border border-white/20 text-on-background flex flex-col items-start w-full md:w-auto shadow-md">
            <span className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">Tariff Rate</span>
            <div className="text-2xl sm:text-3xl font-extrabold text-primary mb-3">
              {vehicle.dayRent
                ? `₹${vehicle.dayRent.toLocaleString()} / day`
                : vehicle.ratePerKm
                ? `From ₹${vehicle.ratePerKm.NonAC ?? vehicle.ratePerKm.AC} / km`
                : "Quote on Request"}
            </div>
            <div className="grid grid-cols-2 gap-2 w-full">
              <Link
                href="/contact"
                className="bg-primary hover:bg-primary/90 text-white text-center py-2.5 px-4 rounded-full font-bold text-xs shadow transition-all duration-200"
              >
                BOOK NOW
              </Link>
              <a
                href={whatsappBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#00c655] hover:bg-[#00b54d] text-white text-center py-2.5 px-4 rounded-full font-bold text-xs flex items-center justify-center gap-1 transition-all duration-200"
              >
                <MessageSquare className="h-3.5 w-3.5" />
                WHATSAPP
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. VEHICLE DETAILS CANVAS */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-margin-desktop py-12 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        {/* Left Column: Overview, Rates, Features */}
        <div className="lg:col-span-8 flex flex-col gap-10">
          {/* Overview */}
          <section>
            <h2 className="font-display text-2xl font-bold text-primary mb-3">Vehicle Overview</h2>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              {vehicle.overview}
            </p>
          </section>

          {/* Pricing Terms & Notes */}
          <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
            <div className="bg-primary text-white p-4 font-display font-bold text-base flex items-center gap-2">
              <Tag className="h-5 w-5 text-secondary-container" />
              Tariff & Pricing Notes
            </div>
            <div className="p-5 flex flex-col gap-3 text-xs sm:text-sm">
              <ul className="flex flex-col gap-2">
                {vehicle.pricingNotes.map((note, i) => (
                  <li key={i} className="flex items-start gap-2 text-slate-700">
                    <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
              <div className="border-t border-slate-100 pt-3 text-[11px] text-slate-500 italic">
                Final rental quotation, availability, applicable minimum distance, driver charges, tolls, parking, permits, and taxes will be confirmed during enquiry by SMS Tours and Travels.
              </div>
            </div>
          </section>

          {/* Amenities & Features */}
          <section>
            <h2 className="font-display text-2xl font-bold text-primary mb-4">Confirmed Amenities & Cabin Features</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {vehicle.amenities.map((amenity, i) => (
                <div key={i} className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-xs flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span className="text-xs sm:text-sm text-slate-800 font-medium">{amenity}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Suitable Journeys */}
          <section>
            <h2 className="font-display text-xl font-bold text-primary mb-3">Best Suited Trips</h2>
            <div className="flex flex-wrap gap-2">
              {vehicle.suitableFor.map((trip, i) => (
                <span key={i} className="bg-primary/5 text-primary border border-primary/20 text-xs font-semibold px-3 py-1.5 rounded-full">
                  {trip}
                </span>
              ))}
            </div>
          </section>
        </div>

        {/* Right Sidebar: Quick Enquiry Card */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="glass-card-light rounded-3xl p-6 border border-white/70 shadow-xl">
            <h3 className="font-display font-bold text-xl text-primary mb-2">Book This Vehicle</h3>
            <p className="text-xs text-slate-600 leading-relaxed mb-5">
              Contact SMS Tours and Travels dispatch desk directly on WhatsApp or telephone for instant dates verification.
            </p>

            <div className="flex flex-col gap-3">
              <a
                href={whatsappBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#00c655] hover:bg-[#00b54d] text-white font-bold py-3 px-5 rounded-full text-xs flex items-center justify-center gap-2 shadow-md transition-all"
              >
                <MessageSquare className="h-4 w-4" />
                <span>Instant WhatsApp Quote</span>
              </a>
              <a
                href={`tel:${businessConfig.phoneRaw}`}
                className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-3 px-5 rounded-full text-xs flex items-center justify-center gap-2 transition-all"
              >
                <Phone className="h-4 w-4" />
                <span>Call +91 7092101640</span>
              </a>
            </div>

            <div className="mt-6 border-t border-slate-200 pt-4 text-[11px] text-slate-500">
              <strong className="block text-slate-900 mb-1">Office Location:</strong>
              {businessConfig.address}
            </div>
          </div>

          {/* Related Vehicles */}
          {relatedVehicles.length > 0 && (
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
              <h4 className="font-display font-bold text-base text-primary mb-4">
                Other {vehicle.category}
              </h4>
              <div className="flex flex-col gap-4">
                {relatedVehicles.map((rel) => (
                  <Link
                    key={rel.id}
                    href={`/fleet/${rel.id}`}
                    className="flex items-center gap-3 group"
                  >
                    <div className="w-16 h-12 rounded-lg overflow-hidden bg-slate-900 shrink-0">
                      <img
                        src={rel.image}
                        alt={rel.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <div>
                      <h5 className="font-bold text-xs text-slate-900 group-hover:text-primary transition-colors line-clamp-1">
                        {rel.name}
                      </h5>
                      <span className="text-[10px] text-slate-500">
                        {rel.capacityLabel} • {rel.acType}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
