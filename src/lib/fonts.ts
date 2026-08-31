import {
  Cormorant_Garamond,
  Noto_Sans_Bengali,
  Noto_Serif_Bengali,
  Special_Elite,
} from "next/font/google";

/**
 * Typeface roles:
 *   bangla       — primary voice, all Bangla headings and body copy
 *   bangla-sans  — UI/dense contexts where the serif is too heavy
 *   serif        — Latin display and editorial lead paragraphs
 *   typewriter   — archival labels, metadata and buttons
 */

export const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

export const specialElite = Special_Elite({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-typewriter",
  display: "swap",
});

export const notoSerifBengali = Noto_Serif_Bengali({
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bangla",
  display: "swap",
});

export const notoSansBengali = Noto_Sans_Bengali({
  subsets: ["bengali"],
  weight: ["400", "500", "600"],
  variable: "--font-bangla-sans",
  display: "swap",
});

export const fontVariables = [
  cormorant.variable,
  specialElite.variable,
  notoSerifBengali.variable,
  notoSansBengali.variable,
].join(" ");
