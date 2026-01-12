"use client";

import { useEffect, useState } from "react";
import { blogService } from "@/app/resources/blog/core/service";
import { BlogPageData } from "@/app/resources/blog/core/_models";

export default function BlogHero() {
  const [data, setData] = useState<BlogPageData | null>(null);

  useEffect(() => {
    blogService.getBlogData().then(setData);
  }, []);

  if (!data) return null;

  return (
    <section className="pt-32 pb-12 bg-gradient-to-br from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            {data.hero.title} <span className="text-blue-600">{data.hero.titleHighlight}</span>
          </h1>
          <p className="text-xl text-gray-600">
            {data.hero.description}
          </p>
        </div>
      </div>
    </section>
  );
}

