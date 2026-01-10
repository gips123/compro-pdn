import Link from "next/link";

export default function APIStatusSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-green-50 to-white rounded-2xl p-8 border-2 border-green-200">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <h3 className="text-2xl font-bold text-gray-900">All Systems Operational</h3>
              </div>
              <p className="text-gray-600">API uptime: 99.99% | Last updated: 2 minutes ago</p>
            </div>
            <Link href="#" className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition">
              View Status Page
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

