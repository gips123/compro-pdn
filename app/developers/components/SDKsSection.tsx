"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { developersService } from "@/app/developers/core/service";
import { DevelopersPageData } from "@/app/developers/core/_models";

export default function SDKsSection() {
  const [data, setData] = useState<DevelopersPageData | null>(null);

  useEffect(() => {
    developersService.getDevelopersData().then(setData);
  }, []);

  if (!data) return null;

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              {data.sdksSection.title}
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              {data.sdksSection.description}
            </p>
            <div className="grid grid-cols-2 gap-4">
              {data.sdksSection.sdks.map((sdk, index) => (
                <div key={index} className="bg-white rounded-lg p-4 border border-gray-200">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-gray-900">{sdk.name}</span>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      sdk.status === "Stable" 
                        ? "bg-green-100 text-green-600" 
                        : "bg-yellow-100 text-yellow-600"
                    }`}>
                      {sdk.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <Link href={data.sdksSection.githubLink.link} className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:gap-3 transition-all">
                {data.sdksSection.githubLink.text}
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">{data.sdksSection.quickStartTitle}</h3>
            <div className="space-y-4">
              {data.sdksSection.quickStart.map((step) => (
                <div key={step.order} className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-blue-600 font-semibold text-sm">{step.order}</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-700 font-medium">{step.title}</p>
                    {step.description && (
                      <p className="text-sm text-gray-500 mt-1">{step.description}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

