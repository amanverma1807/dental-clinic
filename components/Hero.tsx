"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, ChevronDown, Phone, Star } from "lucide-react";
import { CLINIC_DOCTOR_CONFIG } from "./doctorAsset";
import { DoctorProfile } from "@/lib/types";

export default function Hero({ doctor }: { doctor?: DoctorProfile }) {
  const doc = doctor || CLINIC_DOCTOR_CONFIG;

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="hero"
      aria-label="Hero – Sai Dental Clinic"
      className="relative overflow-hidden hero-layered-gradient text-foreground pt-8 pb-10 sm:pt-12 sm:pb-14 lg:pt-16 lg:pb-20 border-b border-border/70"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center">
          {/* Left Column: Value Proposition & Primary CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Trust Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-surface/90 border border-accent/25 text-primary text-xs font-semibold tracking-wide mb-4 shadow-2xs backdrop-blur-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-600" aria-hidden="true" />
              <span className="inline-flex items-center gap-1 text-warning font-bold">
                <Star className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                <span>{doc.rating}</span>
              </span>
              <span className="text-muted-foreground/60" aria-hidden="true">
                &bull;
              </span>
              <span>1,200+ Happy Smiles</span>
            </div>

            {/* Main Editorial Headline */}
            <h1 className="font-display text-primary text-[2.25rem] sm:text-4xl md:text-5xl lg:text-[3.5rem] xl:text-[3.85rem] leading-[1.12] sm:leading-[1.08] tracking-[-0.025em] font-normal mb-4">
              Where gentle artistry{" "}
              <br className="hidden sm:inline" />
              <span className="italic font-serif text-accent">
                meets clinical
              </span>{" "}
              precision.
            </h1>

            {/* Supporting Explanation */}
            <p className="font-sans text-muted-foreground text-base sm:text-lg leading-relaxed max-w-xl mb-7 sm:mb-8">
              Gentle, pain-free dental care for your family. Advanced single-sitting root canals, invisible clear aligners, and precision Swiss implants.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("contact");
                }}
                className="group inline-flex items-center justify-center gap-2.5 min-h-[46px] px-6 sm:px-7 py-3 rounded-sm bg-primary text-primary-foreground font-sans text-sm font-semibold tracking-wide shadow-soft hover:bg-primary-hover transition-colors cursor-pointer text-center"
              >
                <span>Book Appointment</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <div className="grid grid-cols-2 sm:flex sm:items-center gap-2.5">
                <a
                  href="tel:+919800000000"
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-4 sm:px-5 py-3 rounded-sm bg-surface/95 hover:bg-surface text-primary font-sans text-sm font-semibold border border-border hover:border-accent/50 shadow-2xs transition-colors cursor-pointer text-center"
                >
                  <Phone className="w-4 h-4 text-accent" aria-hidden="true" />
                  <span>Call Clinic</span>
                </a>

                <a
                  href="#treatments"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo("treatments");
                  }}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[46px] px-4 sm:px-5 py-3 rounded-sm bg-surface/95 hover:bg-surface text-primary font-sans text-sm font-semibold border border-border hover:border-accent/50 shadow-2xs transition-colors cursor-pointer text-center"
                >
                  <span>Treatments</span>
                  <ChevronDown className="w-4 h-4 text-accent" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Lead Doctor Showcase Card */}
          <div className="lg:col-span-5 flex justify-center items-center w-full mt-4 lg:mt-0">
            <div className="relative w-full max-w-[400px] lg:max-w-[460px]">
              <div className="relative rounded-md bg-surface border border-border shadow-soft overflow-hidden">
                <div className="relative h-[300px] sm:h-[360px] lg:h-[400px] w-full bg-primary">
                  <Image
                    src={doc.imageSrc}
                    alt={doc.altText || doc.name}
                    fill
                    priority
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 400px, 460px"
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B2530]/85 via-transparent to-transparent pointer-events-none" />

                  {/* Bottom Doctor Identity Overlay */}
                  <div className="absolute bottom-3 left-3 right-3 z-10 p-3.5 rounded-sm bg-surface/95 backdrop-blur-md border border-border/80 shadow-sm flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-primary truncate">
                        {doc.name}
                      </div>
                      <div className="text-xs text-muted-foreground font-medium truncate">
                        {doc.qualifications}
                      </div>
                    </div>

                    <div className="shrink-0 text-right">
                      <div className="inline-flex items-center gap-1 text-warning text-xs font-bold">
                        <Star className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                        <span className="text-primary">{doc.rating}</span>
                      </div>
                      <div className="text-[11px] text-muted-foreground font-medium whitespace-nowrap">
                        {doc.roleLabel}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
