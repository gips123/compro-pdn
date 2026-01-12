"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import BulkTransferPreview from "./BulkTransferPreview";
import { disbursementService } from "@/app/products/disbursement/core/service";
import { DisbursementPageData } from "@/app/products/disbursement/core/_models";

export default function DisbursementHero() {
  const [data, setData] = useState<DisbursementPageData | null>(null);

  useEffect(() => {
    disbursementService.getDisbursementData().then(setData);
  }, []);

  if (!data) return null;

  return (
    <section className="pt-32 pb-20 bg-gradient-to-br from-green-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block bg-green-100 text-green-600 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              {data.hero.badge}
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              {data.hero.title} <span className="text-green-600">{data.hero.titleHighlight}</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              {data.hero.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href={data.hero.ctaPrimary.link} className="bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition text-center">
                {data.hero.ctaPrimary.text}
              </Link>
              <Link href={data.hero.ctaSecondary.link} className="border-2 border-green-600 text-green-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-50 transition text-center">
                {data.hero.ctaSecondary.text}
              </Link>
            </div>
          </div>
          <BulkTransferPreview />
        </div>
      </div>
    </section>
  );
}


