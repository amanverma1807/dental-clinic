"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Phone } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { Magnet } from "@/components/ui/magnet";
import { CLINIC_DOCTOR_CONFIG } from "./doctorAsset";
import { DoctorProfile } from "@/lib/types";

export default function Hero({ doctor }: { doctor?: DoctorProfile }) {
  const doc = doctor || CLINIC_DOCTOR_CONFIG;
  const stageRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 36]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="hero"
      aria-label="Hero – Sai Dental Clinic"
      className="bg-[#F7F9FB] overflow-x-clip"
    >
      {/* Full-Bleed Visual Stage */}
      <div
        ref={stageRef}
        className="relative min-h-[500px] sm:min-h-[600px] lg:min-h-[78vh] w-full overflow-hidden bg-dark flex items-center justify-center"
      >
        <motion.div
          style={{ y: shouldReduceMotion ? 0 : parallaxY }}
          className="absolute inset-0 scale-[1.1] will-change-transform pointer-events-none"
          aria-hidden="true"
        >
          <Image
            src="/images/hero-suite.jpg"
            alt="Calm, modern dental operatory suite at Sai Dental Clinic"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>

        {/* Neutral Scrim for >= 4.5:1 text legibility */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ backgroundColor: "rgba(23, 23, 35, 0.44)" }}
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-[1290px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
          <div className="max-w-5xl mx-auto">
            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, delay: 0.04, ease: "easeOut" }}
              className="font-display text-white font-medium tracking-[-0.035em] leading-[1.08] mb-5"
              style={{ fontSize: "clamp(1.75rem, 4.3vw, 3.8rem)" }}
            >
              Painless Root Canals, Aligners &amp; Implants in Indiranagar
            </motion.h1>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, delay: 0.12, ease: "easeOut" }}
              className="text-white/95 text-base sm:text-lg leading-relaxed max-w-xl mx-auto mb-9"
            >
              Single-sitting care, digital 3D scans, and written fee estimates before treatment begins.
            </motion.p>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, delay: 0.2, ease: "easeOut" }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 max-w-sm sm:max-w-none mx-auto"
            >
              <Magnet
                padding={36}
                magnetStrength={11}
                wrapperClassName="w-full sm:w-auto"
                innerClassName="w-full sm:w-auto"
              >
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo("contact");
                  }}
                  className="btn-pill w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-8 sm:px-10 py-3.5 rounded-full bg-primary hover:bg-primary-hover text-white text-sm sm:text-base font-medium cursor-pointer"
                >
                  <span>Book Appointment</span>
                  <ArrowRight className="w-4 h-4 btn-arrow" aria-hidden="true" />
                </a>
              </Magnet>

              <a
                href="tel:+919800000000"
                className="btn-pill inline-flex items-center justify-center gap-2 min-h-[48px] px-8 py-3.5 rounded-full border border-white/70 bg-[#171723]/55 hover:bg-[#171723]/75 text-white text-sm sm:text-base font-medium"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call Now</span>
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Intro Band */}
      <div className="max-w-[1290px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
          <div className="lg:col-span-6">
            <BlurFade yOffset={12}>
              <h2
                className="font-display text-[#212122] font-medium leading-[1.08] tracking-[-0.03em]"
                style={{ fontSize: "clamp(1.9rem, 3.5vw, 3.1rem)" }}
              >
                Calm dentistry built around clear diagnosis
              </h2>
            </BlurFade>
          </div>

          <div className="lg:col-span-6 lg:pt-2 space-y-4">
            <p className="text-base sm:text-[17px] text-[#45484E] leading-[1.65] max-w-xl">
              With {doc.name}, every visit starts with chairside imaging and a plain-language plan — conservative options first, zero unnecessary procedures.
            </p>
            <a
              href="#treatments"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("treatments");
              }}
              className="inline-flex items-center gap-2 min-h-[44px] text-sm sm:text-base font-medium text-primary hover:text-primary-hover transition-colors rounded-sm"
            >
              <span>See treatments</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
