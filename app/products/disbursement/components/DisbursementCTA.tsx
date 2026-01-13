"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { disbursementService } from "@/app/products/disbursement/core/service";
import { DisbursementPageData } from "@/app/products/disbursement/core/_models";

export default function DisbursementCTA() {
  const [data, setData] = useState<DisbursementPageData | null>(null);

  useEffect(() => {
    disbursementService.getDisbursementData().then(setData);
  }, []);

  if (!data) return null;

  return (
    <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-700">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          {data.cta.title}
        </h2>
        <p className="text-xl text-blue-100 mb-8">
          {data.cta.description}
        </p>
        <Link href={data.cta.buttonLink} className="inline-block bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-50 transition">
          {data.cta.buttonText}
        </Link>
      </div>
    </section>
  );
}


