import { Shield } from "lucide-react";
import Link from "next/link";

export default function SecurityHero() {
  return (
    <section className="pt-32 pb-20 bg-gradient-to-br from-green-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block bg-green-100 text-green-600 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Security & Compliance
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Your Trust is Our <span className="text-green-600">Priority</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              We implement industry-leading security measures and maintain the highest compliance standards to protect your business and your customers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact" className="bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition text-center">
                Contact Security Team
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-2xl p-8 border-2 border-green-200">
              <div className="flex items-center justify-center mb-6">
                <Shield className="w-24 h-24 text-green-600" />
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                  <span className="text-gray-700 font-medium">Security Score</span>
                  <span className="text-2xl font-bold text-green-600">A+</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                  <span className="text-gray-700 font-medium">Uptime</span>
                  <span className="text-2xl font-bold text-green-600">99.99%</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                  <span className="text-gray-700 font-medium">Response Time</span>
                  <span className="text-2xl font-bold text-green-600">{"< 15min"}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

