"use client";

import { PreviewSidebar } from "./PreviewSidebar";
import { PreviewHeader } from "./PreviewHeader";
import { PreviewBalanceOverview } from "./PreviewBalanceOverview";
import { PreviewTransactionChart } from "./PreviewTransactionChart";
import { PreviewMerchantsTable } from "./PreviewMerchantsTable";
import { PreviewPaymentChannelChart } from "./PreviewPaymentChannelChart";

export function DashboardPreview() {
  return (
    <div className="w-full h-full bg-white rounded-xl overflow-hidden shadow-2xl border border-gray-200 flex pointer-events-none select-none">
      <PreviewSidebar />
      <div className="flex-1 flex flex-col bg-gray-50">
        <PreviewHeader />
        <div className="flex-1 p-3 space-y-3 overflow-hidden">
          <PreviewBalanceOverview />
          <PreviewTransactionChart />
          <div className="grid grid-cols-3 gap-3 items-stretch">
            <PreviewMerchantsTable />
            <PreviewPaymentChannelChart />
          </div>
        </div>
      </div>
    </div>
  );
}
