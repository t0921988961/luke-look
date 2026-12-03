import localFont from "next/font/local";
import { Geist, Geist_Mono } from "next/font/google";

const boska = localFont({
  src: "../../assets/fonts/Boska-500.woff2",
  weight: "500",
  variable: "--font-boska",
  display: "swap",
});

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", weight: ["400", "500"] });

const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", preload: false });

export const latinClassName = `${boska.variable} ${geist.variable} ${geistMono.variable}`;
