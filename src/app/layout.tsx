import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import TopHeader from "@/components/layout/TopHeader";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GridScale Drones | Nationwide Industrial Drone Photography & LiDAR",
  description: "BVLOS certified industrial drone services across the USA. Specialized in LiDAR surveying, BIM construction monitoring, and radiometric thermal audits for utility grids and heavy infrastructure.",
  keywords: ["drone photography USA", "industrial drone services nationwide", "LiDAR surveying", "thermal drone inspection", "BIM construction monitoring", "digital twins", "utility grid inspection"],
  openGraph: {
    title: "GridScale Drones | Nationwide Industrial Spatial Data",
    description: "Centimeter-accurate aerial data for enterprise infrastructure.",
    url: "https://gridscaledrones.com",
    siteName: "GridScale Drones",
    locale: "en_US",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "GridScale Drones",
  "image": "https://gridscaledrones.com/images/hero_lidar.jpg",
  "description": "Industrial drone inspection and spatial data services across the USA.",
  "address": {
    "@type": "PostalAddress",
    "addressCountry": "US"
  },
  "url": "https://gridscaledrones.com",
  "telephone": "+1-800-GRIDSCALE",
  "serviceArea": {
    "@type": "GeoCircle",
    "geoMidpoint": {
      "@type": "GeoCoordinates",
      "latitude": 37.0902,
      "longitude": -95.7129
    },
    "description": "Nationwide USA"
  },
  "sameAs": [
    "https://www.linkedin.com/company/gridscale-drones"
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-50`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <TopHeader />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
