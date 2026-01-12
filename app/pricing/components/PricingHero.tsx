"use client";

import { useEffect, useState } from "react";
import { pricingService } from "@/app/pricing/core/service";
import { PricingPageData } from "@/app/pricing/core/_models";

export default function PricingHero() {
  const [data, setData] = useState<PricingPageData | null>(null);

  useEffect(() => {
    pricingService.getPricingData().then(setData);
  }, []);

  if (!data) return null;

  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-7xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          {data.hero.title} <span className="text-blue-600">{data.hero.titleHighlight}</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          {data.hero.description}
        </p>
      </div>
    </section>
  );
}

