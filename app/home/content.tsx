import Hero from "@/app/home/components/Hero";
import Stats from "@/app/home/components/Stats";
import Features from "@/app/home/components/Features";
import About from "@/app/home/components/About";
import Pricing from "@/app/home/components/Pricing";
import CTA from "@/app/home/components/CTA";

export default function HomeContent() {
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

