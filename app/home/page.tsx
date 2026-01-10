import { Metadata } from "next";
import Hero from "@/components/home/Hero";
import Stats from "@/components/home/Stats";
import Features from "@/components/home/Features";
import About from "@/components/home/About";
import Pricing from "@/components/home/Pricing";
import CTA from "@/components/home/CTA";

export const metadata: Metadata = {
  title: "PayDashNet - Payment Gateway Dashboard Solution",
  description:
    "Solusi payment gateway terpercaya untuk bisnis Anda. Dashboard yang mudah digunakan, integrasi cepat, dan keamanan terjamin.",
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <Stats />
      <Features />
      <About />
      <Pricing />
      <CTA />
    </div>
  );
}
