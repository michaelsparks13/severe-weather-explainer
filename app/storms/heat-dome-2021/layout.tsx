import { Spectral, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import type { ReactNode } from "react";

const spectral = Spectral({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--the-dome-serif",
  display: "swap",
});
const instrument = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--the-dome-sans",
  display: "swap",
});
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--the-dome-mono",
  display: "swap",
});

export default function HeatDomeLayout({ children }: { children: ReactNode }) {
  return (
    <div className={`${spectral.variable} ${instrument.variable} ${jetbrains.variable}`}>
      {children}
    </div>
  );
}
