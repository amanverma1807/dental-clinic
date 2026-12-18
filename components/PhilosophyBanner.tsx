"use client";

import React from "react";
import { BlurFade } from "@/components/ui/blur-fade";

export default function PhilosophyBanner() {
  return (
    <section
      aria-label="Clinical Philosophy"
      className="py-16 sm:py-24 lg:py-28 bg-surface border-b border-border overflow-x-clip"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <BlurFade className="space-y-4">
          <p className="text-[13px] sm:text-sm uppercase tracking-[0.16em] text-primary font-medium">
            Calm &amp; Conservative Dentistry
          </p>
          <h2
            className="font-display font-medium text-[#212122] leading-[1.12] tracking-[-0.03em]"
            style={{ fontSize: "clamp(1.85rem, 3.8vw, 3.35rem)" }}
          >
            Our focus is on your overall well-being and helping you achieve lasting oral health.
          </h2>
        </BlurFade>
      </div>
    </section>
  );
}
