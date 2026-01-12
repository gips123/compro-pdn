"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { developersService } from "@/app/developers/core/service";
import { DevelopersPageData } from "@/app/developers/core/_models";

export default function DevelopersHero() {
  const [data, setData] = useState<DevelopersPageData | null>(null);

  useEffect(() => {
    developersService.getDevelopersData().then(setData);
  }, []);

  if (!data) return null;

  return (
    <section className="pt-32 pb-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-block bg-blue-500/20 text-blue-300 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            {data.hero.badge}
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            {data.hero.title} <span className="text-blue-400">{data.hero.titleHighlight}</span>
          </h1>
          <p className="text-xl text-gray-300 mb-8">
            {data.hero.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href={data.hero.ctaPrimary.link} className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition text-center">
              {data.hero.ctaPrimary.text}
            </Link>
            <Link href={data.hero.ctaSecondary.link} className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white/10 transition text-center">
              {data.hero.ctaSecondary.text}
            </Link>
          </div>
        </div>
        
        {/* Code Example */}
        <div className="mt-12 bg-gray-950 rounded-xl p-6 border border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-gray-400">{data.hero.codeExample.label}</span>
            <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded">{data.hero.codeExample.language}</span>
          </div>
          <pre className="text-sm text-gray-300 overflow-x-auto">
            <code>{data.hero.codeExample.code}</code>
          </pre>
        </div>
      </div>
    </section>
  );
}

