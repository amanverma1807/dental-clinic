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
      className="bg-[#F7F9FB] border-b border-[#E4E9ED] overflow-x-clip"
    >
      {/* Part 1A: Full-Bleed Visual Stage (Ref: S4 centered oversized scale + subtle scrim) */}
      <div
        ref={stageRef}
        className="relative min-h-[480px] sm:min-h-[600px] lg:min-h-[76vh] w-full overflow-hidden bg-dark flex items-center justify-center"
      >
        <motion.div
          style={{ y: shouldReduceMotion ? 0 : parallaxY }}
          className="absolute inset-0 scale-[1.1] will-change-transform pointer-events-none"
          aria-hidden="true"
        >
          <Image
            src="/images/dental-suite.jpg"
            alt="Calm, modern dental operatory suite at Sai Dental Clinic"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>

        {/* Subtle Neutral Scrim preserving image brightness and >= 4.5:1 white text contrast */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ backgroundColor: "rgba(23, 23, 35, 0.40)" }}
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
          <div className="max-w-4xl mx-auto">
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, delay: 0, ease: "easeOut" }}
              className="font-sans text-xs sm:text-sm uppercase tracking-[0.22em] text-white/90 mb-4 drop-shadow-[0_1px_8px_rgba(23,23,35,0.45)]"
            >
              Dental Care &bull; Indiranagar
            </motion.p>

            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, delay: 0.08, ease: "easeOut" }}
              className="font-display text-white font-medium tracking-[-0.035em] leading-[1.06] mb-5 drop-shadow-[0_2px_16px_rgba(23,23,35,0.45)]"
              style={{ fontSize: "clamp(2.15rem, 5.2vw, 4.75rem)" }}
            >
              Painless Root Canals, Aligners &amp; Implants in Indiranagar
            </motion.h1>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, delay: 0.16, ease: "easeOut" }}
              className="text-white/95 text-base sm:text-lg leading-relaxed max-w-xl mx-auto mb-8 drop-shadow-[0_1px_10px_rgba(23,23,35,0.45)]"
            >
              Single-sitting root canals, invisible clear aligners, and Swiss dental implants in Bengaluru.
            </motion.p>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, delay: 0.24, ease: "easeOut" }}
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
                  className="btn-pill w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-8 sm:px-10 py-3.5 rounded-full bg-primary hover:bg-primary-hover text-white text-sm sm:text-base font-medium shadow-soft cursor-pointer"
                >
                  <span>Book Appointment</span>
                  <ArrowRight className="w-4 h-4 btn-arrow" aria-hidden="true" />
                </a>
              </Magnet>

              <a
                href="tel:+919800000000"
                className="btn-pill inline-flex items-center justify-center gap-2 min-h-[48px] px-8 py-3.5 rounded-full border border-white/80 bg-[#171723]/45 hover:bg-[#171723]/65 text-white text-sm sm:text-base font-medium backdrop-blur-sm"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call Now</span>
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Part 1B: Asymmetric 50/50 Value Proposition Band (Ref: S5 #F7F9FB + 57px heading) */}
      <div className="max-w-[1290px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-6">
            <BlurFade yOffset={12}>
              <p className="text-[13px] sm:text-[14px] uppercase tracking-[0.14em] text-[#212122] font-normal mb-4 sm:mb-5">
                Comprehensive Family Dentistry
              </p>
              <h2
                className="font-display text-[#212122] font-medium leading-[1.09] tracking-[-0.03em]"
                style={{ fontSize: "clamp(2rem, 3.8vw, 3.5rem)" }}
              >
                Top Quality Dentistry for the Whole Family
              </h2>
            </BlurFade>
          </div>

          <div className="lg:col-span-6 lg:pt-9 space-y-5">
            <p className="text-base sm:text-[17px] text-[#55585E] leading-[1.65] max-w-xl">
              Led by {doc.name}, we pair conservative diagnosis with chairside 4K imaging and European Class-B sterilization—explaining every treatment option and fee clearly before we begin.
            </p>
            <a
              href="#treatments"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("treatments");
              }}
              className="inline-flex items-center gap-2 min-h-[44px] text-sm sm:text-base font-semibold text-primary hover:text-primary-hover transition-colors"
            >
              <span>Explore Treatments</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
