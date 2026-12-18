"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ArrowRight, Phone } from "lucide-react";

export default function MobileStickyBar() {
  const [visible, setVisible] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const heroEl = document.getElementById("hero");
    if (!heroEl) return;

    const updateVisibility = () => {
      const rect = heroEl.getBoundingClientRect();
      setVisible(rect.bottom <= 80);
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: "100%" }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0, y: 0 } : { opacity: 0, y: "100%" }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.24, ease: "easeOut" }}
          className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-surface/95 backdrop-blur-md border-t border-border px-4 py-2.5 shadow-[0_-6px_20px_-6px_rgba(23,23,35,0.12)]"
        >
          <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
            <a
              href="tel:+919800000000"
              className="btn-pill inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-2.5 rounded-full border border-border bg-surface text-[#212122] text-sm font-semibold hover:border-primary hover:text-primary"
            >
              <Phone className="w-4 h-4 text-primary" aria-hidden="true" />
              <span>Call</span>
            </a>

            <a
              href="#contact"
              onClick={scrollToContact}
              className="btn-pill inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-2.5 rounded-full bg-primary hover:bg-primary-hover text-white text-sm font-semibold"
            >
              <span>Book</span>
              <ArrowRight className="w-4 h-4 btn-arrow" aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
