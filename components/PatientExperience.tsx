"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CalendarClock, HeartPulse, ScanLine, ShieldCheck } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { SpotlightCard } from "@/components/ui/spotlight-card";

gsap.registerPlugin(ScrollTrigger);

const REASONS = [
  {
    title: "Class-B Autoclave Sterilization",
    desc: "Hospital-grade vacuum sterilization. Sealed sterile instrument pouches are opened strictly in front of you.",
    icon: ShieldCheck,
  },
  {
    title: "Gentle Pain-Free Numbing",
    desc: "Topical surface numbing gel applied prior to treatment transforms visits for anxious patients and children.",
    icon: HeartPulse,
  },
  {
    title: "Chairside 4K Intraoral Camera",
    desc: "See your teeth in high definition on the chairside monitor before any treatment plan is finalized.",
    icon: ScanLine,
  },
  {
    title: "Scheduled Zero-Wait Slots",
    desc: "Pre-booked appointment times ensure your operatory suite is prepped with zero crowded waiting.",
    icon: CalendarClock,
  },
];

export default function PatientExperience() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const cards = grid.querySelectorAll(".standards-card");
      if (cards.length > 0) {
        gsap.from(cards, {
          opacity: 0,
          y: 14,
          duration: 0.36,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: grid,
            start: "top 86%",
            once: true,
          },
        });
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="standards"
      aria-labelledby="standards-heading"
      className="py-14 sm:py-20 lg:py-24 bg-[#F7F9FB] border-b border-border scroll-mt-24 overflow-x-clip"
    >
      <div className="max-w-[1290px] mx-auto px-4 sm:px-6 lg:px-8">
        <BlurFade yOffset={12} className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-[13px] sm:text-[14px] uppercase tracking-[0.14em] text-accent font-medium mb-3">
            Clinical Standards
          </p>
          <h2
            id="standards-heading"
            className="font-display text-[#212122] font-medium leading-[1.1] tracking-[-0.03em]"
            style={{ fontSize: "clamp(1.85rem, 3.6vw, 3.25rem)" }}
          >
            Built for your safety and peace of mind.
          </h2>
        </BlurFade>

        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6"
        >
          {REASONS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="standards-card treatment-card h-full rounded-[14px] bg-surface border border-border overflow-hidden shadow-card"
              >
                <SpotlightCard
                  spotlightColor="rgba(14, 116, 144, 0.08)"
                  className="h-full p-6"
                >
                  <div>
                    <div className="treatment-card-icon w-11 h-11 rounded-[10px] bg-secondary text-primary flex items-center justify-center mb-5 border border-transparent">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-medium text-[#212122] font-display">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#55585E] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </SpotlightCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
