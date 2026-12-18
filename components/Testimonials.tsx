"use client";

import React from "react";
import { Quote } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { SpotlightCard } from "@/components/ui/spotlight-card";

const SAMPLE_REVIEWS = [
  {
    treatment: "Single-Sitting Root Canal",
    quote:
      "The numbing gel made the start completely comfortable, and seeing the digital X-ray on screen before starting took away my anxiety.",
    author: "R. Kulkarni (Sample Placeholder)",
  },
  {
    treatment: "Invisible Clear Aligners",
    quote:
      "Clear explanation of the 3D scan stages and transparent fee breakdown upfront. Appointments always ran right on time.",
    author: "A. Mehta (Sample Placeholder)",
  },
  {
    treatment: "Preventive Care & Cleaning",
    quote:
      "Opening sealed sterilized instrument pouches right in front of me gave genuine peace of mind for our whole family.",
    author: "S. Nair (Sample Placeholder)",
  },
];

export default function Testimonials() {
  return (
    <section
      aria-labelledby="reviews-heading"
      className="py-14 sm:py-20 lg:py-24 bg-[#F7F9FB] border-b border-border overflow-x-clip"
    >
      <div className="max-w-[1290px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <BlurFade yOffset={12} className="max-w-2xl">
            <p className="text-[13px] sm:text-[14px] uppercase tracking-[0.14em] text-primary font-medium mb-3">
              Sample reviews (Demo)
            </p>
            <h2
              id="reviews-heading"
              className="font-display text-[#212122] font-medium leading-[1.1] tracking-[-0.03em]"
              style={{ fontSize: "clamp(1.85rem, 3.6vw, 3.25rem)" }}
            >
              Calm visits, clearly explained.
            </h2>
          </BlurFade>

          <p className="text-xs sm:text-sm text-[#55585E] max-w-sm">
            Sample layout placeholders for preview only—replace with verified patient feedback prior to clinic launch.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SAMPLE_REVIEWS.map((item, idx) => (
            <BlurFade
              key={item.treatment}
              delay={idx * 0.06}
              className="h-full"
            >
              <blockquote className="h-full rounded-[14px] bg-surface border border-border shadow-card overflow-hidden transition-colors duration-200 hover:border-accent/40">
                <SpotlightCard
                  spotlightColor="rgba(14, 116, 144, 0.08)"
                  className="h-full p-6 sm:p-7 gap-5"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                        {item.treatment}
                      </span>
                      <Quote className="w-4 h-4 text-primary/60 shrink-0" aria-hidden="true" />
                    </div>

                    <p className="text-sm sm:text-base text-[#212122] leading-relaxed">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <footer className="pt-4 border-t border-border text-xs font-medium text-[#55585E]">
                    {item.author}
                  </footer>
                </SpotlightCard>
              </blockquote>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
