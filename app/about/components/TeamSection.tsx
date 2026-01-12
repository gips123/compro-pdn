"use client";

import { useEffect, useState } from "react";
import { aboutService } from "@/app/about/core/service";
import { AboutPageData } from "@/app/about/core/_models";

export default function TeamSection() {
  const [data, setData] = useState<AboutPageData | null>(null);

  useEffect(() => {
    aboutService.getAboutData().then(setData);
  }, []);

  if (!data) return null;

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            {data.team.title}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {data.team.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {data.team.members.map((member, index) => (
            <div key={index} className="text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-3xl font-bold text-white">{member.initial}</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">{member.name}</h3>
              <p className="text-gray-600 text-sm">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

