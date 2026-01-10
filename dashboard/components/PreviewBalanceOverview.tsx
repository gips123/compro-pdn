"use client";

import { Card, CardContent } from "@/components/ui/card";
import { PREVIEW_BALANCE_OVERVIEW } from "../data/preview-mock-data";

export function PreviewBalanceOverview() {
  return (
    <Card>
      <CardContent className="p-3">
        <div className="w-full flex items-center justify-center gap-4">
          {PREVIEW_BALANCE_OVERVIEW.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-center gap-1.5 w-full border-r border-gray-300 last:border-r-0"
            >
              <div className="flex flex-col items-center justify-center">
                <div className="text-center justify-start text-slate-900 text-lg font-semibold font-['Inter'] leading-tight">
                  {item.value}
                </div>
                <div className="flex items-center justify-center gap-1">
                  <div className="text-center m-auto justify-start text-slate-600 text-xs font-normal font-['Inter'] leading-none">
                    {item.title}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}