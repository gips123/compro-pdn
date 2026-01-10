export default function StatsCard() {
  return (
    <div className="bg-gradient-to-br from-green-50 to-white rounded-2xl p-8">
      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="text-center mb-6">
          <div className="text-5xl font-bold text-green-600 mb-2">99.9%</div>
          <div className="text-gray-600">Success Rate</div>
        </div>
        <div className="grid grid-cols-2 gap-6 pt-6 border-t">
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-900">{"< 10s"}</div>
            <div className="text-sm text-gray-600 mt-1">Avg. Processing</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-900">24/7</div>
            <div className="text-sm text-gray-600 mt-1">Monitoring</div>
          </div>
        </div>
      </div>
    </div>
  );
}


