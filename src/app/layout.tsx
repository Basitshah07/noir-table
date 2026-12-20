import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { restaurant } from "@/data/restaurant";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  // Set NEXT_PUBLIC_SITE_URL to the real domain at deployment (Phase I).
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: `${restaurant.name} | ${restaurant.tagline}`,
  description: restaurant.description,
  openGraph: {
    title: `${restaurant.name} | ${restaurant.tagline}`,
    description: restaurant.description,
    type: "website",
    images: [
      {
        url: "/images/hero-interior.jpg",
        width: 1920,
        height: 1280,
        alt: "The elegant, dimly lit dining room at NOIR TABLE",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
