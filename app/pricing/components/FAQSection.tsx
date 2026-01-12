"use client";

import { useEffect, useState } from "react";
import { pricingService } from "@/app/pricing/core/service";
import { PricingPageData } from "@/app/pricing/core/_models";

export default function FAQSection() {
  const [data, setData] = useState<PricingPageData | null>(null);

  useEffect(() => {
    pricingService.getPricingData().then(setData);
  }, []);

  if (!data) return null;

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            {data.faqSection.title}
          </h2>
          {data.faqSection.subtitle && (
            <p className="text-gray-600">
              {data.faqSection.subtitle}
            </p>
          )}
        </div>

        <div className="space-y-6">
          {data.faqs.map((faq, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                {faq.question}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

