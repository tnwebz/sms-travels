import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { businessConfig } from "@/data/config";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#090d16] text-[#f9efe4] border-t border-slate-800">
      {/* Upper Footer: Brand info & Core Contact */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-margin-desktop py-12 md:py-16">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8 text-center md:text-left">
          {/* Brand Info */}
          <div className="flex flex-col items-center md:items-start gap-4 max-w-md">
            <Link href="/" className="flex items-center gap-2.5 group text-white">
              <div className="bg-[#f9efe4] text-[#090d16] p-1.5 rounded-full hover:rotate-12 transition-transform duration-300">
                <svg viewBox="0 0 100 100" className="h-6 w-6" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="50" cy="50" r="42" stroke="currentColor" strokeWidth="6" />
                  <line x1="50" y1="8" x2="50" y2="18" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
                  <line x1="50" y1="82" x2="50" y2="92" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
                  <line x1="8" y1="50" x2="18" y2="50" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
                  <line x1="82" y1="50" x2="92" y2="50" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
                  <path d="M48 28 L68 62 L50 54 L32 62 Z" fill="currentColor" />
                  <path d="M50 28 L50 54" stroke="currentColor" strokeWidth="2.5" />
                  <path d="M25 72 C40 64, 60 64, 75 72" stroke="#ffab69" strokeWidth="6" strokeLinecap="round" />
                </svg>
              </div>
              <span className="font-display text-2xl font-bold tracking-tight">
                {businessConfig.name}
              </span>
            </Link>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
              "{businessConfig.tagline}" Reliable vehicle rentals, experienced chauffeurs, and customized tour packages across Tamil Nadu and South India.
            </p>
              <div className="text-xs text-slate-400 flex flex-col gap-1.5">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-secondary shrink-0" />
                  <span>{businessConfig.address} &bull; {businessConfig.hours}</span>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-slate-300 font-semibold pt-1">
                  <a href={`tel:${businessConfig.phoneRaw}`} className="hover:text-white transition-colors">
                    Primary: {businessConfig.phone}
                  </a>
                  <span>&bull;</span>
                  <a href={`tel:${businessConfig.altPhoneRaw}`} className="hover:text-white transition-colors">
                    Alt: {businessConfig.altPhone}
                  </a>
                </div>
              </div>
            </div>

          {/* Quick Contact Bar matching Image 3 (Call, Instagram, Mail, WhatsApp) */}
          <div className="flex flex-col items-center md:items-end gap-3 w-full md:w-auto">
            <span className="text-xs uppercase tracking-widest text-slate-400 font-bold">
              Connect With Us
            </span>
            <div className="flex items-center justify-center gap-6 sm:gap-8 bg-black/60 px-6 py-4 rounded-2xl border border-slate-800 shadow-xl">
              {/* 1. Call (Green) */}
              <a
                href={`tel:${businessConfig.phoneRaw}`}
                className="flex flex-col items-center gap-1.5 group cursor-pointer"
                aria-label="Call Us"
              >
                <div className="w-10 h-10 rounded-full flex items-center justify-center transition-transform group-hover:scale-110">
                  <Phone className="h-6 w-6 text-[#22c55e] stroke-[2.2]" />
                </div>
                <span className="text-[11px] sm:text-xs font-medium text-slate-200 group-hover:text-white transition-colors">
                  Call
                </span>
              </a>

              {/* 2. Instagram (White) */}
              <a
                href={businessConfig.instagramLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-1.5 group cursor-pointer"
                aria-label="Instagram"
              >
                <div className="w-10 h-10 rounded-full flex items-center justify-center transition-transform group-hover:scale-110">
                  <svg
                    viewBox="0 0 24 24"
                    className="w-6 h-6 stroke-white fill-none stroke-[2] stroke-linecap-round stroke-linejoin-round"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </div>
                <span className="text-[11px] sm:text-xs font-medium text-slate-200 group-hover:text-white transition-colors">
                  Instagram
                </span>
              </a>

              {/* 3. Mail (Pink) */}
              <a
                href={`mailto:${businessConfig.email}`}
                className="flex flex-col items-center gap-1.5 group cursor-pointer"
                aria-label="Send Email"
              >
                <div className="w-10 h-10 rounded-full flex items-center justify-center transition-transform group-hover:scale-110">
                  <Mail className="h-6 w-6 text-[#ec4899] stroke-[2.2]" />
                </div>
                <span className="text-[11px] sm:text-xs font-medium text-slate-200 group-hover:text-white transition-colors">
                  Mail
                </span>
              </a>

              {/* 4. WhatsApp (Green) */}
              <a
                href={businessConfig.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-1.5 group cursor-pointer"
                aria-label="WhatsApp"
              >
                <div className="w-10 h-10 rounded-full flex items-center justify-center transition-transform group-hover:scale-110">
                  <svg
                    viewBox="0 0 24 24"
                    className="w-6 h-6 fill-[#22c55e]"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.705 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </div>
                <span className="text-[11px] sm:text-xs font-medium text-slate-200 group-hover:text-white transition-colors">
                  WhatsApp
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer Section: TNWEBZ Development Credit & Copyright */}
      <div className="bg-[#02050b] text-slate-400 py-6 border-t border-slate-900 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-margin-desktop flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
          <p className="text-slate-400 text-xs">
            &copy; {currentYear} {businessConfig.name}. All rights reserved.
          </p>

          <div className="flex items-center gap-2.5">
            <span className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">
              DESIGNED & DEVELOPED BY
            </span>
            <a
              href="https://tnwebz.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-white hover:text-red-400 transition-colors group"
            >
              <div className="w-5 h-5 rounded-full bg-white flex items-center justify-center p-0.5">
                <svg viewBox="0 0 100 100" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                  <path d="M30 30h40v12L42 68h28v12H30V68l28-26H30V30z" fill="#ef4444" />
                </svg>
              </div>
              <span className="font-bold tracking-wider text-xs">TNWEBZ</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
