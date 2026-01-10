"use client";

export default function BalanceCards() {
  const balances = [
    { title: "Total Transaction", value: "600" },
    { title: "Total Flypay Revenue", value: "IDR 155.000.000" },
    { title: "Total Vendor Admin Fee", value: "IDR 624.000.000" },
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="grid grid-cols-3 divide-x divide-gray-200">
        {balances.map((balance, index) => (
          <div key={index} className="px-8 first:pl-0 last:pr-0 text-center">
            <div className="text-2xl font-semibold text-gray-900">
              {balance.value}
            </div>
            <div className="text-sm text-gray-500">{balance.title}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

