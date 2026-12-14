import React from "react";
import {
  ArrowRight,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  Sun,
} from "lucide-react";
import { Treatment } from "@/lib/types";
import { DEFAULT_TREATMENTS } from "@/lib/data";

function renderTreatmentIcon(iconName?: string | null, title?: string) {
  const name = iconName?.toLowerCase() || "";
  const t = title?.toLowerCase() || "";
  const iconClass = "w-5 h-5 text-accent";

  if (name === "sparkles" || t.includes("aligner") || t.includes("brace")) {
    return <Sparkles className={iconClass} aria-hidden="true" />;
  }
  if (name === "shield" || t.includes("implant")) {
    return <ShieldCheck className={iconClass} aria-hidden="true" />;
  }
  if (name === "sun" || t.includes("whitening")) {
    return <Sun className={iconClass} aria-hidden="true" />;
  }
  if (name === "star" || t.includes("veneer") || t.includes("smile")) {
    return <Star className={iconClass} aria-hidden="true" />;
  }
  if (name === "heart" || t.includes("preventive") || t.includes("clean") || t.includes("checkup")) {
    return <HeartHandshake className={iconClass} aria-hidden="true" />;
  }
  return <Stethoscope className={iconClass} aria-hidden="true" />;
}

export default function Treatments({ treatments }: { treatments?: Treatment[] }) {
  const displayItems = treatments && treatments.length > 0 ? treatments : DEFAULT_TREATMENTS;

  return (
    <section
      id="treatments"
      className="py-14 sm:py-20 bg-surface border-b border-border scroll-mt-24 sm:scroll-mt-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-2xl mb-10 sm:mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-accent block mb-2">
            Key Treatments
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-normal text-primary font-display tracking-tight">
            Comprehensive dental care, gently delivered.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
            Every procedure is explained clearly with digital imaging before treatment begins.
          </p>
        </div>

        {/* Treatment Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayItems.map((item, idx) => (
            <div
              key={item.id || idx}
              className="p-6 rounded-md bg-background/70 border border-border hover:border-accent/60 hover:bg-background transition-colors duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-sm bg-surface text-accent flex items-center justify-center mb-4 border border-border/80 shadow-2xs">
                  {renderTreatmentIcon(item.icon_name, item.title)}
                </div>
                <h3 className="text-lg font-semibold text-primary font-display">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {item.benefit || item.description}
                </p>
              </div>

              <div className="mt-5 pt-3.5 border-t border-border/60">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 min-h-[36px] text-xs font-semibold text-primary hover:text-accent transition-colors"
                >
                  <span>Book Consultation</span>
                  <ArrowRight className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
