"use client";

import React from "react";
import { CalendarClock, HeartPulse, ScanLine, ShieldCheck } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";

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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {REASONS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <BlurFade
                key={item.title}
                delay={idx * 0.06}
                className="h-full"
              >
                <div className="h-full p-6 rounded-[14px] bg-surface border border-border flex flex-col justify-between shadow-card">
                  <div>
                    <div className="w-11 h-11 rounded-[10px] bg-secondary text-primary flex items-center justify-center mb-5">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-medium text-[#212122] font-display">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#55585E] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </BlurFade>
            );
          })}
        </div>
      </div>
    </section>
  );
}
