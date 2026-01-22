// fonts.ts
import { Cormorant_Garamond, Open_Sans, Rosarivo } from "next/font/google";

export const openSans = Open_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-opensans",
});

export const rosarivo = Rosarivo({
  weight: ["400"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-rosarivo",
});

export const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-cormorant",
});
