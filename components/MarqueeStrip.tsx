import React from "react";

interface MarqueeStripProps {
  className?: string;
}

const MARQUEE_ITEMS = [
  "Class-B Sterilization",
  "Single-Sitting Root Canals",
  "Digital 4K Diagnostics",
];

// Repeat 4x per half so even ultra-wide viewports remain 100% filled with zero gaps
const MARQUEE_REPEATS = [0, 1, 2, 3];

export default function MarqueeStrip({ className = "" }: MarqueeStripProps) {
  return (
    <aside
      aria-label="Clinic Clinical Assurances"
      className={`relative w-full overflow-hidden bg-surface text-foreground py-4 border-b border-border marquee-container-auto select-none ${className}`}
    >
      <div
        className="pointer-events-none absolute left-0 top-0 bottom-0 w-10 sm:w-24 bg-gradient-to-r from-surface to-transparent z-10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 top-0 bottom-0 w-10 sm:w-24 bg-gradient-to-l from-surface to-transparent z-10"
        aria-hidden="true"
      />

      <div className="marquee-track-auto items-center text-xs sm:text-sm font-medium">
        <div className="flex items-center shrink-0">
          {MARQUEE_REPEATS.map((rep) =>
            MARQUEE_ITEMS.map((item) => (
              <span
                key={`seq1-${rep}-${item}`}
                className="inline-flex items-center gap-3 mx-5 sm:mx-7"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
                <span className="text-[#212122] whitespace-nowrap">{item}</span>
              </span>
            ))
          )}
        </div>

        <div className="flex items-center shrink-0" aria-hidden="true">
          {MARQUEE_REPEATS.map((rep) =>
            MARQUEE_ITEMS.map((item) => (
              <span
                key={`seq2-${rep}-${item}`}
                className="inline-flex items-center gap-3 mx-5 sm:mx-7"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                <span className="text-[#212122] whitespace-nowrap">{item}</span>
              </span>
            ))
          )}
        </div>
      </div>
    </aside>
  );
}
