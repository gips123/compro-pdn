"use client";

import { useEffect, useState } from "react";
import * as Icons from "lucide-react";
import { homeService } from "@/app/home/core/service";
import { HomePageData } from "@/app/home/core/_models";

export default function Features() {
  const [data, setData] = useState<HomePageData | null>(null);

  useEffect(() => {
    homeService.getHomeData().then(setData);
  }, []);

  if (!data) return null;

  const section = data.featuresSection;

  const getIcon = (iconName: string, props?: { className?: string }) => {
    const IconComponent = (Icons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[iconName];
    return IconComponent ? <IconComponent {...props} /> : null;
  };

  return (
    <section className="py-20 bg-gray-50" id="features">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {section.title} <span className="text-blue-600">{section.titleHighlight}</span>?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {section.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {section.features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition border-2 border-gray-200 flex flex-col relative"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-3 text-start">
                {feature.title}
              </h3>
              <p className="text-gray-600 mb-6 flex-grow text-start leading-relaxed">
                {feature.description}
              </p>
              {/* Icon di kiri border bawah */}
              <div className="absolute bottom-0 left-20 transform -translate-x-1/2 translate-y-1/2">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center border-4 border-white shadow-md">
                  {getIcon(feature.icon, { className: "w-8 h-8 text-white" })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}



