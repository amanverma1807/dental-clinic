"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { CLINIC_DOCTOR_CONFIG } from "./doctorAsset";
import { DoctorProfile } from "@/lib/types";

const CLINICAL_FOCUS = [
  "Dental Implants",
  "Painless Root Canals",
  "Clear Aligners",
  "Smile Makeovers",
];

export default function Doctors({ doctor }: { doctor?: DoctorProfile }) {
  const doc = doctor || CLINIC_DOCTOR_CONFIG;

  return (
    <section
      id="about"
      className="py-14 sm:py-20 bg-background border-b border-border scroll-mt-24 sm:scroll-mt-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="rounded-md bg-surface border border-border overflow-hidden shadow-soft">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            {/* Clinic Operatory Suite Column */}
            <div className="lg:col-span-5 relative h-72 sm:h-80 lg:h-[420px] w-full bg-primary">
              <Image
                src="/images/dental-suite.jpg"
                alt="Modern dental operatory suite at Sai Dental Clinic with ergonomic chair and digital imaging unit"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent pointer-events-none" />

              <div className="absolute bottom-4 left-4 right-4 p-3 rounded-sm glass-surface-dark text-white text-xs flex items-center justify-between gap-2">
                <span className="font-semibold text-white truncate">{doc.qualifications}</span>
                <span className="text-secondary shrink-0">{doc.experience}</span>
              </div>
            </div>

            {/* Clinic & Doctor Bio Column */}
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-12 space-y-5">
              <span className="text-xs font-bold uppercase tracking-wider text-accent block">
                About The Clinic &amp; Doctor
              </span>

              <h2 className="text-2xl sm:text-3xl font-normal text-primary font-display tracking-tight">
                Led by {doc.name} &amp; Consultant Specialists
              </h2>

              <p className="text-sm sm:text-base text-foreground/85 leading-relaxed font-normal max-w-2xl">
                {doc.bio ||
                  "At Sai Dental Clinic, our philosophy centers on conservative dentistry, patient comfort, and strict European Class-B sterilization. From single-visit painless root canals to computer-guided dental implants, we provide honest diagnoses with zero unnecessary treatments."}
              </p>

              {/* Core Clinical Focus Tags */}
              <div className="flex flex-wrap gap-2 pt-1">
                {CLINICAL_FOCUS.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 rounded-sm bg-secondary text-primary text-xs font-semibold border border-border"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="pt-2">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-sm bg-primary hover:bg-primary-hover text-primary-foreground text-sm font-semibold transition-colors"
                >
                  <span>Book Consultation With Doctor</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
