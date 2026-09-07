import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import CustomCursor from "@/components/ui/CustomCursor";
import Grain from "@/components/ui/Grain";
import SmoothScrollProvider from "@/components/ui/SmoothScrollProvider";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "APEX — Precision Engineering, Redefined",
  description:
    "APEX designs and builds high-performance mechanical systems engineered at the limit of what's possible. Precision. Power. Control.",
  openGraph: {
    title: "APEX — Precision Engineering, Redefined",
    description:
      "High-performance mechanical systems engineered at the limit of what's possible.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body className="bg-bg text-fg">
        <Grain />
        <CustomCursor />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
