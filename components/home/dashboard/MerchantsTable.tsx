"use client";

export default function MerchantsTable() {
  const merchants = [
    { id: 1, name: "PT **** ****", volume: 200, amount: 369000000 },
    { id: 2, name: "PT **** ****", volume: 500, amount: 235000000 },
    { id: 3, name: "PT **** ****", volume: 100, amount: 100000000 },
    { id: 4, name: "PT **** ****", volume: 120, amount: 80000000 },
    { id: 5, name: "PT **** ****", volume: 200, amount: 50000000 },
  ];

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(value);
  };

  const formatNumber = (value: number) => {
    return new Intl.NumberFormat("id-ID").format(value);
  };

  return (
    <div className="lg:col-span-2 bg-white rounded-lg border border-gray-200 p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold text-gray-900">Top 5 Merchants</h3>
        <select className="px-3 py-1.5 text-sm border border-gray-300 rounded bg-white hover:border-gray-400 focus:outline-none">
          <option>by Amount</option>
          <option>by Volume</option>
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left text-xs font-semibold text-gray-700 pb-2">Merchant</th>
              <th className="text-center text-xs font-semibold text-gray-700 pb-2">Volume</th>
              <th className="text-right text-xs font-semibold text-gray-700 pb-2">Amount</th>
            </tr>
          </thead>
          <tbody>
            {merchants.map((merchant) => (
              <tr key={merchant.id} className="border-b border-gray-100 last:border-0">
                <td className="py-2.5 text-xs font-medium text-gray-900">{merchant.name}</td>
                <td className="py-2.5 text-xs text-center text-gray-600">{formatNumber(merchant.volume)}</td>
                <td className="py-2.5 text-xs text-right font-semibold text-gray-900">{formatCurrency(merchant.amount)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

