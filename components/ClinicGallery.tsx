"use client";

import React from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Keyboard, Navigation, Pagination } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { Magnet } from "@/components/ui/magnet";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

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
    src: "/images/dental-suite.jpg",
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

export default function ClinicGallery() {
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
                className="gallery-prev btn-pill inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#171723] hover:bg-primary text-white cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
            </Magnet>
            <Magnet padding={24} magnetStrength={8}>
              <button
                type="button"
                aria-label="Next clinic photo"
                className="gallery-next btn-pill inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#171723] hover:bg-primary text-white cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </Magnet>
          </div>
        </div>

        {/* Swiper Carousel (Ref: S10) */}
        <Swiper
          modules={[Navigation, Pagination, Keyboard, A11y]}
          spaceBetween={24}
          slidesPerView={1.12}
          speed={500}
          keyboard={{ enabled: true }}
          navigation={{
            prevEl: ".gallery-prev",
            nextEl: ".gallery-next",
          }}
          pagination={{
            el: ".gallery-pagination",
            clickable: true,
          }}
          breakpoints={{
            640: { slidesPerView: 2, spaceBetween: 24 },
            1024: { slidesPerView: 3, spaceBetween: 28 },
          }}
          className="!pb-2"
        >
          {GALLERY_SLIDES.map((slide) => (
            <SwiperSlide key={slide.label} className="h-auto">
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

        <div className="gallery-pagination mt-6 flex items-center justify-center gap-2 [&_.swiper-pagination-bullet]:w-2.5 [&_.swiper-pagination-bullet]:h-2.5 [&_.swiper-pagination-bullet]:rounded-full [&_.swiper-pagination-bullet]:bg-[#CBD5E1] [&_.swiper-pagination-bullet-active]:bg-[#6F51C7] [&_.swiper-pagination-bullet]:cursor-pointer" />
      </div>
    </section>
  );
}
