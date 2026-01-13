"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { smallBusinessService } from "@/app/solutions/small-business/core/service";
import { SmallBusinessPageData } from "@/app/solutions/small-business/core/_models";

export default function SmallBusinessHero() {
  const [data, setData] = useState<SmallBusinessPageData | null>(null);

  useEffect(() => {
    smallBusinessService.getSmallBusinessData().then(setData);
  }, []);

  if (!data) return null;

  return (
    <section className="pt-32 pb-20 bg-gradient-to-br from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            {data.hero.badge}
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            {data.hero.title} <span className="text-blue-600">{data.hero.titleHighlight}</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            {data.hero.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href={data.hero.ctaPrimary.link} className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition">
              {data.hero.ctaPrimary.text}
            </Link>
            <Link href={data.hero.ctaSecondary.link} className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-50 transition">
              {data.hero.ctaSecondary.text}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

