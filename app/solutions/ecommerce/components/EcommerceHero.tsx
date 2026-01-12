"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ecommerceService } from "@/app/solutions/ecommerce/core/service";
import { EcommercePageData } from "@/app/solutions/ecommerce/core/_models";

export default function EcommerceHero() {
  const [data, setData] = useState<EcommercePageData | null>(null);

  useEffect(() => {
    ecommerceService.getEcommerceData().then(setData);
  }, []);

  if (!data) return null;

  return (
    <section className="pt-32 pb-20 bg-gradient-to-br from-purple-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-block bg-purple-100 text-purple-600 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            {data.hero.badge}
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            {data.hero.title} <span className="text-purple-600">{data.hero.titleHighlight}</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            {data.hero.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href={data.hero.ctaPrimary.link} className="bg-purple-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-purple-700 transition">
              {data.hero.ctaPrimary.text}
            </Link>
            <Link href={data.hero.ctaSecondary.link} className="border-2 border-purple-600 text-purple-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-purple-50 transition">
              {data.hero.ctaSecondary.text}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

