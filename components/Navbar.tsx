"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Menu, Phone, X } from "lucide-react";

const NAV_LINKS = [
  { id: "treatments", label: "Treatments" },
  { id: "about", label: "About Clinic" },
  { id: "why-us", label: "Standards" },
  { id: "faq", label: "FAQs" },
  { id: "contact", label: "Location & Timings" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 60);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "bg-surface/95 backdrop-blur-md border-b border-border shadow-soft"
          : "bg-surface/90 backdrop-blur-sm border-b border-border/70"
      }`}
    >
      {/* Top Advisory Bar */}
      <div className="bg-primary text-primary-foreground text-xs py-1.5 px-3 sm:px-6 border-b border-accent/30">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-sm bg-accent/60 text-white text-[11px] font-semibold border border-white/20">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              <span>Demo</span>
            </span>
            <span className="text-secondary/95">
              <span className="hidden sm:inline">Helpline: </span>
              <a
                href="tel:+919800000000"
                className="font-semibold text-white hover:underline"
              >
                +91 98000 00000
              </a>
            </span>
          </div>

          <div className="flex items-center gap-3 text-secondary/95">
            <span className="hidden md:inline">
              Mon–Sat 9:30 AM–8:30 PM &bull; Sun 10 AM–1:30 PM
            </span>
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-sm bg-emerald-500/20 text-emerald-100 text-[11px] font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              <span>OPD Open</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav
        className="max-w-7xl mx-auto px-3 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-2 sm:gap-4"
        aria-label="Main Navigation"
      >
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 sm:gap-3 group shrink min-w-0 rounded-sm"
        >
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-md bg-gradient-to-br from-primary to-accent text-white flex items-center justify-center shadow-soft shrink-0">
            <svg
              className="w-5 h-5 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.75}
                d="M7 4c-2.2 0-4 1.8-4 4 0 3 1.5 6 3 9.5 1 2.3 2.5 3.5 4 3.5 1.5 0 2-1.5 2-3 0-1.5.5-2 2-2s2 .5 2 2c0 1.5.5 3 2 3 1.5 0 3-1.2 4-3.5 1.5-3.5 3-6.5 3-9.5 0-2.2-1.8-4-4-4-2 0-3.5 1.2-5 3C9.5 5.2 9 4 7 4z"
              />
            </svg>
          </div>

          <div className="flex flex-col min-w-0">
            <span className="text-lg sm:text-xl font-normal text-primary font-display tracking-tight leading-tight truncate">
              Sai Dental Clinic
            </span>
            <span className="text-[11px] text-muted-foreground font-medium tracking-wide truncate hidden xs:block">
              Indiranagar, Bengaluru
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-7 text-sm font-medium text-foreground">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(link.id);
              }}
              className="hover:text-primary transition-colors cursor-pointer py-1"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right Action Cluster */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("contact");
            }}
            className="inline-flex items-center justify-center min-h-[40px] sm:min-h-[44px] px-4 sm:px-5 py-2 rounded-sm bg-primary hover:bg-primary-hover text-primary-foreground font-semibold text-xs sm:text-sm tracking-wide shadow-soft transition-colors cursor-pointer whitespace-nowrap touch-manipulation"
          >
            <span className="inline sm:hidden">Book</span>
            <span className="hidden sm:inline">Book Appointment</span>
          </a>

          {/* Mobile Hamburger Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden flex items-center justify-center w-11 h-11 rounded-sm text-primary hover:bg-secondary active:bg-secondary transition-colors cursor-pointer shrink-0 border border-border touch-manipulation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-border bg-surface px-4 py-4 shadow-lg">
          <div className="flex flex-col gap-1 text-sm font-medium text-foreground">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.id);
                }}
                className="py-3 px-2 text-left border-b border-secondary flex items-center justify-between text-foreground hover:text-primary hover:bg-muted/60 transition-colors cursor-pointer touch-manipulation rounded-sm"
              >
                <span>{link.label}</span>
                <ArrowRight className="w-4 h-4 text-accent" aria-hidden="true" />
              </a>
            ))}

            <div className="pt-3 flex flex-col gap-3">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("contact");
                }}
                className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] rounded-sm bg-primary hover:bg-primary-hover text-primary-foreground text-sm font-semibold shadow-soft cursor-pointer touch-manipulation"
              >
                <span>Book Appointment</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <div className="flex items-center justify-between text-xs text-muted-foreground pt-1 px-1">
                <a
                  href="tel:+919800000000"
                  className="inline-flex items-center gap-1.5 font-semibold text-primary hover:underline py-1"
                >
                  <Phone className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                  <span>+91 98000 00000</span>
                </a>
                <span className="text-success font-semibold">OPD Open Today</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
