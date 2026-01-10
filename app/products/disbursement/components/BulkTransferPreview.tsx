export default function BulkTransferPreview() {
  const transfers = [
    { name: "John Doe - BCA", amount: "5.000.000", status: "Success" },
    { name: "Jane Smith - Mandiri", amount: "3.500.000", status: "Success" },
    { name: "Bob Wilson - BNI", amount: "4.200.000", status: "Processing" },
  ];

  return (
    <div className="relative">
      <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Bulk Transfer</h3>
        <div className="space-y-3">
          {transfers.map((transfer, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex-1">
                <div className="font-medium text-gray-900">{transfer.name}</div>
                <div className="text-sm text-gray-500">Rp {transfer.amount}</div>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full ${
                transfer.status === "Success" ? "bg-green-100 text-green-600" : "bg-yellow-100 text-yellow-600"
              }`}>
                {transfer.status}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Total Recipients</span>
            <span className="font-semibold">1,247</span>
          </div>
          <div className="flex justify-between text-sm mt-2">
            <span className="text-gray-600">Total Amount</span>
            <span className="font-semibold text-green-600">Rp 4.2 Miliar</span>
          </div>
        </div>
      </div>
    </div>
  );
}


