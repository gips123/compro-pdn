"use client";

import { useEffect, useState } from "react";
import { Check, X } from "lucide-react";
import { pricingService } from "@/app/pricing/core/service";
import { PricingPageData } from "@/app/pricing/core/_models";

export default function ComparisonTable() {
  const [data, setData] = useState<PricingPageData | null>(null);

  useEffect(() => {
    pricingService.getPricingData().then(setData);
  }, []);

  if (!data) return null;

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Perbandingan Detail Paket
          </h2>
          <p className="text-gray-600">
            Lihat perbandingan lengkap fitur di setiap paket
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Fitur</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Starter</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Business</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Enterprise</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {data.comparison.map((category) =>
                  category.features.map((feature, index) => (
                    <tr key={`${category.category}-${index}`}>
                      <td className="px-6 py-4 text-sm text-gray-900">{feature.name}</td>
                      <td className="px-6 py-4 text-sm text-gray-600 text-center">
                        {typeof feature.starter === "boolean" ? (
                          feature.starter ? (
                            <Check className="w-5 h-5 text-green-500 mx-auto" />
                          ) : (
                            <X className="w-5 h-5 text-gray-300 mx-auto" />
                          )
                        ) : (
                          feature.starter
                        )}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600 text-center">
                        {typeof feature.business === "boolean" ? (
                          feature.business ? (
                            <Check className="w-5 h-5 text-green-500 mx-auto" />
                          ) : (
                            <X className="w-5 h-5 text-gray-300 mx-auto" />
                          )
                        ) : (
                          feature.business
                        )}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600 text-center">
                        {typeof feature.enterprise === "boolean" ? (
                          feature.enterprise ? (
                            <Check className="w-5 h-5 text-green-500 mx-auto" />
                          ) : (
                            <X className="w-5 h-5 text-gray-300 mx-auto" />
                          )
                        ) : (
                          feature.enterprise
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

