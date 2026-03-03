import {
  Geist,
  Geist_Mono,
  Instrument_Sans,
  Inter,
  JetBrains_Mono,
  Mulish,
  Noto_Sans_Mono,
  Open_Sans,
} from "next/font/google";

import localFont from "next/font/local";

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/* Sans / UI */
export const SFPro = localFont({
  src: "../../public/fonts/SF-Pro-Display-Regular.otf",
  variable: "--font-SFPro",
  display: "swap",
});

/* Mono */
export const SFMono = localFont({
  src: "../../public/fonts/SF-Mono-Regular.otf",
  variable: "--font-SFMono",
  display: "swap",
});

export const firaMono = localFont({
  src: "../../public/fonts/FiraMono-Regular.ttf",
  variable: "--font-FiraMono",
  display: "swap",
});

/* Serif */
export const charter = localFont({
  src: "../../public/fonts/Charter-Regular.otf",
  variable: "--font-charter",
  display: "swap",
});

/* Editorial / UI */
export const sohne = localFont({
  src: "../../public/fonts/TestSöhne-Buch.otf",
  variable: "--font-sohne",
  display: "swap",
});

export const kievit = localFont({
  src: "../../public/fonts/KievitOT-Regular.ttf",
  variable: "--font-kievit",
  display: "swap",
});

export const fontGeist = Geist({
  subsets: ["latin"],
  variable: "--font-Geist",
  display: "swap",
});

export const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const fontInstrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
});

export const fontNotoMono = Noto_Sans_Mono({
  subsets: ["latin"],
  variable: "--font-noto-mono",
});

const fontMullish = Mulish({
  subsets: ["latin"],
  variable: "--font-mullish",
});

const fontInter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const fontOpenSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
});

const fontJetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

/* Export all font variables together */
export const fontVariables = cn(
  SFPro.variable,
  SFMono.variable,
  firaMono.variable,
  charter.variable,
  sohne.variable,
  kievit.variable,
  fontGeist.variable,
  fontMullish.variable,
  fontInstrument.variable,
  fontNotoMono.variable,
  fontInter.variable,
  fontOpenSans.variable,
  fontJetbrainsMono.variable,
);

// const fontSans = Geist({
//   subsets: ["latin"],
//   variable: "--font-sans",
// });

// const fontMono = Geist_Mono({
//   subsets: ["latin"],
//   variable: "--font-mono",
// });

// const fontInstrument = Instrument_Sans({
//   subsets: ["latin"],
//   variable: "--font-instrument",
// });

// const fontNotoMono = Noto_Sans_Mono({
//   subsets: ["latin"],
//   variable: "--font-noto-mono",
// });

// const fontMullish = Mulish({
//   subsets: ["latin"],
//   variable: "--font-mullish",
// });

// const fontInter = Inter({
//   subsets: ["latin"],
//   variable: "--font-inter",
// });

// const fontOpenSans = Open_Sans({
//   variable: "--font-open-sans",
//   subsets: ["latin"],
// });

// const fontJetbrainsMono = JetBrains_Mono({
//   variable: "--font-jetbrains-mono",
//   subsets: ["latin"],
// });

// export const fontVariables = cn(
//   fontSans.variable,
//   fontMono.variable,
//   fontInstrument.variable,
//   fontNotoMono.variable,
//   fontMullish.variable,
//   fontInter.variable,
//   fontOpenSans.variable,
//   fontJetbrainsMono.variable,
// );
