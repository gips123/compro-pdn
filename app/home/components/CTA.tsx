"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { homeService } from "@/app/home/core/service";
import { HomePageData } from "@/app/home/core/_models";

export default function CTA() {
  const [data, setData] = useState<HomePageData | null>(null);

  useEffect(() => {
    homeService.getHomeData().then(setData);
  }, []);

  if (!data) return null;

  const section = data.ctaSection;

  return (
    <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {section.title}
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            {section.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={section.ctaPrimary.link}
              className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-50 transition shadow-lg text-center"
            >
              {section.ctaPrimary.text}
            </Link>
            <Link
              href={section.ctaSecondary.link}
              className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white/10 transition text-center"
            >
              {section.ctaSecondary.text}
            </Link>
          </div>
          <p className="mt-6 text-blue-100 text-sm">
            {section.disclaimer}
          </p>
        </div>
      </div>
    </section>
  );
}



