"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import {
  AlertTriangle,
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { Treatment } from "@/lib/types";
import { DEFAULT_TREATMENTS } from "@/lib/data";

function isValidIndianPhone(raw: string): boolean {
  const digits = raw.replace(/\D/g, "");
  let national = digits;
  if (digits.length === 12 && digits.startsWith("91")) {
    national = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith("0")) {
    national = digits.slice(1);
  }
  return /^[6-9]\d{9}$/.test(national);
}

const FORM_INPUT_CLASS =
  "w-full min-h-[44px] px-3.5 py-2 rounded-sm border border-border bg-surface text-sm text-[#212122] transition-shadow duration-200 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/15 focus-visible:outline-none focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/15";

const OPD_SHIFTS = [
  {
    value: "Morning OPD (09:30 AM – 01:30 PM)",
    shortLabel: "Morning",
    timeRange: "09:30 AM – 01:30 PM",
  },
  {
    value: "Evening OPD (05:00 PM – 08:30 PM)",
    shortLabel: "Evening",
    timeRange: "05:00 PM – 08:30 PM",
  },
  {
    value: "Sunday Clinic (10:00 AM – 01:30 PM)",
    shortLabel: "Sunday",
    timeRange: "10:00 AM – 01:30 PM",
  },
];

export default function AppointmentSection({
  treatments,
}: {
  treatments?: Treatment[];
}) {
  const searchParams = useSearchParams();
  const shouldReduceMotion = useReducedMotion();
  const treatmentOptions =
    treatments && treatments.length > 0 ? treatments : DEFAULT_TREATMENTS;

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: treatmentOptions[0]?.title || "Painless Root Canal",
    preferredShift: OPD_SHIFTS[0].value,
    preferredDate: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const queryTreatment = searchParams.get("treatment");

  useEffect(() => {
    if (!queryTreatment) return;
    const match = treatmentOptions.find(
      (t) =>
        t.title.toLowerCase() === queryTreatment.toLowerCase() ||
        t.slug.toLowerCase() === queryTreatment.toLowerCase()
    );
    const resolved = match ? match.title : queryTreatment;
    Promise.resolve().then(() => {
      setFormData((prev) =>
        prev.service === resolved ? prev : { ...prev, service: resolved }
      );
    });
  }, [queryTreatment, treatmentOptions]);

  const todayIso = new Date().toISOString().split("T")[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const trimmedName = formData.name.trim();

    if (!trimmedName) {
      setSubmitError("Please enter the patient's name.");
      return;
    }
    if (!isValidIndianPhone(formData.phone)) {
      setSubmitError(
        "Please enter a valid 10-digit Indian mobile number (with or without +91)."
      );
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          phone: formData.phone.trim(),
          treatment: formData.service,
          appointment_preference: `${formData.preferredShift}${
            formData.preferredDate ? ` | Date: ${formData.preferredDate}` : ""
          }`,
          source: "appointment",
        }),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.error || "Failed to submit appointment request");
      }

      setSubmitted(true);
    } catch (err: unknown) {
      const errorMsg =
        err instanceof Error
          ? err.message
          : "Network error. Please try again or call our reception.";
      setSubmitError(errorMsg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappDirectUrl = `https://wa.me/919800000000?text=${encodeURIComponent(
    `Hello Sai Dental Clinic, I would like to book an appointment for ${formData.name}. Treatment: ${formData.service}. Shift: ${formData.preferredShift}. Phone: ${formData.phone}`
  )}`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-16 sm:py-20 lg:py-24 bg-[#171723] text-white border-b border-[#34343F] scroll-mt-24 overflow-x-clip"
    >
      <div className="max-w-[1290px] mx-auto px-4 sm:px-6 lg:px-8">
        <BlurFade yOffset={12} className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-[13px] sm:text-[14px] uppercase tracking-[0.14em] text-[#35B8C0] font-medium mb-3">
            Book Visit &amp; Location
          </p>
          <h2
            id="contact-heading"
            className="font-display text-white font-medium leading-[1.09] tracking-[-0.03em]"
            style={{ fontSize: "clamp(2rem, 3.8vw, 3.25rem)" }}
          >
            Dental Care for Your Family
          </h2>
          <p className="mt-3 text-base text-[#CBC9CE] leading-relaxed">
            Reserve a zero-wait consultation slot in Indiranagar, Bengaluru or call our reception desk directly.
          </p>
        </BlurFade>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Clinic Info, Timings & Direct Contact */}
          <div className="lg:col-span-5 rounded-[14px] bg-[#1F1F2D] border border-[#34343F] overflow-hidden">
            <SpotlightCard
              spotlightColor="rgba(53, 184, 192, 0.14)"
              className="p-6 sm:p-8"
            >
              <div className="space-y-6">
            <div>
              <span className="text-xs font-semibold text-[#35B8C0] uppercase tracking-wider block mb-2">
                Clinic Address &amp; Access
              </span>
              <p className="text-base font-semibold text-white">
                Sai Dental Clinic &amp; Implant Centre
              </p>
              <p className="text-sm text-[#CBC9CE] mt-1">
                Ground Floor, 12th Main Road, Indiranagar, Bengaluru &ndash; 560038
              </p>
              <p className="text-xs text-[#35B8C0] mt-2 font-medium">
                Landmark: Opposite Central Park, 150m from Metro Exit 2
              </p>
              <p className="text-xs text-[#CBC9CE]/85 mt-1">
                &bull; Ground-floor step-free access &bull; Dedicated parking
              </p>
              <a
                href="https://maps.google.com/?q=12th+Main+Road,+Indiranagar,+Bengaluru+560038"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[44px] mt-2 text-xs font-semibold text-white hover:text-[#35B8C0] underline transition-colors rounded-sm"
              >
                <MapPin className="w-4 h-4 text-[#35B8C0]" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>

            <div className="pt-5 border-t border-[#34343F]">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#35B8C0] uppercase tracking-wider mb-3">
                <CalendarClock className="w-4 h-4" aria-hidden="true" />
                <span>OPD Consultation Timings</span>
              </span>
              <div className="space-y-2 text-xs sm:text-sm text-[#CBC9CE]">
                <div className="flex justify-between gap-2">
                  <span>Morning Shift:</span>
                  <span className="font-semibold text-white">
                    09:30 AM &ndash; 01:30 PM (Mon&ndash;Sat)
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span>Evening Shift:</span>
                  <span className="font-semibold text-white">
                    05:00 PM &ndash; 08:30 PM (Mon&ndash;Sat)
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span>Sunday Clinic:</span>
                  <span className="font-semibold text-[#35B8C0]">
                    10:00 AM &ndash; 01:30 PM
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-5 border-t border-[#34343F] flex flex-col sm:flex-row gap-3">
              <a
                href="tel:+919800000000"
                className="btn-pill inline-flex items-center justify-center gap-2 min-h-[44px] py-2.5 px-5 rounded-full bg-white text-[#171723] text-xs sm:text-sm font-semibold hover:bg-[#E4E9ED]"
              >
                <Phone className="w-4 h-4 text-[#6F51C7]" aria-hidden="true" />
                <span>+91 98000 00000</span>
              </a>

              <a
                href="https://wa.me/919800000000"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill inline-flex items-center justify-center gap-2 min-h-[44px] py-2.5 px-5 rounded-full bg-[#171723] text-white text-xs sm:text-sm font-semibold border border-[#34343F] hover:border-[#35B8C0]"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" aria-hidden="true" />
                <span>WhatsApp Desk</span>
              </a>
            </div>
              </div>
            </SpotlightCard>
          </div>

          {/* Right Column: Crisp White Appointment Booking Card */}
          <div
            id="appointment-booking"
            className="lg:col-span-7 rounded-[14px] bg-surface text-[#212122] p-6 sm:p-8 shadow-elevated"
          >
            {submitted ? (
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="space-y-4 text-center py-6"
                role="status"
                aria-live="polite"
              >
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.24, delay: 0.06, ease: "easeOut" }}
                  className="w-12 h-12 rounded-full bg-secondary text-primary flex items-center justify-center mx-auto"
                >
                  <CheckCircle2 className="w-6 h-6 text-primary" aria-hidden="true" />
                </motion.div>

                <div className="space-y-1.5">
                  <h3 className="text-xl font-medium text-[#212122] font-display">
                    Appointment Request Recorded
                  </h3>
                  <p className="text-sm text-[#55585E] max-w-md mx-auto">
                    Thank you, <strong className="text-[#212122]">{formData.name || "Patient"}</strong>. Our reception desk will confirm your slot for{" "}
                    <span className="font-semibold text-[#212122]">{formData.service}</span>.
                  </p>
                </div>

                <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={whatsappDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-pill w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full bg-[#25D366] text-[#0A2917] text-sm font-semibold shadow-soft hover:bg-[#22c35e]"
                  >
                    <span>Confirm via WhatsApp</span>
                    <ArrowRight className="w-4 h-4 btn-arrow" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="btn-pill w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-full bg-[#F7F9FB] text-[#212122] border border-border text-sm font-semibold hover:bg-muted cursor-pointer"
                  >
                    Edit Details
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <span className="text-xs font-bold text-[#212122] uppercase tracking-wider">
                    Quick Reservation Form
                  </span>
                  <span className="text-xs text-[#55585E]">Zero Waiting Slots</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="name-input" className="text-xs font-semibold text-[#212122] block">
                      Patient Name *
                    </label>
                    <input
                      id="name-input"
                      type="text"
                      autoComplete="name"
                      required
                      placeholder="e.g. Ramesh Kumar"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={FORM_INPUT_CLASS}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="phone-input" className="text-xs font-semibold text-[#212122] block">
                      Phone Number *
                    </label>
                    <input
                      id="phone-input"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      required
                      placeholder="+91 98000 00000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className={FORM_INPUT_CLASS}
                    />
                    <p className="text-xs text-[#55585E]">
                      10-digit Indian mobile number (+91 allowed).
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="treatment-input" className="text-xs font-semibold text-[#212122] block">
                      Treatment Needed *
                    </label>
                    <select
                      id="treatment-input"
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className={FORM_INPUT_CLASS}
                    >
                      {treatmentOptions.map((item) => (
                        <option key={item.id || item.slug} value={item.title}>
                          {item.title}
                        </option>
                      ))}
                      <option value="General Checkup & Consultation">
                        General Checkup &amp; Consultation
                      </option>
                      <option value="Not sure yet">Not sure yet</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="date-input" className="text-xs font-semibold text-[#212122] block">
                      Preferred Date
                    </label>
                    <input
                      id="date-input"
                      type="date"
                      min={todayIso}
                      value={formData.preferredDate}
                      onChange={(e) =>
                        setFormData({ ...formData, preferredDate: e.target.value })
                      }
                      className={FORM_INPUT_CLASS}
                    />
                  </div>
                </div>

                {/* 1-Tap layoutId OPD Shift Selector */}
                <div className="space-y-2">
                  <span className="text-xs font-semibold text-[#212122] block">
                    Preferred OPD Shift
                  </span>
                  <div
                    role="group"
                    aria-label="Preferred OPD Shift"
                    className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-1.5 rounded-[12px] bg-[#F7F9FB] border border-border"
                  >
                    {OPD_SHIFTS.map((shift) => {
                      const isSelected = formData.preferredShift === shift.value;
                      return (
                        <button
                          key={shift.value}
                          type="button"
                          onClick={() =>
                            setFormData({ ...formData, preferredShift: shift.value })
                          }
                          aria-pressed={isSelected}
                          className={`relative min-h-[48px] px-3 py-2 rounded-[8px] text-left transition-colors cursor-pointer ${
                            isSelected
                              ? "text-white"
                              : "text-[#212122] hover:bg-white/70"
                          }`}
                        >
                          {isSelected && (
                            <motion.span
                              layoutId="opdShiftPill"
                              transition={
                                shouldReduceMotion
                                  ? { duration: 0 }
                                  : { type: "spring", stiffness: 420, damping: 34 }
                              }
                              className="absolute inset-0 rounded-[8px] bg-primary"
                              aria-hidden="true"
                            />
                          )}
                          <span className="relative z-10 block text-xs font-semibold">
                            {shift.shortLabel}
                          </span>
                          <span
                            className={`relative z-10 block text-[11px] ${
                              isSelected ? "text-indigo-100" : "text-[#55585E]"
                            }`}
                          >
                            {shift.timeRange}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="p-3 rounded-sm bg-red-50 border border-red-200 text-error text-xs sm:text-sm flex items-center gap-2"
                  >
                    <AlertTriangle className="w-4 h-4 shrink-0 text-error" aria-hidden="true" />
                    <span>{submitError}</span>
                  </div>
                )}

                <div className="space-y-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    aria-busy={isSubmitting}
                    className="btn-pill w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-8 py-3.5 rounded-full bg-primary hover:bg-primary-hover disabled:bg-slate-400 text-white text-sm sm:text-base font-medium shadow-soft cursor-pointer disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Recording Request...</span>
                      </span>
                    ) : (
                      <>
                        <span>Request Appointment</span>
                        <ArrowRight className="w-4 h-4 btn-arrow" aria-hidden="true" />
                      </>
                    )}
                  </button>
                  <p className="text-xs text-[#55585E] text-center">
                    We&apos;ll call to confirm your slot.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
