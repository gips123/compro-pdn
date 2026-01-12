"use client";

import { useEffect, useState } from "react";
import * as Icons from "lucide-react";
import { disbursementService } from "@/app/products/disbursement/core/service";
import { DisbursementPageData } from "@/app/products/disbursement/core/_models";

export default function FeaturesSection() {
  const [data, setData] = useState<DisbursementPageData | null>(null);

  useEffect(() => {
    disbursementService.getDisbursementData().then(setData);
  }, []);

  if (!data) return null;

  const getIcon = (iconName: string, props?: { className?: string }) => {
    const IconComponent = (Icons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[iconName];
    return IconComponent ? <IconComponent {...props} /> : null;
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            {data.featuresSection.title}
          </h2>
          <p className="text-xl text-gray-600">
            {data.featuresSection.subtitle}
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {data.features.map((feature, index) => (
            <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition text-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                {getIcon(feature.icon, { className: "w-6 h-6 text-green-600" })}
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


