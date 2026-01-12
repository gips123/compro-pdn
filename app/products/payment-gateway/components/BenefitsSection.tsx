"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";
import StatsCard from "./StatsCard";
import { paymentGatewayService } from "@/app/products/payment-gateway/core/service";
import { PaymentGatewayPageData } from "@/app/products/payment-gateway/core/_models";

export default function BenefitsSection() {
  const [data, setData] = useState<PaymentGatewayPageData | null>(null);

  useEffect(() => {
    paymentGatewayService.getPaymentGatewayData().then(setData);
  }, []);

  if (!data) return null;

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              {data.benefitsSection.title}
            </h2>
            <div className="space-y-4">
              {data.benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                  <span className="text-lg text-gray-700">{benefit}</span>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <Link href={data.benefitsSection.cta.link} className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
                {data.benefitsSection.cta.text}
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
          <StatsCard />
        </div>
      </div>
    </section>
  );
}


