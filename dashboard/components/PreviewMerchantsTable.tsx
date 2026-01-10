"use client";

import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PREVIEW_MERCHANTS } from "../data/preview-mock-data";
import { formatCurrency, formatNumber } from "@/app/(protected)/dashboards/core/helpers";

export function PreviewMerchantsTable() {
  const sortedMerchants = [...PREVIEW_MERCHANTS]
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 5);

  return (
    <div className="col-span-2">
      <Card className="h-full flex flex-col">
        <CardContent className="p-0 flex-1 flex flex-col">
          <div className="flex items-center p-3 pb-2 w-full">
            <h3 className="text-sm font-semibold text-gray-900">
              Top 5 Merchants
            </h3>
            <div className="ml-auto pointer-events-none">
              <Select defaultValue="byAmount">
                <SelectTrigger className="w-[120px] h-7 text-xs pointer-events-none">
                  <SelectValue>
                    by Amount
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="byAmount">by Amount</SelectItem>
                  <SelectItem value="byVolume">by Volume</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex-1 overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-100">
                  <TableHead className="font-semibold text-gray-700 bg-gray-100 text-xs ">
                    Merchant
                  </TableHead>
                  <TableHead className="font-semibold text-gray-700 text-center bg-gray-100 text-xs ">
                    Volume
                  </TableHead>
                  <TableHead className="font-semibold text-gray-700 text-right bg-gray-100 text-xs">
                    Amount
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sortedMerchants.map((merchant) => (
                  <TableRow key={merchant.id}>
                    <TableCell className="font-medium text-gray-900 text-xs py-2.5 leading-tight">
                      {merchant.name}
                    </TableCell>
                    <TableCell className="text-center text-gray-600 text-xs py-2.5 leading-tight">
                      {formatNumber(merchant.volume)}
                    </TableCell>
                    <TableCell className="text-right font-semibold text-gray-900 text-xs py-2.5 leading-tight">
                      {formatCurrency(merchant.amount)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}