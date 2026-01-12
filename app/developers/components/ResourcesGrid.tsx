"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import * as Icons from "lucide-react";
import { developersService } from "@/app/developers/core/service";
import { DevelopersPageData } from "@/app/developers/core/_models";

export default function ResourcesGrid() {
  const [data, setData] = useState<DevelopersPageData | null>(null);

  useEffect(() => {
    developersService.getDevelopersData().then(setData);
  }, []);

  if (!data) return null;

  const getIcon = (iconName: string, props?: { className?: string }) => {
    const IconComponent = (Icons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[iconName];
    return IconComponent ? <IconComponent {...props} /> : null;
  };

  return (
    <section id="docs" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            {data.resourcesSection.title}
          </h2>
          <p className="text-xl text-gray-600">
            {data.resourcesSection.subtitle}
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {data.resourcesSection.resources.map((resource, index) => (
            <Link 
              key={index} 
              href={resource.link}
              className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-blue-600 hover:shadow-lg transition group"
            >
              {resource.badge && (
                <span className="inline-block bg-blue-100 text-blue-600 text-xs px-2 py-1 rounded-full mb-3">
                  {resource.badge}
                </span>
              )}
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-600 transition">
                {getIcon(resource.icon, { className: "w-6 h-6 text-blue-600 group-hover:text-white transition" })}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{resource.title}</h3>
              <p className="text-gray-600 mb-4">{resource.description}</p>
              <div className="flex items-center gap-2 text-blue-600 font-semibold group-hover:gap-3 transition-all">
                {data.resourcesSection.learnMoreText}
                <ArrowRight className="w-4 h-4" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

