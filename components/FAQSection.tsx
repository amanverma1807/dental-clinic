"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "Is a single-sitting root canal painful?",
    a: "No. We apply a topical numbing gel before administering local anesthesia, and use computer-guided rotary instruments to complete most root canals comfortably in one 45-minute visit.",
  },
  {
    q: "How do you ensure instrument sterilization?",
    a: "Every reusable instrument goes through ultrasonic cleaning, individual pouch sealing, and European Class-B vacuum autoclaving. Sealed pouches are opened strictly in front of you at the chair.",
  },
  {
    q: "How long does a dental implant procedure take?",
    a: "Implant placement itself typically takes 45 to 60 minutes under local anesthesia. After healing (usually 8 to 12 weeks for bone integration), the custom ceramic crown is fixed.",
  },
  {
    q: "Do you explain treatment options and costs before starting?",
    a: "Yes. Using our chairside 4K intraoral camera and digital X-rays, the doctor walks you through what is happening, discusses conservative alternatives, and shares a clear fee estimate before any procedure.",
  },
  {
    q: "Are Sunday appointments or urgent pain slots available?",
    a: "Yes. Our Sunday morning OPD runs from 10:00 AM to 01:30 PM, and we reserve daily priority slots for sudden toothaches, swelling, or broken teeth. Call +91 98000 00000 for urgent triage.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="py-14 sm:py-20 bg-background border-b border-border scroll-mt-24 sm:scroll-mt-28"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="mb-8 sm:mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-accent block mb-2">
            Patient Questions
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-normal text-primary font-display tracking-tight">
            Common questions before your visit.
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;

            return (
              <div
                key={item.q}
                className="rounded-md bg-surface border border-border overflow-hidden"
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full min-h-[52px] px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-muted/60 transition-colors cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-semibold text-primary">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-accent shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="px-5 pb-4 pt-1 text-sm text-muted-foreground leading-relaxed border-t border-border/50"
                  >
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
