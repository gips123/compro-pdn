"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle } from "lucide-react";
import * as Icons from "lucide-react";
import { homeService } from "@/app/home/core/service";
import { HomePageData } from "@/app/home/core/_models";

export default function About() {
  const [data, setData] = useState<HomePageData | null>(null);

  useEffect(() => {
    homeService.getHomeData().then(setData);
  }, []);

  if (!data) return null;

  const section = data.aboutSection;
  const hero = data.hero;

  // Dynamic icon component
  const getIcon = (iconName: string, props?: { className?: string }) => {
    const IconComponent = (Icons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[iconName];
    return IconComponent ? <IconComponent {...props} /> : null;
  };

  return (
    <section className="py-20 bg-white" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              {section.title}{" "}
              <span className="text-blue-600">{section.titleHighlight}</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              {section.description}
            </p>

            <div className="space-y-4">
              {section.benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{benefit}</span>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Link
                href={section.cta.link}
                className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition inline-block"
              >
                {section.cta.text}
              </Link>
            </div>
          </div>

          <div className="relative w-full h-full min-h-[600px] flex items-center justify-center">
            <div className="relative w-full h-full">
              {/* Background Network Lines - Static design */}
              <svg
                className="absolute inset-0 w-full h-full opacity-25"
                viewBox="0 0 800 600"
                preserveAspectRatio="xMidYMid meet"
              >
                <defs>
                  <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.5" />
                    <stop offset="100%" stopColor="#6366f1" stopOpacity="0.5" />
                  </linearGradient>
                </defs>
                
                {/* Network lines connecting nodes */}
                {/* Top layer */}
                <line x1="100" y1="80" x2="300" y2="120" stroke="url(#lineGradient)" strokeWidth="2" />
                <line x1="300" y1="120" x2="500" y2="80" stroke="url(#lineGradient)" strokeWidth="2" />
                <line x1="500" y1="80" x2="700" y2="120" stroke="url(#lineGradient)" strokeWidth="2" />
                
                {/* Connections to center */}
                <line x1="100" y1="80" x2="400" y2="300" stroke="url(#lineGradient)" strokeWidth="2" />
                <line x1="300" y1="120" x2="400" y2="300" stroke="url(#lineGradient)" strokeWidth="2.5" />
                <line x1="500" y1="80" x2="400" y2="300" stroke="url(#lineGradient)" strokeWidth="2" />
                <line x1="700" y1="120" x2="400" y2="300" stroke="url(#lineGradient)" strokeWidth="2" />
                
                {/* Middle layer */}
                <line x1="200" y1="280" x2="400" y2="300" stroke="url(#lineGradient)" strokeWidth="2.5" />
                <line x1="400" y1="300" x2="600" y2="280" stroke="url(#lineGradient)" strokeWidth="2.5" />
                
                {/* Bottom layer */}
                <line x1="200" y1="280" x2="150" y2="480" stroke="url(#lineGradient)" strokeWidth="2" />
                <line x1="400" y1="300" x2="400" y2="500" stroke="url(#lineGradient)" strokeWidth="2.5" />
                <line x1="600" y1="280" x2="650" y2="480" stroke="url(#lineGradient)" strokeWidth="2" />
                <line x1="150" y1="480" x2="400" y2="500" stroke="url(#lineGradient)" strokeWidth="2" />
                <line x1="400" y1="500" x2="650" y2="480" stroke="url(#lineGradient)" strokeWidth="2" />
              </svg>

              {/* Payment Method Icons positioned exactly on network nodes */}
              <div className="relative w-full h-full">
                {/* Center Hub */}
                <div className="absolute top-[50%] left-[50%] transform -translate-x-1/2 -translate-y-1/2 z-10">
                  <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center shadow-lg border-4 border-white">
                    {getIcon("Zap", { className: "w-10 h-10 text-white" })}
                  </div>
                </div>

                {/* Payment Method Icons at exact node positions */}
                {hero.paymentCard.paymentMethods.slice(0, 8).map((payment, index) => {
                  // Exact node positions from SVG coordinates (800x600 viewBox)
                  // Converting to percentages: (x/800)*100% and (y/600)*100%
                  const nodePositions = [
                    { top: "13.33%", left: "12.5%" },   // Node at (100, 80)
                    { top: "20%", left: "37.5%" },       // Node at (300, 120)
                    { top: "13.33%", left: "62.5%" },   // Node at (500, 80)
                    { top: "20%", left: "87.5%" },       // Node at (700, 120)
                    { top: "46.67%", left: "25%" },      // Node at (200, 280)
                    { top: "46.67%", left: "75%" },      // Node at (600, 280)
                    { top: "80%", left: "18.75%" },     // Node at (150, 480)
                    { top: "83.33%", left: "50%" },      // Node at (400, 500)
                  ];
                  
                  const pos = nodePositions[index] || { top: "50%", left: "50%" };
                  
                  return (
                    <div
                      key={index}
                      className="absolute transform -translate-x-1/2 -translate-y-1/2 z-10"
                      style={{ 
                        top: pos.top, 
                        left: pos.left
                      }}
                    >
                      <div className="bg-white rounded-lg p-2.5 shadow-md border border-gray-200">
                        <Image
                          src={payment.logo}
                          alt={payment.name}
                          width={44}
                          height={26}
                          className="object-contain"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}



