"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import type { Swiper as SwiperInstance } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Keyboard } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { Magnet } from "@/components/ui/magnet";

import "swiper/css";

const GALLERY_SLIDES = [
  {
    src: "/images/clinic-lounge.jpg",
    alt: "Calm architectural reception lounge with warm oak accents and indoor greenery",
    label: "Reception & Lounge",
    caption:
      "Serene daylight waiting area and reception desk designed to ease pre-visit anxiety.",
    darkBg: false,
    imgClass: "object-cover object-center",
  },
  {
    src: "/images/hero-suite.jpg",
    alt: "Modern daylight dental operatory suite overlooking greenery in Indiranagar",
    label: "Operatory Suite",
    caption:
      "Acoustic glass-walled clinical bay combining natural daylight with ergonomic treatment chairs.",
    darkBg: false,
    imgClass: "object-cover object-center",
  },
  {
    src: "/images/clinic-diagnostics.jpg",
    alt: "Wireless 3D intraoral dental scanner and chairside diagnostic monitor",
    label: "3D Digital Diagnostics",
    caption:
      "Instant digital impressions and high-definition tooth arch scans reviewed live chairside.",
    darkBg: false,
    imgClass: "object-cover object-center",
  },
  {
    src: "/images/clinic-sterilization.jpg",
    alt: "Glass-enclosed European Class-B autoclave sterilization bay with sealed instrument pouches",
    label: "Class-B Sterilization",
    caption:
      "Dedicated visible sterilization suite where vacuum-autoclaved pouches are prepped for every visit.",
    darkBg: false,
    imgClass: "object-cover object-center",
  },
];

const LOOP_SLIDES = [...GALLERY_SLIDES, ...GALLERY_SLIDES];

export default function ClinicGallery() {
  const swiperRef = useRef<SwiperInstance | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="py-14 sm:py-20 lg:py-24 bg-[#F7F9FB] border-b border-border scroll-mt-24 overflow-x-clip"
    >
      <div className="max-w-[1290px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row + Accessible Prev/Next Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-12">
          <BlurFade yOffset={12} className="max-w-2xl">
            <p className="text-[13px] sm:text-[14px] uppercase tracking-[0.14em] text-primary font-medium mb-3">
              Inside The Clinic
            </p>
            <h2
              id="gallery-heading"
              className="font-display text-[#212122] font-medium leading-[1.1] tracking-[-0.03em]"
              style={{ fontSize: "clamp(1.85rem, 3.6vw, 3.25rem)" }}
            >
              Designed for calm visits and clear diagnostics.
            </h2>
          </BlurFade>

          <div className="flex items-center gap-3 shrink-0">
            <Magnet padding={24} magnetStrength={8}>
              <button
                type="button"
                aria-label="Previous clinic photo"
                onClick={() => swiperRef.current?.slidePrev()}
                className="btn-pill inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#171723] hover:bg-primary text-white cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
            </Magnet>
            <Magnet padding={24} magnetStrength={8}>
              <button
                type="button"
                aria-label="Next clinic photo"
                onClick={() => swiperRef.current?.slideNext()}
                className="btn-pill inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#171723] hover:bg-primary text-white cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </Magnet>
          </div>
        </div>

        {/* Swiper Carousel (Ref: S10) */}
        <Swiper
          modules={[Keyboard, A11y]}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          onSlideChange={(swiper) => {
            setActiveIndex(swiper.realIndex % GALLERY_SLIDES.length);
          }}
          loop
          spaceBetween={24}
          slidesPerView={1.12}
          speed={420}
          keyboard={{ enabled: true }}
          breakpoints={{
            640: { slidesPerView: 2, spaceBetween: 24 },
            1024: { slidesPerView: 3, spaceBetween: 28 },
          }}
          className="!pb-2"
        >
          {LOOP_SLIDES.map((slide, idx) => (
            <SwiperSlide key={`${slide.label}-${idx}`} className="h-auto">
              <article className="hover-zoom-group h-full rounded-[14px] bg-surface border border-border overflow-hidden shadow-card flex flex-col">
                <div
                  className={`relative aspect-[4/3] w-full overflow-hidden ${
                    slide.darkBg ? "bg-[#171723]" : "bg-muted"
                  }`}
                >
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    sizes="(max-width: 640px) 86vw, (max-width: 1024px) 46vw, 380px"
                    className={`${slide.imgClass} hover-zoom-img`}
                  />
                </div>
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-accent block mb-1.5">
                      {slide.label}
                    </span>
                    <p className="text-sm text-[#55585E] leading-relaxed">
                      {slide.caption}
                    </p>
                  </div>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>

        <div
          className="mt-6 flex items-center justify-center gap-2"
          role="tablist"
          aria-label="Choose clinic gallery slide"
        >
          {GALLERY_SLIDES.map((slide, idx) => {
            const isCurrent = activeIndex === idx;
            return (
              <button
                key={slide.label}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                aria-label={`View ${slide.label}`}
                onClick={() => swiperRef.current?.slideToLoop(idx)}
                className="p-2 -m-1.5 cursor-pointer group"
              >
                <span
                  className={`block h-2.5 rounded-full transition-all duration-200 ${
                    isCurrent
                      ? "w-6 bg-[#6F51C7]"
                      : "w-2.5 bg-[#CBD5E1] group-hover:bg-[#9B9DA0]"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
