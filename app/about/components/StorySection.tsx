"use client";

import { useEffect, useState } from "react";
import { aboutService } from "@/app/about/core/service";
import { AboutPageData } from "@/app/about/core/_models";

export default function StorySection() {
  const [data, setData] = useState<AboutPageData | null>(null);

  useEffect(() => {
    aboutService.getAboutData().then(setData);
  }, []);

  if (!data) return null;

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              {data.story.title}
            </h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              {data.story.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div className="bg-gradient-to-br from-blue-100 to-indigo-100 rounded-2xl p-8 h-96 flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl font-bold text-blue-600 mb-2">
                {data.story.foundedYear}
              </div>
              <div className="text-gray-700">{data.story.foundedYearLabel}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

