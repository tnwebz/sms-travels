import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import PhoneEntranceModal from "@/components/PhoneEntranceModal";
import { AdminProvider } from "@/context/AdminContext";
import AdminPasswordModal from "@/components/admin/AdminPasswordModal";
import AdminFloatingBar from "@/components/admin/AdminFloatingBar";
import LeadsDrawer from "@/components/admin/LeadsDrawer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SMS Tours and Travels | Bus Rental & Tempo Traveller in Pallikaranai, Chennai",
  description: "SMS Tours and Travels offers 39 rental vehicles in Pallikaranai, Chennai. Luxury 54-seater AC buses, 20-30 seat mini coaches, Tempo Travellers, and premium SUVs for weddings, pilgrimages, Sabarimala, and outstation tours.",
  keywords: [
    "Bus Rental in Pallikaranai",
    "Bus Rental in Chennai",
    "AC Bus Rental Chennai",
    "Non-AC Bus Rental Chennai",
    "Tempo Traveller Rental Chennai",
    "Mini Bus Rental Chennai",
    "Wedding Bus Rental Chennai",
    "Sabarimala Bus Rental Chennai",
    "Corporate Bus Rental Chennai",
    "School Tour Bus Rental Chennai",
    "SMS Tours and Travels Pallikaranai",
    "Innova Crysta Rental Chennai"
  ].join(", "),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${playfair.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col font-sans bg-background text-on-background selection:bg-primary-container/20 selection:text-primary">
        <AdminProvider>
          <Navbar />
          <main className="flex-grow flex flex-col">{children}</main>
          <Footer />
          <WhatsAppButton />
          
          {/* Customer Phone Entrance Capture */}
          <PhoneEntranceModal />

          {/* Secret Admin Suite (Triggered by triple-tapping logo) */}
          <AdminPasswordModal />
          <AdminFloatingBar />
          <LeadsDrawer />
        </AdminProvider>
      </body>
    </html>
  );
}
