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
  title: "Swastik Physiotherapy, Jaipur",
  description: "Swastik Physiotherapy, Jaipur",
  keywords: ["Swastik Physiotherapy", "Jaipur", "Physiotherapy", "Knee Pain", "Osteoarthritis"],
  // author: "Swastik Physiotherapy",
  robots: "index, follow",
  // canonical: "https://swastikphysiotherapy.com",
  openGraph: {
    title: "Swastik Physiotherapy, Jaipur",
    description: "Swastik Physiotherapy, Jaipur",
    // url: "https://swastikphysiotherapy.com",
    siteName: "Swastik Physiotherapy, Jaipur",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
