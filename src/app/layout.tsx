import type { Metadata } from "next";
import { Inter, Fira_Sans, Lora } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const firaSans = Fira_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-fira-sans",
});

const lora = Lora({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-lora",
});

const satoshi = localFont({
  src: [
    { path: "../../public/fonts/Satoshi-Regular.otf", weight: "400", style: "normal" },
    { path: "../../public/fonts/Satoshi-Medium.otf", weight: "500", style: "normal" },
    { path: "../../public/fonts/Satoshi-Bold.otf", weight: "700", style: "normal" },
  ],
  variable: "--font-satoshi",
});



export const metadata: Metadata = {
  title: "Fuber - Revolutionizing Transportation in Africa",
  description:
    "Drive and earn on your terms with Fuber. Safe, reliable, and affordable transportation.",
  icons: {
    icon: "/Frame.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${firaSans.variable} ${lora.variable} ${satoshi.variable} font-satoshi`}
      >
        <main className="min-h-screen">{children}</main>
      </body>
    </html>
  );
}
