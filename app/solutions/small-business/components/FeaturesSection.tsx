"use client";

import { useEffect, useState } from "react";
import * as Icons from "lucide-react";
import { smallBusinessService } from "@/app/solutions/small-business/core/service";
import { SmallBusinessPageData } from "@/app/solutions/small-business/core/_models";

export default function FeaturesSection() {
  const [data, setData] = useState<SmallBusinessPageData | null>(null);

  useEffect(() => {
    smallBusinessService.getSmallBusinessData().then(setData);
  }, []);

  if (!data) return null;

  const getIcon = (iconName: string, props?: { className?: string }) => {
    const IconComponent = (Icons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[iconName];
    return IconComponent ? <IconComponent {...props} /> : null;
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {data.featuresSection.title && (
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {data.featuresSection.title}
            </h2>
            {data.featuresSection.subtitle && (
              <p className="text-xl text-gray-600">
                {data.featuresSection.subtitle}
              </p>
            )}
          </div>
        )}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {data.features.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                {getIcon(feature.icon, { className: "w-8 h-8 text-blue-600" })}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

