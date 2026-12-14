import React from "react";
import Link from "next/link";
import { Clock, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary text-secondary border-t border-accent/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand & Overview */}
          <div className="lg:col-span-5 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3 rounded-sm">
              <span className="w-10 h-10 rounded-md bg-accent text-white flex items-center justify-center shadow-soft shrink-0">
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.75}
                    d="M7 4c-2.2 0-4 1.8-4 4 0 3 1.5 6 3 9.5 1 2.3 2.5 3.5 4 3.5 1.5 0 2-1.5 2-3 0-1.5.5-2 2-2s2 .5 2 2c0 1.5.5 3 2 3 1.5 0 3-1.2 4-3.5 1.5-3.5 3-6.5 3-9.5 0-2.2-1.8-4-4-4-2 0-3.5 1.2-5 3C9.5 5.2 9 4 7 4z"
                  />
                </svg>
              </span>
              <div>
                <span className="text-xl font-normal tracking-tight text-white font-display block">
                  Sai Dental Clinic
                </span>
                <span className="text-xs text-secondary/80 font-medium block">
                  Multi-Speciality &amp; Implant Centre
                </span>
              </div>
            </Link>

            <p className="text-sm text-secondary/85 leading-relaxed max-w-md font-normal">
              Gentle, conservative dentistry crafted for families. Offering single-sitting root canals, invisible clear aligners, precision Swiss implants, and smile aesthetics under European Class-B sterilization.
            </p>

            <div className="pt-2 text-xs sm:text-sm text-secondary/90 space-y-2">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                <span>
                  <strong className="text-white">Reception:</strong>{" "}
                  <a href="tel:+919800000000" className="underline hover:text-white">
                    +91 98000 00000
                  </a>
                </span>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong className="text-white">OPD Hours:</strong> Mon–Sat 09:30 AM – 08:30 PM &bull; Sun 10:00 AM – 01:30 PM
                </span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" aria-hidden="true" />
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

          {/* Core Dental Treatments */}
          <div className="lg:col-span-3 space-y-3">
            <span className="text-xs font-bold text-white uppercase tracking-wider block">
              Core Treatments
            </span>
            <ul className="space-y-2.5 text-sm text-secondary/85">
              <li>
                <a href="#treatments" className="hover:text-white transition-colors">
                  Painless Root Canal Treatment
                </a>
              </li>
              <li>
                <a href="#treatments" className="hover:text-white transition-colors">
                  Invisible Clear Aligners
                </a>
              </li>
              <li>
                <a href="#treatments" className="hover:text-white transition-colors">
                  Swiss Dental Implants
                </a>
              </li>
              <li>
                <a href="#treatments" className="hover:text-white transition-colors">
                  Cold-Light Teeth Whitening
                </a>
              </li>
              <li>
                <a href="#treatments" className="hover:text-white transition-colors">
                  Porcelain Veneers &amp; Smile Design
                </a>
              </li>
              <li>
                <a href="#treatments" className="hover:text-white transition-colors">
                  Preventive &amp; Pediatric Care
                </a>
              </li>
            </ul>
          </div>

          {/* Demonstration Notice & Medical Advisory */}
          <div className="lg:col-span-4 space-y-3">
            <span className="text-xs font-bold text-white uppercase tracking-wider block">
              Demonstration &amp; Clinical Notice
            </span>
            <div className="p-4 rounded-md bg-white/10 border border-white/15 text-xs sm:text-sm text-secondary space-y-2 leading-relaxed">
              <p>
                <strong className="text-white">Demo Website:</strong> This website is a demonstration build for Sai Dental Clinic. All credentials, doctor schedules, and contact details are placeholders for portfolio preview.
              </p>
              <p className="text-secondary/80 text-xs">
                For dental emergencies or severe trauma, call our helpline (+91 98000 00000) or visit the nearest emergency facility.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-secondary/75">
          <p>&copy; 2026 Sai Dental Clinic &amp; Implant Centre. All rights reserved.</p>
          <div className="flex items-center gap-3">
            <span>European Class-B Sterilization Standard</span>
            <span aria-hidden="true">&bull;</span>
            <Link href="/admin" className="text-secondary/80 hover:text-white underline">
              Staff Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
