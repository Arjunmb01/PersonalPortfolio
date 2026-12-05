import { Manrope, Sora } from "next/font/google";

export const headingFont = Sora({
  subsets: ["latin"],
  weight: ["400", "600", "800"],
  display: "swap",
  variable: "--font-aurora-heading",
});

export const bodyFont = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-aurora-body",
});
