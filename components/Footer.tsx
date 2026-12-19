import React from "react";
import Link from "next/link";
import { CalendarClock, MapPin, Phone, ToothbrushSparkles } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#171723] text-[#CBC9CE]">
      <div className="max-w-[1290px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 lg:pt-14 pb-28 md:pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Column 1: Clinic & Contact */}
          <div className="lg:col-span-5 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3 rounded-sm">
              <span className="w-9 h-9 rounded-sm bg-[#232333] text-white flex items-center justify-center shrink-0">
                <ToothbrushSparkles className="w-4 h-4 text-[#35B8C0]" aria-hidden="true" />
              </span>
              <span className="text-xl font-medium tracking-tight text-white font-display">
                Sai Dental Clinic
              </span>
            </Link>

            <p className="text-sm text-[#CBC9CE] leading-relaxed max-w-md">
              Single-sitting root canals, clear aligners, dental implants, and routine family care in Indiranagar, Bengaluru.
            </p>

            <div className="pt-1 text-sm text-[#CBC9CE] space-y-2.5">
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#35B8C0] shrink-0" aria-hidden="true" />
                <a href="tel:+919800000000" className="text-white hover:text-[#35B8C0] underline underline-offset-4">
                  +91 98000 00000
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <CalendarClock className="w-4 h-4 text-[#35B8C0] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Mon–Sat 09:30 AM – 08:30 PM &middot; Sun 10:00 AM – 01:30 PM
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#35B8C0] shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href="https://maps.google.com/?q=12th+Main+Road,+Indiranagar,+Bengaluru+560038"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white underline underline-offset-4"
                >
                  12th Main Road, Indiranagar, Bengaluru 560038
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Treatments */}
          <div className="lg:col-span-3 space-y-3">
            <span className="text-sm font-medium text-white block">
              Treatments
            </span>
            <ul className="space-y-2.5 text-sm text-[#CBC9CE]">
              <li>
                <Link href="/treatments/painless-root-canal" className="hover:text-white transition-colors">
                  Painless Root Canal
                </Link>
              </li>
              <li>
                <Link href="/treatments/invisible-clear-aligners" className="hover:text-white transition-colors">
                  Invisible Clear Aligners
                </Link>
              </li>
              <li>
                <Link href="/treatments/dental-implants" className="hover:text-white transition-colors">
                  Dental Implants
                </Link>
              </li>
              <li>
                <Link href="/treatments/teeth-whitening" className="hover:text-white transition-colors">
                  Teeth Whitening
                </Link>
              </li>
              <li>
                <Link href="/treatments/porcelain-veneers" className="hover:text-white transition-colors">
                  Porcelain Veneers
                </Link>
              </li>
              <li>
                <Link href="/treatments/preventive-care" className="hover:text-white transition-colors">
                  Preventive Care
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Demo Notice */}
          <div className="lg:col-span-4 space-y-3">
            <span className="text-sm font-medium text-white block">
              Preview notice
            </span>
            <div className="text-sm text-[#CBC9CE] space-y-2.5 leading-relaxed max-w-sm">
              <p>
                Demo build for Sai Dental Clinic. Credentials, schedules, and sample reviews are placeholders for preview.
              </p>
              <p className="text-[#CBC9CE]/85 text-[13px]">
                For severe dental pain or trauma, call +91 98000 00000 or visit the nearest emergency facility.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-[#CBC9CE]/80">
          <p>&copy; 2026 Sai Dental Clinic &amp; Implant Centre</p>
          <Link href="/admin" className="text-[#CBC9CE] hover:text-white underline underline-offset-4 py-1">
            Staff Portal
          </Link>
        </div>
      </div>
    </footer>
  );
}
