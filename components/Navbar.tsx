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

interface OpdStatus {
  isOpen: boolean;
  label: string;
}

function getKolkataOpdStatus(): OpdStatus {
  try {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).formatToParts(new Date());

    const weekday = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
    const hour = Number(parts.find((p) => p.type === "hour")?.value ?? "0") % 24;
    const minute = Number(parts.find((p) => p.type === "minute")?.value ?? "0");
    const mins = hour * 60 + minute;

    if (weekday === "Sun") {
      if (mins >= 600 && mins < 810) {
        return { isOpen: true, label: "Open now" };
      }
      if (mins < 600) {
        return { isOpen: false, label: "Closed - opens at 10:00 AM" };
      }
      return { isOpen: false, label: "Closed - opens at 9:30 AM" };
    }

    // Mon–Sat 9:30 AM – 8:30 PM
    if (mins >= 570 && mins < 1230) {
      return { isOpen: true, label: "Open now" };
    }
    if (mins < 570) {
      return { isOpen: false, label: "Closed - opens at 9:30 AM" };
    }
    // After 8:30 PM on Saturday, Sunday opens at 10:00 AM
    if (weekday === "Sat") {
      return { isOpen: false, label: "Closed - opens at 10:00 AM" };
    }
    return { isOpen: false, label: "Closed - opens at 9:30 AM" };
  } catch {
    return { isOpen: true, label: "Open now" };
  }
}

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [opdStatus, setOpdStatus] = useState<OpdStatus | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const updateStatus = () => setOpdStatus(getKolkataOpdStatus());
    const initTimer = window.setTimeout(updateStatus, 0);
    const intervalTimer = window.setInterval(updateStatus, 60_000);
    return () => {
      window.clearTimeout(initTimer);
      window.clearInterval(intervalTimer);
    };
  }, []);

  useEffect(() => {
    if (pathname !== "/") {
      return;
    }

    const sectionIds = NAV_LINKS.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const visibleRatios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleRatios.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRatio : 0
          );
        }

        let bestId = "";
        let bestRatio = 0;
        for (const id of sectionIds) {
          const ratio = visibleRatios.get(id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }
        if (bestRatio > 0) {
          setActiveSection(bestId);
        } else if (window.scrollY < 260) {
          setActiveSection("");
        }
      },
      {
        rootMargin: "-25% 0px -45% 0px",
        threshold: [0, 0.15, 0.4, 0.7],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  const effectiveActiveSection = pathname === "/" ? activeSection : "";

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
      <div className="bg-[#FAFAFA] text-[#55585E] text-[11px] sm:text-[13px] leading-[18px] py-1.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1320px] mx-auto flex items-center justify-between gap-2 sm:gap-3 min-w-0">
          <div className="flex items-center gap-4 shrink-0">
            <span className="hidden md:inline truncate">
              Mon–Sat 9:30 AM – 8:30 PM &bull; Sun 10 AM – 1:30 PM
            </span>
            <a
              href="tel:+919800000000"
              className="inline-flex items-center gap-1.5 font-medium text-[#212122] hover:text-primary transition-colors shrink-0 py-0.5 whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
              <span>+91 98000 00000</span>
            </a>
          </div>

          <div className="flex items-center gap-4 min-w-0">
            <span className="hidden sm:inline-flex items-center gap-1.5 truncate">
              <MapPin className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
              <span>12th Main Road, Indiranagar, Bengaluru</span>
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium text-[#212122] min-w-0">
              <span
                className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                  opdStatus === null
                    ? "bg-[#55585E]"
                    : opdStatus.isOpen
                    ? "bg-success"
                    : "bg-[#55585E]"
                }`}
                aria-hidden="true"
              />
              <span className="truncate">
                {opdStatus ? `Demo • ${opdStatus.label}` : "Demo"}
              </span>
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
            <span className="text-base sm:text-xl font-medium text-[#212122] font-display tracking-tight leading-tight truncate">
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
            {NAV_LINKS.map((link) => {
              const isActive = effectiveActiveSection === link.id;
              return (
                <Link
                  key={link.id}
                  href={`/#${link.id}`}
                  onClick={(e) => handleNavClick(e, link.id)}
                  data-active={isActive ? "true" : "false"}
                  className={`nav-link-underline px-2 py-2 rounded-sm transition-colors hover:text-[#212122] ${
                    isActive ? "text-[#212122] font-medium" : ""
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <Link
            href="/#contact"
            onClick={(e) => handleNavClick(e, "contact")}
            className="btn-pill inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground text-sm font-medium whitespace-nowrap"
          >
            <span>Book Appointment</span>
            <ArrowRight className="w-4 h-4 btn-arrow" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile / Tablet Actions + Sheet Drawer */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <Link
            href="/#contact"
            onClick={(e) => handleNavClick(e, "contact")}
            className="btn-pill inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground text-xs sm:text-sm font-medium whitespace-nowrap"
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
                  className="btn-pill w-full inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground text-sm font-medium"
                >
                  <span>Book Appointment</span>
                  <ArrowRight className="w-4 h-4 btn-arrow" aria-hidden="true" />
                </Link>

                <a
                  href="tel:+919800000000"
                  className="btn-pill w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-full border border-border bg-background text-foreground text-sm font-medium hover:bg-secondary"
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
