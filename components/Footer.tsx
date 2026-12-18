import React from "react";
import Link from "next/link";
import { CalendarClock, MapPin, Phone, ToothbrushSparkles } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#171723] text-[#CBC9CE]">
      <div className="max-w-[1290px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 lg:pt-16 pb-24 sm:pb-12">
        {/* 3-Column Upper Grid (Ref: S18) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Column 1: Clinic & Contact */}
          <div className="lg:col-span-5 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3 rounded-sm">
              <span className="w-10 h-10 rounded-sm bg-[#1F1F2D] border border-[#34343F] text-white flex items-center justify-center shrink-0">
                <ToothbrushSparkles className="w-5 h-5 text-[#35B8C0]" aria-hidden="true" />
              </span>
              <div>
                <span className="text-xl font-medium tracking-tight text-white font-display block">
                  Sai Dental Clinic
                </span>
                <span className="text-xs text-[#CBC9CE]/80 font-normal block">
                  Multi-Speciality &amp; Implant Centre
                </span>
              </div>
            </Link>

            <p className="text-sm text-[#CBC9CE] leading-relaxed max-w-md">
              Gentle, conservative dentistry crafted for families. Single-sitting root canals, invisible clear aligners, Swiss implants, and smile care under European Class-B sterilization.
            </p>

            <div className="pt-2 text-xs sm:text-sm text-[#CBC9CE] space-y-2.5">
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#35B8C0] shrink-0" aria-hidden="true" />
                <a href="tel:+919800000000" className="text-white hover:text-[#35B8C0] underline">
                  +91 98000 00000
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <CalendarClock className="w-4 h-4 text-[#35B8C0] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Mon–Sat 09:30 AM – 08:30 PM &bull; Sun 10:00 AM – 01:30 PM
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#35B8C0] shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href="https://maps.google.com/?q=12th+Main+Road,+Indiranagar,+Bengaluru+560038"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white underline"
                >
                  12th Main Road, Indiranagar, Bengaluru 560038
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Menu & Core Treatments */}
          <div className="lg:col-span-3 space-y-3">
            <span className="text-xs font-semibold text-white uppercase tracking-wider block">
              Treatments &amp; Menu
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
                  Swiss Dental Implants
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

          {/* Column 3: Demo & Clinical Advisory */}
          <div className="lg:col-span-4 space-y-3">
            <span className="text-xs font-semibold text-white uppercase tracking-wider block">
              Demonstration &amp; Clinical Notice
            </span>
            <div className="p-5 rounded-[14px] bg-[#1F1F2D] border border-[#34343F] text-xs sm:text-sm text-[#CBC9CE] space-y-2 leading-relaxed">
              <p>
                <strong className="text-white">Demo Website:</strong> This website is a demonstration build for Sai Dental Clinic. Credentials, schedules, and sample reviews are placeholders for preview.
              </p>
              <p className="text-[#CBC9CE]/85 text-xs">
                For severe dental pain or trauma, call +91 98000 00000 or visit the nearest emergency facility.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar (Ref: S19) */}
        <div className="mt-12 pt-6 border-t border-[#34343F] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#CBC9CE]/80">
          <p>&copy; 2026 Sai Dental Clinic &amp; Implant Centre. All rights reserved.</p>
          <div className="flex items-center gap-3">
            <span>European Class-B Sterilization Standard</span>
            <span aria-hidden="true">&bull;</span>
            <Link href="/admin" className="text-[#CBC9CE] hover:text-white underline py-1">
              Staff Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
