import React, { Suspense } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MarqueeStrip from "@/components/MarqueeStrip";
import Doctors from "@/components/Doctors";
import PhilosophyBanner from "@/components/PhilosophyBanner";
import Treatments from "@/components/Treatments";
import ClinicGallery from "@/components/ClinicGallery";
import PatientExperience from "@/components/PatientExperience";
import FAQSection from "@/components/FAQSection";
import Testimonials from "@/components/Testimonials";
import AppointmentSection from "@/components/AppointmentSection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { getDoctorProfile, getTreatments } from "@/lib/data";

export const instant = false;

export default async function Home() {
  const [doctor, treatments] = await Promise.all([
    getDoctorProfile(),
    getTreatments(),
  ]);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground relative selection:bg-primary selection:text-white">
      <Navbar />

      <main className="flex-1 flex flex-col">
        {/* 1. Hero Visual Stage & Asymmetric Intro */}
        <Hero doctor={doctor} />

        {/* 2. Clinic Highlights Ticker */}
        <MarqueeStrip />

        {/* 3. About Clinic, Specialist & Teal Statement Card */}
        <Doctors doctor={doctor} />

        {/* 4. Clinical Philosophy Banner */}
        <PhilosophyBanner />

        {/* 5. Dynamic Treatments Grid (links to /treatments/[slug]) */}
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

      <WhatsAppButton treatments={treatments} />
    </div>
  );
}
