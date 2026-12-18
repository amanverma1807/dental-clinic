"use client";

import React from "react";
import Image from "next/image";
import { BlurFade } from "@/components/ui/blur-fade";
import { NumberTicker } from "@/components/ui/number-ticker";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQS = [
  {
    q: "Do I need an appointment before visiting?",
    a: "Yes, scheduled slots allow us to prepare your operatory suite in advance and avoid crowded waiting. Same-day urgent pain slots are reserved daily—call +91 98000 00000 for immediate triage.",
  },
  {
    q: "Is a single-sitting root canal painful?",
    a: "No. We apply a topical surface numbing gel before administering local anesthesia, and use computer-guided rotary instruments so most root canals complete comfortably in one 45–60 minute visit.",
  },
  {
    q: "How do you ensure instrument sterilization?",
    a: "Every reusable instrument goes through ultrasonic cleaning, individual pouch sealing, and European Class-B vacuum autoclaving. Sealed pouches are opened strictly in front of you at the chair.",
  },
  {
    q: "How long does a dental implant procedure take?",
    a: "Implant placement typically takes 45 to 60 minutes under local anesthesia. After healing (usually 8 to 12 weeks for bone integration), the custom ceramic crown is attached.",
  },
  {
    q: "Do you explain treatment options and costs first?",
    a: "Yes. Using our chairside 4K intraoral camera and digital X-rays, the doctor explains every finding, discusses conservative alternatives, and shares a clear written estimate before any procedure.",
  },
];

export default function FAQSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-14 sm:py-20 lg:py-28 bg-surface border-b border-border scroll-mt-24 overflow-x-clip"
    >
      <div className="max-w-[1290px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left 50%: Heading + shadcn/ui Accordion */}
          <div className="lg:col-span-6 space-y-6">
            <BlurFade yOffset={12}>
              <p className="text-[13px] sm:text-[14px] uppercase tracking-[0.14em] text-primary font-medium mb-3">
                Patient Questions
              </p>
              <h2
                id="faq-heading"
                className="font-display text-[#212122] font-medium leading-[1.09] tracking-[-0.03em]"
                style={{ fontSize: "clamp(2rem, 3.8vw, 3.5rem)" }}
              >
                Reliable, Modern Dentistry
              </h2>
            </BlurFade>

            <Accordion
              type="single"
              collapsible
              defaultValue="faq-0"
              className="border-t border-border"
            >
              {FAQS.map((item, idx) => (
                <AccordionItem key={item.q} value={`faq-${idx}`}>
                  <AccordionTrigger className="text-base sm:text-[18px] font-medium text-[#212122]">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm sm:text-base text-[#55585E]">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* Right 50%: Consultation Visual + Dual Teal & Dark Stat Cards */}
          <div className="lg:col-span-6 space-y-5">
            <div className="hover-zoom-group relative aspect-[16/10] w-full rounded-[14px] overflow-hidden bg-muted shadow-soft border border-border">
              <Image
                src="/images/faq-consultation.jpg"
                alt="Dentist explaining a digital 3D tooth scan to a relaxed patient in consultation"
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover object-center hover-zoom-img"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="rounded-[14px] bg-[#0E7490] text-white p-7 sm:p-8 flex flex-col justify-between min-h-[176px]">
                <div className="text-xs font-semibold uppercase tracking-wider text-cyan-100">
                  OPD Availability
                </div>
                <div className="mt-4">
                  <div className="font-display text-5xl sm:text-[56px] font-bold leading-none tracking-tight text-white">
                    7
                  </div>
                  <p className="text-sm text-cyan-50 mt-2 font-medium">
                    Days/Week OPD (Sunday: short hours)
                  </p>
                </div>
              </div>

              <div className="rounded-[14px] bg-[#171723] text-white p-7 sm:p-8 flex flex-col justify-between min-h-[176px]">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#CBC9CE]">
                  Typical Single-Sitting RCT
                </div>
                <div className="mt-4">
                  <div className="font-display text-5xl sm:text-[56px] font-bold leading-none tracking-tight text-white">
                    <NumberTicker value={45} />
                    <span className="text-2xl font-medium ml-1">m</span>
                  </div>
                  <p className="text-sm text-[#CBC9CE] mt-2 font-medium">
                    Class-B Sterile
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
