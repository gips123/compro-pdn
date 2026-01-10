import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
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
  title: {
    default: "PayDashNet - Payment Gateway untuk Bisnis Indonesia",
    template: "%s | PayDashNet",
  },
  description: "Solusi payment gateway terpercaya untuk bisnis Indonesia. Dashboard yang mudah digunakan, integrasi cepat, dan keamanan terjamin.",
  keywords: ["payment gateway", "payment", "fintech", "indonesia", "dashboard", "e-commerce"],
  authors: [{ name: "PayDashNet" }],
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://paydashnet.com",
    siteName: "PayDashNet",
    title: "PayDashNet - Payment Gateway untuk Bisnis Indonesia",
    description: "Solusi payment gateway terpercaya untuk bisnis Indonesia",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
