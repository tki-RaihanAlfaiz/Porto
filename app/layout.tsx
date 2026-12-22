import type { Metadata } from "next";
import { Barlow_Condensed, Instrument_Sans, Instrument_Serif, Spline_Sans_Mono } from "next/font/google";
import "./globals.css";

const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument-serif" });
const sans = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument-sans" });
const mono = Spline_Sans_Mono({ subsets: ["latin"], variable: "--font-spline-mono" });
const barlow = Barlow_Condensed({ subsets: ["latin"], weight: "800", variable: "--font-barlow" });

export const metadata: Metadata = {
  title: "Muhammad Raihan Alfaiz — Full Stack Developer",
  description: "Portfolio of Muhammad Raihan Alfaiz, a full stack developer based in Depok, Indonesia.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable} ${barlow.variable}`}>
      <body className="bg-canvas font-sans text-ink antialiased selection:bg-olive-soft">{children}</body>
    </html>
  );
}
