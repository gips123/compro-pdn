"use client";

import { useEffect, useState } from "react";
import * as Icons from "lucide-react";
import { aboutService } from "@/app/about/core/service";
import { AboutPageData } from "@/app/about/core/_models";

export default function ValuesSection() {
  const [data, setData] = useState<AboutPageData | null>(null);

  useEffect(() => {
    aboutService.getAboutData().then(setData);
  }, []);

  if (!data) return null;

  const getIcon = (iconName: string, props?: { className?: string }) => {
    const IconComponent = (Icons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[iconName];
    return IconComponent ? <IconComponent {...props} /> : null;
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            {data.values.title}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {data.values.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {data.values.items.map((value, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow-sm">
              <div className={`w-12 h-12 bg-${value.color}-100 rounded-lg flex items-center justify-center mb-4`}>
                {getIcon(value.icon, { className: `w-6 h-6 text-${value.color}-600` })}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
              <p className="text-gray-600">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

