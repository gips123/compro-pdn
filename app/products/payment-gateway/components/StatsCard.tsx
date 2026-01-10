export default function StatsCard() {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-2xl font-bold text-gray-900 mb-6">Transaction Success</h3>
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Success Rate</span>
            <span className="text-2xl font-bold text-green-600">98.7%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div className="bg-green-600 h-3 rounded-full" style={{ width: "98.7%" }}></div>
          </div>
          <div className="pt-4 border-t">
            <div className="text-4xl font-bold text-blue-600 mb-2">2.5 Detik</div>
            <div className="text-gray-600">Average Processing Time</div>
          </div>
        </div>
      </div>
    </div>
  );
}


