"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { pricingService } from "@/app/pricing/core/service";
import { PricingPageData } from "@/app/pricing/core/_models";

export default function PricingCTA() {
  const [data, setData] = useState<PricingPageData | null>(null);

  useEffect(() => {
    pricingService.getPricingData().then(setData);
  }, []);

  if (!data) return null;

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-blue-600">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
          {data.cta.title}
        </h2>
        <p className="text-xl text-blue-100 mb-8">
          {data.cta.description}
        </p>
        <Link
          href={data.cta.buttonLink}
          className="inline-block bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition shadow-lg"
        >
          {data.cta.buttonText}
        </Link>
      </div>
    </section>
  );
}

