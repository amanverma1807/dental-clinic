import React from "react";
import { Clock, Heart, ShieldCheck, Video } from "lucide-react";

const REASONS = [
  {
    title: "Class-B Autoclave Sterilization",
    desc: "Hospital-grade vacuum sterilization. Sealed sterile instrument pouches are opened strictly in front of you.",
    icon: ShieldCheck,
  },
  {
    title: "Gentle Pain-Free Numbing",
    desc: "Topical surface numbing gel applied prior to treatment transforms visits for anxious patients and children.",
    icon: Heart,
  },
  {
    title: "Chairside 4K Intraoral Camera",
    desc: "See your teeth in high definition on the chairside monitor before any treatment plan is finalized.",
    icon: Video,
  },
  {
    title: "Scheduled Zero-Wait Slots",
    desc: "Pre-booked appointment times ensure your operatory suite is prepped with zero crowded waiting.",
    icon: Clock,
  },
];

export default function PatientExperience() {
  return (
    <section
      id="why-us"
      className="py-14 sm:py-20 bg-surface border-b border-border scroll-mt-24 sm:scroll-mt-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-2xl mb-10 sm:mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-accent block mb-2">
            Why Choose Us
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-normal text-primary font-display tracking-tight">
            Clinical standards designed for your peace of mind.
          </h2>
        </div>

        {/* 4 Reassurance Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {REASONS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="p-6 rounded-md bg-background border border-border flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-sm bg-surface text-accent flex items-center justify-center mb-4 border border-border/80 shadow-2xs">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-semibold text-primary font-display">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
