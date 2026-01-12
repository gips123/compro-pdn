"use client";

import { useEffect, useState } from "react";
import { HelpCircle, Search } from "lucide-react";
import { helpCenterService } from "@/app/resources/help-center/core/service";
import { HelpCenterPageData } from "@/app/resources/help-center/core/_models";

export default function HelpCenterHero() {
  const [data, setData] = useState<HelpCenterPageData | null>(null);

  useEffect(() => {
    helpCenterService.getHelpCenterData().then(setData);
  }, []);

  if (!data) return null;

  return (
    <section className="pt-32 pb-20 bg-gradient-to-br from-blue-50 to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <HelpCircle className="w-16 h-16 text-blue-600 mx-auto mb-6" />
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
          {data.hero.title} <span className="text-blue-600">{data.hero.titleHighlight}</span>?
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          {data.hero.description}
        </p>
        
        {/* Search Bar */}
        <div className="relative max-w-2xl mx-auto">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder={data.hero.searchPlaceholder}
            className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-gray-200 focus:border-blue-600 focus:outline-none text-lg"
          />
        </div>
      </div>
    </section>
  );
}

