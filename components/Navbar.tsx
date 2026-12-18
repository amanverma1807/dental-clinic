"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, MapPin, Menu, Phone, ToothbrushSparkles } from "lucide-react";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "treatments", label: "Treatments" },
  { id: "gallery", label: "Gallery" },
  { id: "faq", label: "FAQs" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    setMobileMenuOpen(false);
    if (pathname === "/") {
      e.preventDefault();
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        isScrolled
          ? "bg-surface/95 backdrop-blur-md border-b border-border shadow-soft"
          : "bg-[#F7F9FB]/95 backdrop-blur-sm"
      }`}
    >
      {/* Top Utility Bar (Ref: S1 #FAFAFA light neutral bar) */}
      <div className="bg-[#FAFAFA] text-[#55585E] text-[13px] leading-[18px] py-1.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1320px] mx-auto flex items-center justify-between gap-3 min-w-0">
          <div className="flex items-center gap-4 min-w-0">
            <span className="hidden md:inline truncate">
              Mon–Sat 9:30 AM – 8:30 PM &bull; Sun 10 AM – 1:30 PM
            </span>
            <a
              href="tel:+919800000000"
              className="inline-flex items-center gap-1.5 font-medium text-[#212122] hover:text-primary transition-colors shrink-0 py-0.5"
            >
              <Phone className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
              <span>+91 98000 00000</span>
            </a>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <span className="hidden sm:inline-flex items-center gap-1.5 truncate">
              <MapPin className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
              <span>12th Main Road, Indiranagar, Bengaluru</span>
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium text-[#212122]">
              <span className="w-1.5 h-1.5 rounded-full bg-success" aria-hidden="true" />
              <span>Demo &bull; OPD Open</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Header Navigation (Ref: S2 seamless #F7F9FB bar) */}
      <nav
        className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 py-3.5 lg:py-5 flex items-center justify-between gap-4 min-w-0"
        aria-label="Main Navigation"
      >
        <Link
          href="/"
          className="flex items-center gap-3 shrink min-w-0 rounded-sm"
        >
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-sm bg-dark text-white flex items-center justify-center shrink-0">
            <ToothbrushSparkles className="w-5 h-5 text-white" aria-hidden="true" />
          </div>

          <div className="flex flex-col min-w-0">
            <span className="text-lg sm:text-xl font-medium text-[#212122] font-display tracking-tight leading-tight truncate">
              Sai Dental Clinic
            </span>
            <span className="text-xs text-[#55585E] font-normal truncate hidden sm:block">
              Implant &amp; Restorative Centre
            </span>
          </div>
        </Link>

        {/* Desktop Links + Pill CTA (#6F51C7) */}
        <div className="hidden lg:flex items-center gap-8">
          <div className="flex items-center gap-6 text-[15px] leading-[22.5px] font-normal text-[#55585E]">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.id}
                href={`/#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className="px-2 py-2 hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <Link
            href="/#contact"
            onClick={(e) => handleNavClick(e, "contact")}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground text-sm font-medium transition-colors whitespace-nowrap"
          >
            <span>Book Appointment</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile / Tablet Actions + Sheet Drawer */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <Link
            href="/#contact"
            onClick={(e) => handleNavClick(e, "contact")}
            className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground text-xs sm:text-sm font-medium transition-colors whitespace-nowrap"
          >
            Book
          </Link>

          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open navigation menu"
                className="inline-flex items-center justify-center w-11 h-11 rounded-sm border border-border bg-surface text-foreground hover:bg-muted transition-colors cursor-pointer"
              >
                <Menu className="w-5 h-5" aria-hidden="true" />
              </button>
            </SheetTrigger>

            <SheetContent side="right" className="flex flex-col justify-between">
              <div>
                <SheetHeader className="pb-4 border-b border-border">
                  <SheetTitle>Sai Dental Clinic</SheetTitle>
                  <SheetDescription>
                    Indiranagar, Bengaluru &bull; Demo Portal
                  </SheetDescription>
                </SheetHeader>

                <div className="mt-4 flex flex-col gap-1">
                  {NAV_LINKS.map((link) => (
                    <Link
                      key={link.id}
                      href={`/#${link.id}`}
                      onClick={(e) => handleNavClick(e, link.id)}
                      className="flex items-center justify-between min-h-[48px] px-3 rounded-sm text-base font-medium text-foreground hover:bg-secondary hover:text-primary transition-colors"
                    >
                      <span>{link.label}</span>
                      <ArrowRight className="w-4 h-4 text-muted-foreground" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-border space-y-3">
                <Link
                  href="/#contact"
                  onClick={(e) => handleNavClick(e, "contact")}
                  className="w-full inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground text-sm font-medium transition-colors"
                >
                  <span>Book Appointment</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>

                <a
                  href="tel:+919800000000"
                  className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-full border border-border bg-background text-foreground text-sm font-medium hover:bg-secondary transition-colors"
                >
                  <Phone className="w-4 h-4 text-primary" aria-hidden="true" />
                  <span>Call +91 98000 00000</span>
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
      <ScrollProgress />
    </header>
  );
}
