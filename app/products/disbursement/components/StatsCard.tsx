"use client";

import { useEffect, useState } from "react";
import { disbursementService } from "@/app/products/disbursement/core/service";
import { DisbursementPageData } from "@/app/products/disbursement/core/_models";

export default function StatsCard() {
  const [data, setData] = useState<DisbursementPageData | null>(null);

  useEffect(() => {
    disbursementService.getDisbursementData().then(setData);
  }, []);

  if (!data) return null;

  return (
    <div className="bg-gradient-to-br from-green-50 to-white rounded-2xl p-8">
      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="text-center mb-6">
          <div className="text-5xl font-bold text-green-600 mb-2">{data.stats.successRate}</div>
          <div className="text-gray-600">Success Rate</div>
        </div>
        <div className="grid grid-cols-2 gap-6 pt-6 border-t">
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-900">{data.stats.processingTime}</div>
            <div className="text-sm text-gray-600 mt-1">Avg. Processing</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-900">{data.stats.maxRecipients}</div>
            <div className="text-sm text-gray-600 mt-1">Max Recipients</div>
          </div>
        </div>
      </div>
    </div>
  );
}


