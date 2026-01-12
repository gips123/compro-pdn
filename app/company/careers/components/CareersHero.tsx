"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { careersService } from "@/app/company/careers/core/service";
import { CareersPageData } from "@/app/company/careers/core/_models";

export default function CareersHero() {
  const [data, setData] = useState<CareersPageData | null>(null);

  useEffect(() => {
    careersService.getCareersData().then(setData);
  }, []);

  if (!data) return null;

  const stats = [
    { value: data.hero.stats.teamMembers, label: "Team Members" },
    { value: data.hero.stats.departments, label: "Departments" },
    { value: data.hero.stats.officeLocations, label: "Office Locations" },
    { value: data.hero.stats.employeeRating, label: "Employee Rating" }
  ];

  return (
    <section className="pt-32 pb-20 bg-gradient-to-br from-purple-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            {data.hero.title} <span className="text-purple-600">{data.hero.titleHighlight}</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            {data.hero.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href={data.hero.cta.link} className="bg-purple-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-purple-700 transition">
              {data.hero.cta.text}
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-8 mt-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

