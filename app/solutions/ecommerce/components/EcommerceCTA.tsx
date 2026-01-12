"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ecommerceService } from "@/app/solutions/ecommerce/core/service";
import { EcommercePageData } from "@/app/solutions/ecommerce/core/_models";

export default function EcommerceCTA() {
  const [data, setData] = useState<EcommercePageData | null>(null);

  useEffect(() => {
    ecommerceService.getEcommerceData().then(setData);
  }, []);

  if (!data) return null;

  return (
    <section className="py-20 bg-gradient-to-br from-purple-600 to-purple-700">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-bold text-white mb-6">
          {data.cta.title}
        </h2>
        <p className="text-xl text-purple-100 mb-8">
          {data.cta.description}
        </p>
        <Link href={data.cta.buttonLink} className="inline-block bg-white text-purple-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-purple-50 transition">
          {data.cta.buttonText}
        </Link>
      </div>
    </section>
  );
}

