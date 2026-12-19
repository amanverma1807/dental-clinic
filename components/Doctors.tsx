"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { Magnet } from "@/components/ui/magnet";
import { CLINIC_DOCTOR_CONFIG } from "./doctorAsset";
import { DoctorProfile } from "@/lib/types";

gsap.registerPlugin(ScrollTrigger);

const CLINICAL_CREDENTIALS = [
  {
    title: "Dental Implants & Prosthodontics",
    detail: "Biocompatible titanium restorations",
  },
  {
    title: "Single-Sitting Painless Root Canals",
    detail: "Computer-guided rotary endodontics",
  },
  {
    title: "Invisible Clear Aligners",
    detail: "Digital 3D intraoral scan workflow",
  },
  {
    title: "Porcelain Veneers & Smile Design",
    detail: "Conservative ceramic aesthetics",
  },
];

export default function Doctors({ doctor }: { doctor?: DoctorProfile }) {
  const doc = doctor || CLINIC_DOCTOR_CONFIG;
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const rows = section.querySelectorAll(".doctor-credential-row");
      if (rows.length > 0) {
        gsap.from(rows, {
          opacity: 0,
          y: 12,
          duration: 0.35,
          stagger: 0.075,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: rows[0],
            start: "top 88%",
            once: true,
          },
        });
      }
    });

    let cleanupPointer: (() => void) | undefined;
    mm.add(
      "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)",
      () => {
        const wrap = portraitWrapRef.current;
        const badge = badgeRef.current;
        if (!wrap || !badge) return;

        const quickX = gsap.quickTo(badge, "x", {
          duration: 0.45,
          ease: "power3.out",
        });
        const quickY = gsap.quickTo(badge, "y", {
          duration: 0.45,
          ease: "power3.out",
        });

        const handleMove = (e: MouseEvent) => {
          const rect = wrap.getBoundingClientRect();
          const relX = (e.clientX - rect.left) / rect.width - 0.5;
          const relY = (e.clientY - rect.top) / rect.height - 0.5;
          quickX(relX * 10);
          quickY(relY * 8);
        };

        const handleLeave = () => {
          quickX(0);
          quickY(0);
        };

        wrap.addEventListener("mousemove", handleMove, { passive: true });
        wrap.addEventListener("mouseleave", handleLeave);

        cleanupPointer = () => {
          wrap.removeEventListener("mousemove", handleMove);
          wrap.removeEventListener("mouseleave", handleLeave);
        };
      }
    );

    return () => {
      cleanupPointer?.();
      mm.revert();
    };
  }, []);

  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="py-16 sm:py-22 lg:py-28 bg-[#F7F9FB] scroll-mt-24 overflow-x-clip"
    >
      <div className="max-w-[1290px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left 50%: 520x642 Portrait (14px radius) + Solid Clinical-Teal Accent Card (Ref: S6) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            <div
              ref={portraitWrapRef}
              className="hover-zoom-group relative w-full max-w-[520px] mx-auto lg:mx-0 aspect-[520/642] rounded-[14px] overflow-hidden bg-dark"
            >
              <Image
                src={
                  doc.imageSrc === "/images/dentist-doctor.jpg"
                    ? "/images/doctor-portrait.jpg"
                    : doc.imageSrc
                }
                alt={doc.altText || doc.name}
                fill
                sizes="(max-width: 768px) 92vw, (max-width: 1024px) 520px, 520px"
                className="object-cover object-top hover-zoom-img"
              />

              {/* Solid Clinical-Teal Card (#0E7490 guarantees >= 5.3:1 contrast with white text) */}
              <div
                ref={badgeRef}
                className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-auto sm:w-[64%] max-w-[330px] rounded-[14px] bg-[#0E7490] px-5 py-4 sm:px-6 sm:py-6 text-white will-change-transform"
              >
                <div className="font-display text-lg sm:text-xl font-medium leading-snug text-white">
                  {doc.qualifications}
                </div>
                <div className="text-sm text-cyan-100 mt-1.5">
                  {doc.experience}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right 50%: Staggered Bio, Hairline Credential Rows & Pill CTA (Ref: S6) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: 0.06, ease: "easeOut" }}
            className="lg:col-span-6 lg:pt-24 space-y-6"
          >
            <BlurFade yOffset={12}>
              <h2
                id="about-heading"
                className="font-display text-[#212122] font-medium leading-[1.08] tracking-[-0.03em]"
                style={{ fontSize: "clamp(1.9rem, 3.3vw, 2.95rem)" }}
              >
                {doc.name}
              </h2>
              <p className="text-base sm:text-lg text-[#45484E] mt-2">
                {doc.roleLabel}
              </p>
            </BlurFade>

            <p className="text-base sm:text-[17px] text-[#45484E] leading-[1.65] max-w-xl">
              {doc.bio ||
                "Focused on conservative dentistry, patient comfort, and strict sterilization — clear answers first, never rushed procedures."}
            </p>

            {/* Clinical Focus Rows */}
            <ul className="space-y-1 pt-2">
              {CLINICAL_CREDENTIALS.map((item) => (
                <li
                  key={item.title}
                  className="doctor-credential-row group py-3 px-0 sm:px-3 sm:-mx-3 rounded-[10px] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 transition-colors duration-200 hover:bg-surface"
                >
                  <span className="inline-flex items-center gap-2.5 text-sm sm:text-base font-medium text-[#212122] transition-transform duration-200 group-hover:translate-x-1">
                    <CheckCircle2 className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                    <span>{item.title}</span>
                  </span>
                  <span className="text-xs sm:text-sm text-[#55585E] pl-6 sm:pl-0">
                    {item.detail}
                  </span>
                </li>
              ))}
            </ul>

            <div className="pt-3">
              <Magnet padding={32} magnetStrength={11}>
                <a
                  href="#contact"
                  onClick={scrollToContact}
                  className="btn-pill inline-flex items-center justify-center gap-2 min-h-[48px] px-9 py-3.5 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground text-sm font-medium"
                >
                  <span>Book a consultation</span>
                  <ArrowRight className="w-4 h-4 btn-arrow" aria-hidden="true" />
                </a>
              </Magnet>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
