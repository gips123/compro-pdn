"use client";

import { useEffect, useState } from "react";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import * as Icons from "lucide-react";
import { helpCenterService } from "@/app/resources/help-center/core/service";
import { HelpCenterPageData } from "@/app/resources/help-center/core/_models";

export default function CategoriesGrid() {
  const [data, setData] = useState<HelpCenterPageData | null>(null);

  useEffect(() => {
    helpCenterService.getHelpCenterData().then(setData);
  }, []);

  if (!data) return null;

  const getIcon = (iconName: string, props?: { className?: string }) => {
    const IconComponent = (Icons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[iconName];
    return IconComponent ? <IconComponent {...props} /> : null;
  };

  const getColorClass = (index: number) => {
    const colors = ["blue", "purple", "green", "orange", "red", "teal"];
    return colors[index % colors.length];
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
          {data.categoriesSection.title}
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.categories.map((category, index) => {
            const color = getColorClass(index);
            return (
              <Link
                key={category.id}
                href={`/resources/help-center/${category.slug}`}
                className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-blue-600 hover:shadow-lg transition group"
              >
                <div className={`w-12 h-12 bg-${color}-100 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition`}>
                  {getIcon(category.icon, { className: `w-6 h-6 text-${color}-600` })}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition">
                  {category.name}
                </h3>
                <p className="text-gray-600 mb-4">{category.description}</p>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">{category.articleCount} articles</span>
                  <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

