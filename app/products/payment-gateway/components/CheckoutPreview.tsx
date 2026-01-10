export default function CheckoutPreview() {
  return (
    <div className="relative">
      <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-200">
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-4 border-b">
            <span className="text-gray-600">Total Amount</span>
            <span className="text-2xl font-bold text-gray-900">Rp 250.000</span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {["GoPay", "OVO", "DANA"].map((wallet) => (
              <div key={wallet} className="border-2 border-gray-200 rounded-lg p-3 text-center hover:border-blue-600 cursor-pointer transition">
                <div className="text-sm font-semibold">{wallet}</div>
              </div>
            ))}
          </div>
          <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
            Bayar Sekarang
          </button>
        </div>
      </div>
    </div>
  );
}


