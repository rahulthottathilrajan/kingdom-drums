import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Kingdom Drums — Master the Drums. Glorify the King.",
    template: "%s | Kingdom Drums",
  },
  description:
    "A Christ-centered, 5-year beginner-to-pro drumming course with 1,825 daily lessons, interactive notation, and daily devotionals.",
  keywords: [
    "drums",
    "drumming course",
    "gospel drums",
    "learn drums",
    "drum lessons",
    "Christian music",
    "worship drums",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
