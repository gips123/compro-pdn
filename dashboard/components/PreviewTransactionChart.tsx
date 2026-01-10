"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useTransactionData } from "@/app/(protected)/dashboards/core/hooks";
import dynamic from "next/dynamic";

const ApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
  loading: () => <div className="h-[180px] flex items-center justify-center text-gray-400 text-xs">Loading chart...</div>
});

export function PreviewTransactionChart() {
  const { chartState } = useTransactionData();

  return (
    <Card>
      <CardHeader className="p-3 pb-2">
        <CardTitle className="text-base">Transaction Highlight</CardTitle>
        <div className="flex gap-3 pointer-events-none">
          <Select defaultValue="1">
            <SelectTrigger className="w-24 h-7 text-xs pointer-events-none">
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent className="w-24">
              <SelectItem value="1">1 month</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col justify-end items-stretch px-2 py-2">
        <div className="[&_.apexcharts-legend]:!flex-row [&_.apexcharts-legend]:!flex [&_.apexcharts-legend]:!justify-center [&_.apexcharts-legend]:!pt-1 [&_.apexcharts-legend]:!text-xs">
          <ApexChart
            options={chartState.options}
            series={chartState.series}
            type="area"
            height={180}
          />
        </div>
      </CardContent>
    </Card>
  );
}