"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  HeartPulse,
  ShieldCheck,
  Smile,
  Sparkle,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { Treatment } from "@/lib/types";
import { DEFAULT_TREATMENTS } from "@/lib/data";

type FilterCategory = "all" | "restorative" | "aesthetic" | "preventive";

const FILTER_TABS: { id: FilterCategory; label: string }[] = [
  { id: "all", label: "All Treatments" },
  { id: "restorative", label: "Restorative & Implants" },
  { id: "aesthetic", label: "Aligners & Smile" },
  { id: "preventive", label: "Preventive Care" },
];

function getTreatmentCategory(item: Treatment): FilterCategory {
  const text = `${item.slug} ${item.title} ${item.icon_name || ""}`.toLowerCase();
  if (
    text.includes("aligner") ||
    text.includes("whitening") ||
    text.includes("veneer") ||
    text.includes("smile") ||
    text.includes("brace")
  ) {
    return "aesthetic";
  }
  if (
    text.includes("preventive") ||
    text.includes("clean") ||
    text.includes("checkup") ||
    text.includes("pediatric") ||
    text.includes("heart")
  ) {
    return "preventive";
  }
  return "restorative";
}

function renderTreatmentIcon(iconName?: string | null, title?: string) {
  const name = iconName?.toLowerCase() || "";
  const t = title?.toLowerCase() || "";
  const iconClass = "w-5 h-5 text-primary";

  if (name === "sparkles" || t.includes("aligner") || t.includes("brace")) {
    return <Smile className={iconClass} aria-hidden="true" />;
  }
  if (name === "shield" || t.includes("implant")) {
    return <ShieldCheck className={iconClass} aria-hidden="true" />;
  }
  if (name === "sun" || t.includes("whitening")) {
    return <Sparkles className={iconClass} aria-hidden="true" />;
  }
  if (name === "star" || t.includes("veneer") || t.includes("smile")) {
    return <Sparkle className={iconClass} aria-hidden="true" />;
  }
  if (name === "heart" || t.includes("preventive") || t.includes("clean") || t.includes("checkup")) {
    return <HeartPulse className={iconClass} aria-hidden="true" />;
  }
  return <Stethoscope className={iconClass} aria-hidden="true" />;
}

export default function Treatments({ treatments }: { treatments?: Treatment[] }) {
  const displayItems = useMemo(
    () => (treatments && treatments.length > 0 ? treatments : DEFAULT_TREATMENTS),
    [treatments]
  );
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("all");
  const shouldReduceMotion = useReducedMotion();

  const filteredItems = useMemo(() => {
    if (activeCategory === "all") return displayItems;
    const matches = displayItems.filter(
      (item) => getTreatmentCategory(item) === activeCategory
    );
    return matches.length > 0 ? matches : displayItems;
  }, [displayItems, activeCategory]);

  return (
    <section
      id="treatments"
      aria-labelledby="treatments-heading"
      className="py-14 sm:py-20 lg:py-24 bg-surface border-b border-border scroll-mt-24 overflow-x-clip"
    >
      <div className="max-w-[1290px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + layoutId Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div className="max-w-2xl">
            <p className="text-[13px] sm:text-[14px] uppercase tracking-[0.14em] text-primary font-medium mb-3">
              Our Treatments
            </p>
            <h2
              id="treatments-heading"
              className="font-display text-[#212122] font-medium leading-[1.1] tracking-[-0.03em]"
              style={{ fontSize: "clamp(1.85rem, 3.6vw, 3.25rem)" }}
            >
              Comprehensive dental care, gently delivered.
            </h2>
            <p className="mt-4 text-base sm:text-[17px] text-[#55585E] leading-relaxed">
              Select any treatment to review clinical steps, typical duration, and patient FAQs before booking.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter treatments by category"
            className="flex flex-wrap items-center gap-2 p-1.5 rounded-full bg-[#F7F9FB] border border-border self-start lg:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCategory(tab.id)}
                  aria-pressed={isSelected}
                  className={`relative min-h-[44px] px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    isSelected
                      ? "text-white"
                      : "text-[#55585E] hover:text-[#212122]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="treatmentFilterPill"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 420, damping: 34 }
                      }
                      className="absolute inset-0 rounded-full bg-primary"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10 whitespace-nowrap">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Architectural Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {filteredItems.map((item, idx) => (
            <BlurFade
              key={item.id || item.slug || idx}
              delay={Math.min(idx * 0.05, 0.2)}
              className="h-full"
            >
              <article className="h-full group p-6 sm:p-7 rounded-[14px] bg-[#F7F9FB] border border-border hover:border-primary/45 hover:bg-surface transition-all duration-200 flex flex-col justify-between shadow-card hover:shadow-soft">
                <div>
                  <div className="w-11 h-11 rounded-[10px] bg-surface border border-border flex items-center justify-center mb-5 group-hover:border-primary/30 transition-colors">
                    {renderTreatmentIcon(item.icon_name, item.title)}
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-medium text-[#212122] tracking-tight">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-[15px] text-[#55585E] leading-relaxed">
                    {item.benefit || item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-border flex items-center justify-between gap-3">
                  <Link
                    href={`/treatments/${item.slug}`}
                    className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-primary hover:text-primary-hover transition-colors"
                  >
                    <span>View Procedure</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>

                  <Link
                    href={`/?treatment=${encodeURIComponent(item.title)}#contact`}
                    className="inline-flex items-center justify-center min-h-[44px] px-5 py-2 rounded-full bg-surface border border-border text-xs font-semibold text-[#212122] hover:border-primary hover:text-primary transition-colors"
                  >
                    Book
                  </Link>
                </div>
              </article>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
