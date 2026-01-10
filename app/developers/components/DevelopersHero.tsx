import Link from "next/link";

export default function DevelopersHero() {
  return (
    <section className="pt-32 pb-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-block bg-blue-500/20 text-blue-300 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            Developers
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Build with <span className="text-blue-400">PayDashNet</span>
          </h1>
          <p className="text-xl text-gray-300 mb-8">
            API yang powerful, dokumentasi yang lengkap, dan SDK untuk berbagai bahasa. Integrasi payment gateway dalam hitungan menit.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="#docs" className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition text-center">
              Read Docs
            </Link>
            <Link href="#" className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white/10 transition text-center">
              View API Reference
            </Link>
          </div>
        </div>
        
        {/* Code Example */}
        <div className="mt-12 bg-gray-950 rounded-xl p-6 border border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-gray-400">Quick Start Example</span>
            <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded">Node.js</span>
          </div>
          <pre className="text-sm text-gray-300 overflow-x-auto">
            <code>{`const PayDashNet = require('paydashnet');

const pdn = new PayDashNet({
  apiKey: 'your_api_key',
  environment: 'sandbox'
});

// Create a payment
const payment = await pdn.payments.create({
  amount: 250000,
  currency: 'IDR',
  payment_method: 'gopay',
  customer: {
    email: 'customer@example.com',
    phone: '081234567890'
  }
});

console.log(payment.status); // 'pending'`}</code>
          </pre>
        </div>
      </div>
    </section>
  );
}

