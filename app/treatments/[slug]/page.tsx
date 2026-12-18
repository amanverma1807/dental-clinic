import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, ShieldCheck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { PageFade } from "@/components/ui/page-fade";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  getTreatmentBySlug,
  getTreatmentDetails,
  getTreatments,
} from "@/lib/data";

export const instant = false;

interface TreatmentPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: TreatmentPageProps): Promise<Metadata> {
  const { slug } = await params;
  const treatment = await getTreatmentBySlug(slug);

  if (!treatment) {
    return {
      title: "Treatment Not Found | Sai Dental Clinic",
    };
  }

  const description =
    treatment.description ||
    treatment.benefit ||
    `Learn about ${treatment.title} at Sai Dental Clinic & Implant Centre, Indiranagar, Bengaluru.`;

  return {
    title: `${treatment.title} | Sai Dental Clinic & Implant Centre (Demo)`,
    description,
    openGraph: {
      title: `${treatment.title} | Sai Dental Clinic`,
      description,
      type: "article",
    },
  };
}

export default async function TreatmentDetailPage({ params }: TreatmentPageProps) {
  const { slug } = await params;
  const [treatment, allTreatments] = await Promise.all([
    getTreatmentBySlug(slug),
    getTreatments(),
  ]);

  if (!treatment) {
    notFound();
  }

  const details = getTreatmentDetails(treatment);
  const relatedTreatments = allTreatments
    .filter((item) => item.slug !== treatment.slug)
    .slice(0, 3);
  const bookHref = `/?treatment=${encodeURIComponent(treatment.title)}#contact`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    name: treatment.title,
    description: treatment.description || treatment.benefit,
    howPerformed: details.steps.map((s) => `${s.title}: ${s.detail}`).join(" "),
    provider: {
      "@type": "Dentist",
      name: "Sai Dental Clinic & Implant Centre",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Ground Floor, 12th Main Road, Indiranagar",
        addressLocality: "Bengaluru",
        postalCode: "560038",
        addressCountry: "IN",
      },
      telephone: "+919800000000",
    },
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Navbar />

      <PageFade className="flex-1 flex flex-col">
        <main className="flex-1 flex flex-col">
        {/* Treatment Hero & Breadcrumb */}
        <section className="bg-[#F7F9FB] border-b border-border py-12 sm:py-16 lg:py-20">
          <div className="max-w-[1290px] mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-8">
              <Link
                href="/#treatments"
                className="inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-[#55585E] hover:text-primary transition-colors"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Back to All Treatments</span>
              </Link>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-7 space-y-6">
                <p className="text-[13px] sm:text-sm uppercase tracking-[0.14em] text-primary font-medium">
                  Clinical Procedure Guide
                </p>

                <h1
                  className="font-display font-medium text-[#212122] leading-[1.08] tracking-[-0.03em]"
                  style={{ fontSize: "clamp(2.25rem, 4.4vw, 3.75rem)" }}
                >
                  {treatment.title}
                </h1>

                <p className="text-base sm:text-lg text-[#55585E] leading-relaxed max-w-2xl">
                  {treatment.benefit}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 rounded-[14px] bg-surface border border-border flex items-start gap-3">
                    <Clock className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-[#212122]">
                        Visit Timeline
                      </div>
                      <p className="text-sm text-[#55585E] mt-1">
                        {details.durationLabel}
                      </p>
                    </div>
                  </div>

                  <div className="p-4 rounded-[14px] bg-surface border border-border flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-[#212122]">
                        Patient Comfort
                      </div>
                      <p className="text-sm text-[#55585E] mt-1">
                        {details.comfortNote}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <Link
                    href={bookHref}
                    className="btn-pill inline-flex items-center justify-center gap-2 min-h-[48px] px-8 py-3.5 rounded-full bg-primary hover:bg-primary-hover text-white text-sm sm:text-base font-medium"
                  >
                    <span>Book {treatment.title}</span>
                    <ArrowRight className="w-4 h-4 btn-arrow" aria-hidden="true" />
                  </Link>
                  <a
                    href="tel:+919800000000"
                    className="btn-pill inline-flex items-center justify-center min-h-[48px] px-6 py-3.5 rounded-full border border-border bg-surface text-[#212122] text-sm font-semibold hover:border-primary hover:text-primary"
                  >
                    Call +91 98000 00000
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative aspect-[4/3] w-full rounded-[14px] overflow-hidden bg-[#171723] shadow-soft">
                  <Image
                    src="/images/dental-suite.jpg"
                    alt={`${treatment.title} suite at Sai Dental Clinic`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-[60%_45%]"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Clinical Overview + Step-by-Step Procedure */}
        <section className="py-14 sm:py-20 bg-surface border-b border-border">
          <div className="max-w-[1290px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-5 space-y-4">
                <p className="text-[13px] uppercase tracking-[0.14em] text-accent font-medium">
                  Clinical Overview
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#212122] tracking-tight">
                  What to expect during your visit.
                </h2>
                <p className="text-base text-[#55585E] leading-relaxed">
                  {treatment.description || treatment.benefit}
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {details.steps.map((step, idx) => (
                  <div
                    key={step.title}
                    className="p-6 rounded-[14px] bg-[#F7F9FB] border border-border space-y-2.5"
                  >
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                      <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Step {idx + 1}</span>
                    </div>
                    <h3 className="font-display text-lg font-medium text-[#212122]">
                      {step.title}
                    </h3>
                    <p className="text-sm text-[#55585E] leading-relaxed">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Treatment-Specific FAQs */}
        <section className="py-14 sm:py-20 bg-[#F7F9FB] border-b border-border">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <p className="text-[13px] uppercase tracking-[0.14em] text-primary font-medium mb-2">
                Procedure Questions
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#212122] tracking-tight">
                Common questions about {treatment.title}
              </h2>
            </div>

            <div className="rounded-[14px] bg-surface border border-border px-5 sm:px-7">
              <Accordion type="single" collapsible defaultValue="item-0">
                {details.faqs.map((faq, idx) => (
                  <AccordionItem
                    key={faq.q}
                    value={`item-${idx}`}
                    className={idx === details.faqs.length - 1 ? "border-b-0" : ""}
                  >
                    <AccordionTrigger className="text-base sm:text-lg font-medium text-[#212122]">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-sm sm:text-base text-[#55585E]">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        {/* Related Treatments */}
        {relatedTreatments.length > 0 && (
          <section className="py-14 sm:py-20 bg-surface border-b border-border">
            <div className="max-w-[1290px] mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#212122] mb-8">
                Other Dental Treatments
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedTreatments.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/treatments/${item.slug}`}
                    className="p-6 rounded-[14px] bg-[#F7F9FB] border border-border hover:border-primary/45 hover:bg-surface transition-colors flex flex-col justify-between gap-4"
                  >
                    <div>
                      <h3 className="font-display text-xl font-medium text-[#212122]">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#55585E] mt-2 leading-relaxed">
                        {item.benefit}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                      <span>View Procedure</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Direct Booking CTA Band */}
        <section className="bg-[#171723] text-white py-14 sm:py-20">
          <div className="max-w-[1290px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl sm:text-4xl font-medium text-white tracking-tight">
                Ready to discuss {treatment.title}?
              </h2>
              <p className="text-sm sm:text-base text-[#CBC9CE] mt-2">
                Reserve a zero-wait consultation slot in Indiranagar, Bengaluru.
              </p>
            </div>
            <Link
              href={bookHref}
              className="btn-pill inline-flex items-center justify-center gap-2 min-h-[48px] px-9 py-3.5 rounded-full bg-primary hover:bg-primary-hover text-white text-sm sm:text-base font-medium shrink-0"
            >
              <span>Book Consultation</span>
              <ArrowRight className="w-4 h-4 btn-arrow" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>
      </PageFade>

      <Footer />
      <WhatsAppButton treatments={allTreatments} />
    </div>
  );
}
