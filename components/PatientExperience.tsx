"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CalendarClock, HeartPulse, ScanLine, ShieldCheck } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";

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
      className="py-16 sm:py-22 lg:py-28 bg-surface scroll-mt-24 overflow-x-clip"
    >
      <div className="max-w-[1290px] mx-auto px-4 sm:px-6 lg:px-8">
        <BlurFade yOffset={12} className="max-w-2xl mb-12 sm:mb-14">
          <h2
            id="standards-heading"
            className="font-display text-[#212122] font-medium leading-[1.08] tracking-[-0.03em]"
            style={{ fontSize: "clamp(1.9rem, 3.5vw, 3.1rem)" }}
          >
            Built for calm, sterile care
          </h2>
        </BlurFade>

        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10"
        >
          {REASONS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="standards-card flex flex-col">
                <Icon className="w-6 h-6 text-accent mb-4 shrink-0" aria-hidden="true" />
                <h3 className="text-lg font-medium text-[#212122] font-display leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[15px] sm:text-base text-[#45484E] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
