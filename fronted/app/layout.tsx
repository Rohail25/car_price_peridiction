import type { Metadata } from "next";
import { Instrument_Serif, Manrope, Sora } from "next/font/google";

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Qeemat — Pakistani Used Car Price Prediction",
    template: "%s · Qeemat",
  },
  description:
    "Estimate the market value of a used car in Pakistan using vehicle specifications, condition claims and 44 equipment indicators. Powered by a CatBoost model and a FastAPI backend.",
  keywords: [
    "Pakistani used car price",
    "car price prediction Pakistan",
    "used car valuation",
    "CatBoost",
    "PKR car estimate",
  ],
  openGraph: {
    title: "Qeemat — Know your car's real market worth",
    description:
      "A machine-learning valuation desk for Pakistan's used-car market. 66 model features, 44 equipment signals, one clear estimate in PKR.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Qeemat — Pakistani Used Car Price Prediction",
    description:
      "Equipment-aware used-car price estimates in Pakistani Rupees.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${manrope.variable} ${sora.variable} ${instrument.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="flex min-h-full flex-col overflow-x-clip bg-ink text-ivory"
      >
        <a
          href="#main-content"
          className="sr-only z-[100] rounded-full bg-champagne px-4 py-2 text-sm font-semibold text-midnight focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
