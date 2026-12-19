import React, { Suspense } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MarqueeStrip from "@/components/MarqueeStrip";
import Doctors from "@/components/Doctors";
import Treatments from "@/components/Treatments";
import ClinicGallery from "@/components/ClinicGallery";
import PatientExperience from "@/components/PatientExperience";
import FAQSection from "@/components/FAQSection";
import Testimonials from "@/components/Testimonials";
import AppointmentSection from "@/components/AppointmentSection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import MobileStickyBar from "@/components/MobileStickyBar";
import { getDoctorProfile, getTreatments } from "@/lib/data";

export const instant = false;

export default async function Home() {
  const [doctor, treatments] = await Promise.all([
    getDoctorProfile(),
    getTreatments(),
  ]);

  const clinicJsonLd = {
    "@context": "https://schema.org",
    "@type": ["Dentist", "LocalBusiness"],
    name: "Sai Dental Clinic & Implant Centre",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://saidentalclinic.example.com",
    telephone: "+919800000000",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Ground Floor, 12th Main Road, Indiranagar",
      addressLocality: "Bengaluru",
      addressRegion: "KA",
      postalCode: "560038",
      addressCountry: "IN",
    },
    openingHours: ["Mo-Sa 09:30-20:30", "Su 10:00-13:30"],
  };

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background text-foreground relative selection:bg-primary selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicJsonLd) }}
      />

      <Navbar />

      <main className="flex-1 flex flex-col">
        {/* 1. Hero Visual Stage & Asymmetric Intro */}
        <Hero doctor={doctor} />

        {/* 2. Clinic Highlights Ticker */}
        <MarqueeStrip />

        {/* 3. About Clinic, Specialist & Teal Statement Card */}
        <Doctors doctor={doctor} />

        {/* 4. Dynamic Treatments Grid (links to /treatments/[slug]) */}
        <Treatments treatments={treatments} />

        {/* 6. Clinic Environment & Diagnostics Carousel */}
        <ClinicGallery />

        {/* 7. 4-Column Clinical Standards */}
        <PatientExperience />

        {/* 8. FAQ Accordion + Dual Teal & Dark Animated Stat Cards */}
        <FAQSection />

        {/* 9. Sample Reviews (Demo) */}
        <Testimonials />

        {/* 10. Pre-Footer Dark Band & Quick Reservation Form */}
        <Suspense
          fallback={
            <section
              id="contact"
              className="py-16 sm:py-20 lg:py-24 bg-[#171723] text-white"
            >
              <div className="max-w-[1290px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="h-96 rounded-[14px] bg-[#1F1F2D] border border-[#34343F]" />
              </div>
            </section>
          }
        >
          <AppointmentSection treatments={treatments} />
        </Suspense>
      </main>

      <Footer />

      <MobileStickyBar />

      <WhatsAppButton treatments={treatments} />
    </div>
  );
}
