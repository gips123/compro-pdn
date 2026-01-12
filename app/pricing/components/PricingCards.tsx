"use client";

import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import Link from "next/link";
import { pricingService } from "@/app/pricing/core/service";
import { PricingPageData } from "@/app/pricing/core/_models";

export default function PricingCards() {
  const [data, setData] = useState<PricingPageData | null>(null);

  useEffect(() => {
    pricingService.getPricingData().then(setData);
  }, []);

  if (!data) return null;

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8">
          {data.plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-2xl shadow-lg overflow-hidden ${
                plan.highlighted ? "ring-2 ring-blue-600 scale-105" : "border border-gray-200"
              }`}
            >
              {plan.badge && (
                <div className="absolute top-0 right-0 bg-blue-600 text-white px-4 py-1 text-sm font-semibold rounded-bl-lg">
                  {plan.badge}
                </div>
              )}
              
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <p className="text-gray-600 mb-6">{plan.tagline}</p>
                
                <div className="mb-6">
                  <div className="flex items-baseline">
                    <span className="text-4xl font-bold text-gray-900">
                      {plan.price === "custom" ? "" : plan.price === 0 ? "Gratis" : `Rp ${plan.price.toLocaleString('id-ID')}`}
                    </span>
                    {plan.period && plan.price !== "custom" && (
                      <span className="text-gray-600 ml-2">/{plan.period}</span>
                    )}
                  </div>
                  {plan.price === "custom" && (
                    <p className="text-gray-600 mt-2">Hubungi kami</p>
                  )}
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contact"
                  className={`block w-full py-3 rounded-lg font-semibold transition text-center ${
                    plan.highlighted
                      ? "bg-blue-600 text-white hover:bg-blue-700"
                      : "bg-gray-100 text-gray-900 hover:bg-gray-200"
                  }`}
                >
                  {plan.buttonText || "Pilih Paket"}
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600">
            Butuh paket custom untuk kebutuhan spesifik?{" "}
            <Link href="/contact" className="text-blue-600 hover:underline font-semibold">
              Hubungi kami
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

