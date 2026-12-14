import React from "react";

interface MarqueeStripProps {
  className?: string;
}

const MARQUEE_ITEMS = [
  "Gentle Dental Care",
  "Single-Sitting Root Canal",
  "Invisible Clear Aligners",
  "Swiss Titanium Implants",
  "European Class-B Sterilization",
  "Digital 3D Intraoral Scans",
  "Zero-Wait Scheduled Slots",
];

export default function MarqueeStrip({ className = "" }: MarqueeStripProps) {
  return (
    <aside
      aria-label="Clinic Highlights"
      className={`relative w-full overflow-hidden bg-primary text-primary-foreground py-3.5 border-y border-accent/40 marquee-container-auto select-none ${className}`}
    >
      {/* Edge gradient fade masks */}
      <div
        className="pointer-events-none absolute left-0 top-0 bottom-0 w-8 sm:w-20 bg-gradient-to-r from-primary to-transparent z-10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 top-0 bottom-0 w-8 sm:w-20 bg-gradient-to-l from-primary to-transparent z-10"
        aria-hidden="true"
      />

      {/* Continuously moving track with exact duplicate for seamless infinite scrolling */}
      <div className="marquee-track-auto items-center text-xs sm:text-sm font-medium tracking-wide">
        <div className="flex items-center shrink-0">
          {MARQUEE_ITEMS.map((item, idx) => (
            <span key={`seq1-${idx}`} className="inline-flex items-center gap-3 mx-4 sm:mx-6">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
              <span className="text-secondary tracking-wide whitespace-nowrap font-normal">
                {item}
              </span>
            </span>
          ))}
        </div>

        <div className="flex items-center shrink-0" aria-hidden="true">
          {MARQUEE_ITEMS.map((item, idx) => (
            <span key={`seq2-${idx}`} className="inline-flex items-center gap-3 mx-4 sm:mx-6">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              <span className="text-secondary tracking-wide whitespace-nowrap font-normal">
                {item}
              </span>
            </span>
          ))}
        </div>
      </div>
    </aside>
  );
}
