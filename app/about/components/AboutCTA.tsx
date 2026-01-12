"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { aboutService } from "@/app/about/core/service";
import { AboutPageData } from "@/app/about/core/_models";

export default function AboutCTA() {
  const [data, setData] = useState<AboutPageData | null>(null);

  useEffect(() => {
    aboutService.getAboutData().then(setData);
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
          className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition shadow-lg inline-block"
        >
          {data.cta.buttonText}
        </Link>
      </div>
    </section>
  );
}

