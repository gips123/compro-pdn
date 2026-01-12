"use client";

import { useEffect, useState } from "react";
import { ecommerceService } from "@/app/solutions/ecommerce/core/service";
import { EcommercePageData } from "@/app/solutions/ecommerce/core/_models";

export default function PlatformsSection() {
  const [data, setData] = useState<EcommercePageData | null>(null);

  useEffect(() => {
    ecommerceService.getEcommerceData().then(setData);
  }, []);

  if (!data) return null;

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-12">
          {data.platformsSection.title}
        </h2>
        {data.platformsSection.subtitle && (
          <p className="text-xl text-gray-600 mb-8">
            {data.platformsSection.subtitle}
          </p>
        )}
        <div className="flex flex-wrap justify-center gap-6">
          {data.platforms.map((platform, index) => (
            <div key={index} className={`bg-white px-6 py-3 rounded-lg shadow-sm border ${
              platform.status === "integrated" 
                ? "border-gray-200" 
                : "border-gray-300 opacity-60"
            }`}>
              <span className="font-semibold text-gray-900">{platform.name}</span>
              {platform.status === "coming_soon" && (
                <span className="ml-2 text-xs text-gray-500">(Coming Soon)</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

