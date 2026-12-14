"use client";

import React, { useState } from "react";
import { AlertTriangle, ArrowRight, Check, MapPin, MessageCircle, Phone } from "lucide-react";
import { Treatment } from "@/lib/types";
import { DEFAULT_TREATMENTS } from "@/lib/data";

export default function AppointmentSection({ treatments }: { treatments?: Treatment[] }) {
  const treatmentOptions =
    treatments && treatments.length > 0 ? treatments : DEFAULT_TREATMENTS;

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: treatmentOptions[0]?.title || "Painless Root Canal",
    preferredShift: "Morning OPD (09:30 AM – 01:30 PM)",
    preferredDate: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const todayIso = new Date().toISOString().split("T")[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const trimmedName = formData.name.trim();
    const digitsOnly = formData.phone.trim().replace(/\D/g, "");

    if (!trimmedName) {
      setSubmitError("Please enter the patient's name.");
      return;
    }
    if (digitsOnly.length < 8) {
      setSubmitError("Please enter a valid phone number (at least 8 digits).");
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
      className="py-14 sm:py-20 bg-muted border-b border-border scroll-mt-24 sm:scroll-mt-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-2xl mb-10 sm:mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-accent block mb-2">
            Book Visit &amp; Location
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-normal text-primary font-display tracking-tight">
            Schedule your appointment or visit our clinic.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Clinic Info, Timings & Direct Contact */}
          <div className="lg:col-span-5 rounded-md bg-surface p-6 sm:p-8 border border-border shadow-soft space-y-6">
            <div>
              <span className="text-xs font-bold text-primary uppercase tracking-wider block mb-1.5">
                Clinic Address &amp; Access
              </span>
              <p className="text-base font-semibold text-primary">
                Sai Dental Clinic &amp; Implant Centre
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                Ground Floor, 12th Main Road, Indiranagar, Bengaluru &ndash; 560038
              </p>
              <p className="text-xs text-accent mt-1.5 font-medium">
                Landmark: Opposite Central Park, 150m from Metro Exit 2
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                &bull; Ground-floor step-free access &bull; Dedicated parking
              </p>
              <a
                href="https://maps.google.com/?q=12th+Main+Road,+Indiranagar,+Bengaluru+560038"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 mt-3 text-xs font-semibold text-primary hover:text-accent underline"
              >
                <MapPin className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                <span>Open in Google Maps</span>
              </a>
            </div>

            <div className="pt-5 border-t border-border/70">
              <span className="text-xs font-bold text-primary uppercase tracking-wider block mb-2">
                OPD Consultation Timings
              </span>
              <div className="space-y-1.5 text-xs sm:text-sm text-foreground">
                <div className="flex justify-between gap-2">
                  <span className="text-muted-foreground">Morning Shift:</span>
                  <span className="font-semibold text-primary">
                    09:30 AM &ndash; 01:30 PM (Mon&ndash;Sat)
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-muted-foreground">Evening Shift:</span>
                  <span className="font-semibold text-primary">
                    05:00 PM &ndash; 08:30 PM (Mon&ndash;Sat)
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-muted-foreground">Sunday Clinic:</span>
                  <span className="font-semibold text-accent">
                    10:00 AM &ndash; 01:30 PM
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-5 border-t border-border/70 flex flex-col sm:flex-row gap-3">
              <a
                href="tel:+919800000000"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] py-2.5 px-4 rounded-sm bg-secondary text-primary text-xs sm:text-sm font-semibold border border-border hover:bg-secondary/70 transition-colors"
              >
                <Phone className="w-4 h-4 text-accent" aria-hidden="true" />
                <span>+91 98000 00000</span>
              </a>

              <a
                href="https://wa.me/919800000000"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] py-2.5 px-4 rounded-sm bg-emerald-50 text-emerald-900 text-xs sm:text-sm font-semibold border border-emerald-200 hover:bg-emerald-100 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                <span>WhatsApp Desk</span>
              </a>
            </div>
          </div>

          {/* Right Column: Appointment Booking Form */}
          <div
            id="appointment-booking"
            className="lg:col-span-7 rounded-md bg-surface p-6 sm:p-8 border border-border shadow-soft"
          >
            {submitted ? (
              <div className="space-y-4 text-center py-6" role="status" aria-live="polite">
                <div className="w-12 h-12 rounded-full bg-secondary text-primary flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6 text-accent" aria-hidden="true" />
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-xl font-normal text-primary font-display">
                    Appointment Request Recorded
                  </h3>
                  <p className="text-sm text-muted-foreground max-w-md mx-auto">
                    Thank you, <strong className="text-primary">{formData.name || "Patient"}</strong>. Our reception desk will confirm your slot for{" "}
                    <span className="font-semibold text-primary">{formData.service}</span>.
                  </p>
                </div>

                <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={whatsappDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-sm bg-[#25D366] text-white text-sm font-semibold shadow-soft hover:bg-[#1eb353] transition-colors"
                  >
                    <span>Confirm via WhatsApp</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-sm bg-background text-primary border border-border text-sm font-semibold hover:bg-muted transition-colors cursor-pointer"
                  >
                    Edit Details
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="flex items-center justify-between border-b border-border/60 pb-3">
                  <span className="text-xs font-bold text-primary uppercase tracking-wider">
                    Quick Reservation Form
                  </span>
                  <span className="text-xs text-muted-foreground">Zero Waiting Slots</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="name-input" className="text-xs font-bold text-primary block">
                      Patient Name *
                    </label>
                    <input
                      id="name-input"
                      type="text"
                      required
                      placeholder="e.g. Ramesh Kumar"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-sm border border-border bg-surface text-sm text-foreground focus:border-accent outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="phone-input" className="text-xs font-bold text-primary block">
                      Phone Number *
                    </label>
                    <input
                      id="phone-input"
                      type="tel"
                      required
                      placeholder="+91 98000 00000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-sm border border-border bg-surface text-sm text-foreground focus:border-accent outline-none"
                    />
                    <p className="text-[11px] text-muted-foreground">
                      Used only by reception to confirm your slot.
                    </p>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="treatment-input" className="text-xs font-bold text-primary block">
                    Treatment Needed *
                  </label>
                  <select
                    id="treatment-input"
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-sm border border-border bg-surface text-sm text-foreground focus:border-accent outline-none"
                  >
                    {treatmentOptions.map((item) => (
                      <option key={item.id || item.slug} value={item.title}>
                        {item.title}
                      </option>
                    ))}
                    <option value="General Checkup & Consultation">
                      General Checkup &amp; Consultation
                    </option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="shift-input" className="text-xs font-bold text-primary block">
                      Preferred OPD Shift
                    </label>
                    <select
                      id="shift-input"
                      value={formData.preferredShift}
                      onChange={(e) =>
                        setFormData({ ...formData, preferredShift: e.target.value })
                      }
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-sm border border-border bg-surface text-sm text-foreground focus:border-accent outline-none"
                    >
                      <option value="Morning OPD (09:30 AM – 01:30 PM)">
                        Morning Shift (09:30 AM &ndash; 01:30 PM)
                      </option>
                      <option value="Evening OPD (05:00 PM – 08:30 PM)">
                        Evening Shift (05:00 PM &ndash; 08:30 PM)
                      </option>
                      <option value="Sunday Clinic (10:00 AM – 01:30 PM)">
                        Sunday Morning (10:00 AM &ndash; 01:30 PM)
                      </option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="date-input" className="text-xs font-bold text-primary block">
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
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-sm border border-border bg-surface text-sm text-foreground focus:border-accent outline-none"
                    />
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

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-sm bg-primary hover:bg-primary-hover disabled:bg-slate-400 text-primary-foreground text-sm font-semibold shadow-soft transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Recording Request...</span>
                    </span>
                  ) : (
                    <>
                      <span>Request Appointment</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
