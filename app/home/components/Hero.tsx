"use client";

import { useScroll, useTransform, motion } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import * as Icons from "lucide-react";
import DashboardPreview from "./DashboardPreview";
import { homeService } from "@/app/home/core/service";
import { HomePageData } from "@/app/home/core/_models";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [data, setData] = useState<HomePageData | null>(null);

  // Fetch data on mount
  useEffect(() => {
    homeService.getHomeData().then(setData);
  }, []);

  // Use window scroll to avoid ref hydration issues
  const { scrollYProgress } = useScroll({
    offset: ["start start", "end start"],
  });

  // Hero content memudar hingga hilang saat scroll
  // Range lebih halus: mulai fade di 0, hilang total di 0.3
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.3], [0, -30]);

  if (!data) {
    return (
      <section className="flex flex-col px-4 sm:px-6 lg:px-8 h-screen flex z-10 pt-24">
        <div className="max-w-7xl mx-auto w-full">
          <div className="text-center">Loading...</div>
        </div>
      </section>
    );
  }

  const hero = data.hero;

  // Dynamic icon component
  const getIcon = (iconName: string, props?: { className?: string }) => {
    const IconComponent = (Icons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[iconName];
    return IconComponent ? <IconComponent {...props} /> : null;
  };

  return (
    <section
      ref={containerRef}
      className="flex flex-col px-4 sm:px-6 lg:px-8 h-[200vh] flex z-10 pt-24"
    >
      <motion.div 
        style={{ opacity, y }} 
        className="max-w-7xl mx-auto w-full sticky top-50"
      >
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              {hero.title}{" "}
              <span className="text-blue-600">{hero.titleHighlight}</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              {hero.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Link
                href={hero.ctaPrimary.link}
                className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition text-center"
              >
                {hero.ctaPrimary.text}
              </Link>
              <Link
                href={hero.ctaSecondary.link}
                className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-50 transition text-center"
              >
                {hero.ctaSecondary.text}
              </Link>
            </div>
            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600">
              {hero.features.map((feature, index) => (
                <div key={index} className="flex items-center gap-2">
                  {getIcon(feature.icon, { className: "w-5 h-5 text-blue-500" })}
                  <span>{feature.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Hero Asset */}
          <div className="relative">
            <div className="relative w-full h-full flex items-center justify-center">
              <Image
                src="/hero-assets.png"
                alt="PDN Dashboard Preview"
                width={1200}
                height={900}
                className="object-contain w-full h-auto scale-125"
                priority
              />
            </div>
          </div>
        </div>
      </motion.div>
      <div className="absolute w-full h-full sticky">
        <DashboardPreview />
      </div>
    </section>
  );
}

