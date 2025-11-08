import localFont from "next/font/local";
import { Inter, Fira_Sans, IBM_Plex_Sans } from "next/font/google";

export const satoshi = localFont({
  src: [
    {
      path: "../../public/fonts/Satoshi-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/Satoshi-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/Satoshi-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-satoshi",
});

export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const firaSans = Fira_Sans({
    subsets: ["latin"],
    variable: "--font-fira",
    weight: "400"
});

export const ibmPlex = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-ibm",
});
