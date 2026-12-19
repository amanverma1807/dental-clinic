"use client";

import React from "react";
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
      className="py-16 sm:py-22 lg:py-28 bg-surface overflow-x-clip"
    >
      <div className="max-w-[1290px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <BlurFade yOffset={12} className="max-w-2xl">
            <h2
              id="reviews-heading"
              className="font-display text-[#212122] font-medium leading-[1.08] tracking-[-0.03em]"
              style={{ fontSize: "clamp(1.9rem, 3.5vw, 3.1rem)" }}
            >
              Patient impressions
            </h2>
          </BlurFade>

          <p className="text-sm text-[#55585E] max-w-sm">
            Sample reviews (Demo) — replace with verified patient feedback before launch.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SAMPLE_REVIEWS.map((item, idx) => (
            <BlurFade
              key={item.treatment}
              delay={idx * 0.06}
              className="h-full"
            >
              <blockquote className="h-full rounded-[14px] bg-[#F7F9FB] overflow-hidden">
                <SpotlightCard
                  spotlightColor="rgba(14, 116, 144, 0.075)"
                  className="h-full p-6 sm:p-7 gap-6"
                >
                  <div className="space-y-3">
                    <span className="text-sm font-medium text-accent block">
                      {item.treatment}
                    </span>

                    <p className="text-[15px] sm:text-base text-[#212122] leading-relaxed">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <footer className="text-sm text-[#55585E]">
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
