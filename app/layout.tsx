import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "PDN - Pos Digital Nusantara | Payment Gateway Indonesia",
    template: "%s | PDN",
  },
  description: "Solusi payment gateway terpercaya dari Pos Digital Nusantara untuk bisnis Indonesia. Dashboard yang mudah digunakan, integrasi cepat, dan keamanan terjamin.",
  keywords: ["payment gateway", "payment", "fintech", "indonesia", "dashboard", "e-commerce", "pos digital nusantara", "pdn"],
  authors: [{ name: "Pos Digital Nusantara" }],
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://pdn.co.id",
    siteName: "PDN - Pos Digital Nusantara",
    title: "PDN - Payment Gateway untuk Bisnis Indonesia",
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
        className={`${poppins.variable} font-sans antialiased`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
