"use client";

import React, { useState, useEffect } from "react";
import { ArrowRight, X } from "lucide-react";
import { Treatment } from "@/lib/types";
import { DEFAULT_TREATMENTS } from "@/lib/data";

/**
 * CLINIC WHATSAPP CONFIGURATION
 * Replace CLINIC_PHONE_NUMBER with your registered WhatsApp Business number for production.
 * Format: Country code without '+' followed by phone digits (e.g., '919800000000' for India).
 */
const CLINIC_PHONE_NUMBER = "919800000000";
const DEFAULT_MESSAGE =
  "Hello Sai Dental Clinic, I would like to inquire about booking a dental consultation.";

export default function WhatsAppButton({ treatments }: { treatments?: Treatment[] }) {
  const treatmentOptions =
    treatments && treatments.length > 0 ? treatments : DEFAULT_TREATMENTS;

  const [isHovered, setIsHovered] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [treatment, setTreatment] = useState("General Dental Inquiry");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [stickyBarActive, setStickyBarActive] = useState(false);

  useEffect(() => {
    const heroEl = document.getElementById("hero");
    if (!heroEl) return;

    const updateClearance = () => {
      const rect = heroEl.getBoundingClientRect();
      setStickyBarActive(rect.bottom <= 80);
    };

    updateClearance();
    window.addEventListener("scroll", updateClearance, { passive: true });
    return () => window.removeEventListener("scroll", updateClearance);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    if (modalOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modalOpen]);

  const directWhatsappUrl = `https://wa.me/${CLINIC_PHONE_NUMBER}?text=${encodeURIComponent(
    DEFAULT_MESSAGE
  )}`;

  const handlePreChatSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const cleanPhone = phone.trim().replace(/\D/g, "");
    if (!name.trim()) {
      setErrorMessage("Please enter your name.");
      return;
    }
    if (cleanPhone.length < 8) {
      setErrorMessage("Please enter a valid phone number (min 8 digits).");
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          treatment: treatment,
          message: `WhatsApp consultation request from website visitor for ${treatment}.`,
          source: "whatsapp",
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Could not record enquiry");
      }

      const customMessage = `Hello Sai Dental Clinic, my name is ${name.trim()}. I would like to consult with the doctor regarding ${treatment}. Phone: ${phone.trim()}`;
      const targetUrl = `https://wa.me/${CLINIC_PHONE_NUMBER}?text=${encodeURIComponent(
        customMessage
      )}`;

      setModalOpen(false);
      window.open(targetUrl, "_blank", "noopener,noreferrer");
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Error saving consultation request";
      setErrorMessage(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div
        className={`fixed right-4 md:bottom-6 md:right-6 z-40 flex items-center gap-3 pointer-events-auto transition-[bottom] duration-200 ease-out ${
          stickyBarActive ? "bottom-[76px]" : "bottom-4"
        }`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div
          className={`hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-[#171723] text-white text-xs font-medium shadow-md border border-[#34343F] transition-all duration-300 ${
            isHovered && !modalOpen
              ? "opacity-100 translate-x-0"
              : "opacity-0 translate-x-2 pointer-events-none"
          }`}
          role="tooltip"
          id="whatsapp-tooltip"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true" />
          <span>Chat with Clinic Reception</span>
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(!modalOpen)}
          aria-label="Open WhatsApp consultation desk"
          aria-describedby="whatsapp-tooltip"
          className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-[#0A2917] shadow-[0_6px_20px_rgba(37,211,102,0.4)] animate-whatsapp-float transition-transform hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0A2917]/40 focus-visible:ring-offset-2 cursor-pointer"
        >
          <svg
            className="w-7 h-7 fill-current"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M12.031 2C6.495 2 2 6.495 2 12.031c0 1.908.535 3.69 1.463 5.215L2 22l4.896-1.428A9.972 9.972 0 0012.031 22C17.568 22 22 17.505 22 12.031 22 6.495 17.568 2 12.031 2zm0 18.257c-1.592 0-3.08-.43-4.364-1.182l-.312-.185-3.23.942.946-3.149-.204-.326A8.22 8.22 0 013.774 12.03c0-4.553 3.704-8.257 8.257-8.257 4.553 0 8.257 3.704 8.257 8.257 0 4.553-3.704 8.257-8.257 8.257zm4.524-6.177c-.248-.124-1.466-.723-1.694-.805-.227-.082-.393-.124-.559.124-.165.248-.641.805-.786.971-.144.165-.29.186-.538.062-.248-.124-1.047-.386-1.995-1.231-.737-.658-1.235-1.47-1.38-1.718-.144-.248-.015-.382.109-.505.112-.111.248-.29.372-.435.124-.144.165-.248.248-.413.082-.165.041-.31-.021-.435-.062-.124-.559-1.346-.765-1.844-.201-.486-.405-.419-.559-.427-.144-.007-.31-.009-.476-.009-.165 0-.435.062-.662.31-.227.248-.869.849-.869 2.071 0 1.222.89 2.403 1.014 2.568.124.165 1.751 2.673 4.242 3.748.593.256 1.056.409 1.417.524.595.189 1.137.162 1.565.098.478-.071 1.466-.599 1.673-1.178.207-.579.207-1.075.144-1.178-.062-.103-.227-.165-.475-.289z" />
          </svg>
        </button>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-3 sm:p-4 bg-[#171723]/55 backdrop-blur-xs">
          <div
            className="w-full max-w-md rounded-[14px] bg-surface border border-border shadow-elevated overflow-hidden"
            role="dialog"
            aria-modal="true"
            aria-labelledby="whatsapp-modal-title"
          >
            <div className="bg-[#171723] text-white p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#25D366] text-[#0A2917] flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12.031 2C6.495 2 2 6.495 2 12.031c0 1.908.535 3.69 1.463 5.215L2 22l4.896-1.428A9.972 9.972 0 0012.031 22C17.568 22 22 17.505 22 12.031 22 6.495 17.568 2 12.031 2zm0 18.257c-1.592 0-3.08-.43-4.364-1.182l-.312-.185-3.23.942.946-3.149-.204-.326A8.22 8.22 0 013.774 12.03c0-4.553 3.704-8.257 8.257-8.257 4.553 0 8.257 3.704 8.257 8.257 0 4.553-3.704 8.257-8.257 8.257z" />
                  </svg>
                </div>
                <div>
                  <h3 id="whatsapp-modal-title" className="text-sm font-semibold text-white">
                    Sai Dental Clinic &bull; WhatsApp Desk
                  </h3>
                  <p className="text-xs text-[#CBC9CE]">
                    Direct reception consultation
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="w-11 h-11 rounded-full flex items-center justify-center text-[#CBC9CE] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Close WhatsApp dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handlePreChatSubmit} className="p-5 space-y-4 bg-surface text-[#212122]" noValidate>
              <p className="text-xs sm:text-sm text-[#55585E] leading-relaxed">
                Enter your details to connect with our clinical team. Your inquiry is logged for faster reception triage.
              </p>

              {errorMessage && (
                <div
                  role="alert"
                  className="p-3 rounded-sm bg-red-50 border border-red-200 text-error text-xs sm:text-sm"
                >
                  {errorMessage}
                </div>
              )}

              <div className="space-y-1.5">
                <label htmlFor="wa-name-input" className="text-xs font-semibold text-[#212122] block">
                  Your Full Name *
                </label>
                <input
                  id="wa-name-input"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="e.g. Ananya Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full min-h-[44px] px-3 py-2 rounded-sm border border-border text-sm text-[#212122] transition-shadow duration-200 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/15 focus-visible:outline-none focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/15"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="wa-phone-input" className="text-xs font-semibold text-[#212122] block">
                  Mobile Number *
                </label>
                <input
                  id="wa-phone-input"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                  placeholder="+91 98000 00000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full min-h-[44px] px-3 py-2 rounded-sm border border-border text-sm text-[#212122] transition-shadow duration-200 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/15 focus-visible:outline-none focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/15"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="wa-treatment-input" className="text-xs font-semibold text-[#212122] block">
                  Treatment / Reason for Visit
                </label>
                <select
                  id="wa-treatment-input"
                  value={treatment}
                  onChange={(e) => setTreatment(e.target.value)}
                  className="w-full min-h-[44px] px-3 py-2 rounded-sm border border-border text-sm text-[#212122] bg-surface transition-shadow duration-200 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/15 focus-visible:outline-none focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/15"
                >
                  <option value="General Dental Inquiry">General Dental Inquiry</option>
                  {treatmentOptions.map((item) => (
                    <option key={item.id || item.slug} value={item.title}>
                      {item.title}
                    </option>
                  ))}
                  <option value="Tooth Pain / Emergency">Tooth Pain / Emergency</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
                className="btn-pill w-full inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-full bg-[#25D366] hover:bg-[#22c35e] disabled:bg-slate-300 text-[#0A2917] text-sm font-semibold shadow-soft cursor-pointer"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-[#0A2917]/30 border-t-[#0A2917] rounded-full animate-spin" />
                    <span>Connecting to WhatsApp...</span>
                  </span>
                ) : (
                  <>
                    <span>Continue to WhatsApp Chat</span>
                    <ArrowRight className="w-4 h-4 btn-arrow" aria-hidden="true" />
                  </>
                )}
              </button>

              <div className="text-center pt-2 border-t border-border">
                <a
                  href={directWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setModalOpen(false)}
                  className="inline-flex items-center justify-center gap-1 min-h-[36px] text-xs font-medium text-primary hover:underline py-1"
                >
                  <span>Skip &amp; open WhatsApp directly</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
