import type { Metadata, Viewport } from "next";
import { DM_Sans, Plus_Jakarta_Sans } from "next/font/google";
import Providers from "@/components/Providers";
import "./globals.css";

const plusJakartaDisplay = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const dmSansBody = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sai Dental Clinic & Implant Centre | Modern, Painless Dentistry (Demo)",
  description:
    "Experience calm, compassionate, and pain-free dentistry in Indiranagar, Bengaluru. Single-sitting root canals, invisible aligners, Swiss dental implants, and preventive care under Class-B sterilization.",
  keywords: [
    "dental clinic",
    "dentist in Bengaluru",
    "Sai Dental Clinic",
    "painless root canal",
    "dental implants",
    "clear aligners",
    "teeth whitening",
    "cosmetic dentistry",
  ],
};

export const viewport: Viewport = {
  themeColor: "#171723",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${plusJakartaDisplay.variable} ${dmSansBody.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-background text-foreground selection:bg-primary selection:text-white">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
